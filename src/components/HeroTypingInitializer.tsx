'use client';

import { useEffect } from 'react';

export default function HeroTypingInitializer() {
  useEffect(() => {
    const viewport = document.querySelector('.homeexp_hero-viewport');
    const track = document.querySelector('.homeexp_hero-track');
    const textEl = document.querySelector('.homeexp_hero-text');
    const cursor = document.querySelector('.homeexp_hero-cursor');
    if (!viewport || !track || !textEl || !cursor) return;

    const prompts = [
      "“Catch me up on what we decided about the architecture in yesterday's call”",
      "“¿Cuáles fueron los acuerdos clave de la reunión de diseño de hoy?”",
      "“Rappelle-moi les décisions prises sur l'infrastructure cloud ce matin”",
      "“What did Alex say about our Q3 pricing roadmap across Slack and Jira?”",
      "“Was haben wir bezüglich der Datenbankmigration gestern beschlossen?”",
      "“Draft follow-up emails from today's voice discussion and wait for my approval”"
    ];

    const TYPE_MS = 55;
    const DELETE_MS = 25;
    const HOLD_TYPED_MS = 1800;
    const HOLD_EMPTY_MS = 350;
    const VARIANCE = 0.4;

    let p = 0;
    let c = 0;
    let phase = 'type';
    let timer: NodeJS.Timeout | null = null;
    let active = true;

    const rand = (base: number, v: number) => base * (1 - v + Math.random() * 2 * v);

    function setBlink(on: boolean) {
      cursor?.classList.toggle('homeexp_hero-blink', on);
    }

    function updateScroll() {
      if (!viewport || !track) return;
      const vw = viewport.clientWidth;
      const tw = track.scrollWidth;
      (track as HTMLElement).style.transform = tw > vw ? 'translateX(' + -(tw - vw + 4) + 'px)' : 'translateX(0)';
    }

    function tick() {
      if (!active) return;
      const current = prompts[p];
      if (phase === 'type') {
        setBlink(false);
        if (c < current.length) {
          c++;
          if (textEl) textEl.textContent = current.slice(0, c);
          updateScroll();
          timer = setTimeout(tick, rand(TYPE_MS, VARIANCE));
        } else {
          phase = 'hold-typed';
          setBlink(true);
          timer = setTimeout(tick, HOLD_TYPED_MS);
        }
      } else if (phase === 'hold-typed') {
        phase = 'delete';
        tick();
      } else if (phase === 'delete') {
        setBlink(false);
        if (c > 0) {
          c--;
          if (textEl) textEl.textContent = current.slice(0, c);
          updateScroll();
          timer = setTimeout(tick, rand(DELETE_MS, VARIANCE * 0.5));
        } else {
          phase = 'hold-empty';
          setBlink(true);
          timer = setTimeout(tick, HOLD_EMPTY_MS);
        }
      } else if (phase === 'hold-empty') {
        p = (p + 1) % prompts.length;
        phase = 'type';
        tick();
      }
    }

    let obs: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting && !active) {
              active = true;
              tick();
            } else if (!e.isIntersecting && active) {
              active = false;
              if (timer) clearTimeout(timer);
            }
          });
        },
        {
          threshold: 0.05,
        }
      );
      obs.observe(viewport);
    }

    let resizeTimer: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateScroll, 100);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    tick();

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
      if (obs) obs.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return null;
}
