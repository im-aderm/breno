(function () {
  'use strict';
  document.documentElement.classList.add('motion-ready');

  const TOTAL_TIMEOUT_MS = 2500;
  const PLUGIN_GRACE_MS  = 500;
  const POLL_INTERVAL_MS = 80;

  function waitForGsap(onReady, onTimeout) {
    const start = performance.now();
    let gsapReadyAt = null;

    const tick = setInterval(function () {
      const now = performance.now();
      const hasGsap  = typeof window.gsap !== 'undefined';
      const hasST    = typeof window.ScrollTrigger !== 'undefined';
      const hasSplit = typeof window.SplitText !== 'undefined';

      if (hasGsap && gsapReadyAt === null) gsapReadyAt = now;

      if (hasGsap && hasST && hasSplit) {
        clearInterval(tick);
        return onReady(window.gsap, window.ScrollTrigger, window.SplitText);
      }
      if (hasGsap && (now - gsapReadyAt) > PLUGIN_GRACE_MS) {
        clearInterval(tick);
        if (!hasST)    console.warn('[motion] ScrollTrigger not detected — scroll/scrub variants disabled.');
        if (!hasSplit) console.warn('[motion] SplitText not detected — split-* falls back to fade-up.');
        return onReady(window.gsap, window.ScrollTrigger, window.SplitText);
      }
      if (now - start > TOTAL_TIMEOUT_MS) {
        clearInterval(tick);
        return onTimeout();
      }
    }, POLL_INTERVAL_MS);
  }

  function gracefulFallback() {
    document.documentElement.classList.remove('motion-ready');
    console.warn(
      '[motion] GSAP not found on window after ' + TOTAL_TIMEOUT_MS + 'ms — content revealed without animation.\n' +
      'ES module setup? Expose globally:\n' +
      '  window.gsap = gsap; window.ScrollTrigger = ScrollTrigger; window.SplitText = SplitText;'
    );
  }

  waitForGsap(boot, gracefulFallback);

  function boot(gsap, ScrollTrigger, SplitText) {
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    if (SplitText) gsap.registerPlugin(SplitText);

    const DEFAULTS = {
      duration: 0.9,
      ease: 'expo.out',
      start: 'top 85%',
      end: 'bottom 50%',
      stagger: 0.1,
      splitStagger: { lines: 0.08, words: 0.04, chars: 0.015 },
      splitDuration: 1.0,
      scrubStart: 'top 80%',
      scrubEnd: 'bottom 50%',
      scrubSmoothing: 0.5,
      fadedAlpha: 0.22,
    };

    const VARIANTS = {
      'fade':       { opacity: 0 },
      'fade-up':    { opacity: 0, y: 32 },
      'fade-down':  { opacity: 0, y: -32 },
      'fade-left':  { opacity: 0, x: -32 },
      'fade-right': { opacity: 0, x: 32 },
      'scale':      { opacity: 0, scale: 0.94 },
      'blur':       { opacity: 0, filter: 'blur(10px)' },
    };

    const TO_NEUTRAL = { opacity: 1, y: 0, x: 0, scale: 1, filter: 'blur(0px)' };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function clearWillChange(target) {
      if (!target) return;
      if (target.style) target.style.willChange = 'auto';
      else if (target.length) {
        for (let i = 0; i < target.length; i++) target[i].style.willChange = 'auto';
      }
    }

    function toFaded(cssColor, alpha) {
      const m = cssColor.match(/\d+(\.\d+)?/g);
      if (!m || m.length < 3) return 'rgba(0, 0, 0, ' + alpha + ')';
      return 'rgba(' + m[0] + ', ' + m[1] + ', ' + m[2] + ', ' + alpha + ')';
    }

    function prepSplit(el, type) {
      if (!SplitText) {
        console.warn('[motion] SplitText not loaded — "split-' + type + '" falls back to fade-up.');
        return null;
      }
      if (!el.hasAttribute('aria-label')) {
        el.setAttribute('aria-label', el.textContent.trim());
      }
      const split = SplitText.create(el, {
        type: type, mask: type,
        autoSplit: type === 'lines',
        linesClass: 'motion-line',
        wordsClass: 'motion-word',
        charsClass: 'motion-char',
        onSplit: type === 'lines' ? function (self) {
          gsap.set(self.lines, { yPercent: el.dataset.animPlayed === '1' ? 0 : 100 });
        } : undefined,
      });
      gsap.set(split[type], { yPercent: 100 });
      gsap.set(el, { opacity: 1 });
      el._motionSplit = split;
      return split;
    }

    function setupScrub(el, variant) {
      const ds = el.dataset;
      const computedTo = getComputedStyle(el).color;
      const toColor    = ds.animTo   || computedTo;
      const fromColor  = ds.animFrom || toFaded(computedTo, DEFAULTS.fadedAlpha);
      const start      = ds.animStart || DEFAULTS.scrubStart;
      const end        = ds.animEnd   || DEFAULTS.scrubEnd;
      const stagger    = parseFloat(ds.animStagger) || 0.1;
      const smoothing  = parseFloat(ds.animSmoothing) || DEFAULTS.scrubSmoothing;

      if (variant === 'scrub-words') {
        if (!SplitText) {
          console.warn('[motion] SplitText needed for scrub-words — falling back to scrub-color.', el);
        } else {
          if (!el.hasAttribute('aria-label')) {
            el.setAttribute('aria-label', el.textContent.trim());
          }
          SplitText.create(el, {
            type: 'words',
            wordsClass: 'motion-word',
            autoSplit: true,
            onSplit: function (self) {
              gsap.set(self.words, { color: fromColor });
              return gsap.to(self.words, {
                color: toColor, ease: 'none', stagger: stagger,
                scrollTrigger: { trigger: el, start: start, end: end, scrub: smoothing, invalidateOnRefresh: true },
              });
            },
          });
          gsap.set(el, { opacity: 1 });
          return;
        }
      }

      gsap.set(el, { color: fromColor, opacity: 1 });
      gsap.to(el, {
        color: toColor, ease: 'none',
        scrollTrigger: { trigger: el, start: start, end: end, scrub: smoothing },
      });
    }

    function setupParallax(el) {
      const ds = el.dataset;
      const distance  = parseFloat(ds.animDistance) || -10;
      const smoothing = parseFloat(ds.animSmoothing) || DEFAULTS.scrubSmoothing;
      const start = ds.animStart || 'top bottom';
      const end   = ds.animEnd   || 'bottom top';

      gsap.set(el, { opacity: 1 });
      gsap.to(el, {
        yPercent: distance, ease: 'none',
        scrollTrigger: { trigger: el, start: start, end: end, scrub: smoothing, invalidateOnRefresh: true },
      });
    }

    function animate(el) {
      const ds = el.dataset;
      const variant = ds.anim;
      const delay = parseFloat(ds.animDelay) || 0;

      if (variant && variant.indexOf('split-') === 0) {
        const type = variant.replace('split-', '');
        const split = el._motionSplit;
        if (!split) {
          return gsap.fromTo(el, VARIANTS['fade-up'], {
            ...TO_NEUTRAL, duration: DEFAULTS.duration, delay: delay, ease: DEFAULTS.ease,
            onComplete: function () { clearWillChange(el); },
          });
        }
        const duration = parseFloat(ds.animDuration) || DEFAULTS.splitDuration;
        const stagger = parseFloat(ds.animStagger) || DEFAULTS.splitStagger[type];
        ds.animPlayed = '1';
        return gsap.to(split[type], {
          yPercent: 0, duration: duration, delay: delay, ease: DEFAULTS.ease, stagger: stagger, overwrite: 'auto',
          onComplete: function () { clearWillChange(el); },
        });
      }

      const duration = parseFloat(ds.animDuration) || DEFAULTS.duration;

      if (variant === 'stagger') {
        const stagger = parseFloat(ds.animStagger) || DEFAULTS.stagger;
        if (!el.children.length) return;
        const kids = el.children;
        return gsap.fromTo(
          kids,
          { opacity: 0, y: 24 },
          { ...TO_NEUTRAL, duration: duration, delay: delay, ease: DEFAULTS.ease, stagger: stagger, overwrite: 'auto',
            onComplete: function () { clearWillChange(kids); } }
        );
      }

      const from = VARIANTS[variant] || VARIANTS['fade-up'];
      return gsap.fromTo(el, from, {
        ...TO_NEUTRAL, duration: duration, delay: delay, ease: DEFAULTS.ease, overwrite: 'auto',
        onComplete: function () { clearWillChange(el); },
      });
    }

    function init(root) {
      root = root || document;
      const els = root.querySelectorAll('[data-anim]:not([data-anim-bound])');
      if (!els.length) return;

      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        el.setAttribute('data-anim-bound', '');
        const variant = el.dataset.anim;

        if (reduceMotion) {
          gsap.set(el, { clearProps: 'all' });
          continue;
        }

        if (variant && variant.indexOf('scrub-') === 0) {
          if (!ScrollTrigger) {
            console.warn('[motion] ScrollTrigger required for scrub variants.');
            gsap.set(el, { opacity: 1 });
            continue;
          }
          setupScrub(el, variant);
          continue;
        }

        if (variant === 'parallax') {
          if (!ScrollTrigger) {
            console.warn('[motion] ScrollTrigger required for parallax.');
            gsap.set(el, { opacity: 1 });
            continue;
          }
          setupParallax(el);
          continue;
        }

        if (variant && variant.indexOf('split-') === 0) {
          prepSplit(el, variant.replace('split-', ''));
        }

        const trigger = el.dataset.animOn || 'scroll';
        if (trigger === 'load') {
          animate(el);
        } else if (ScrollTrigger) {
          (function (target) {
            ScrollTrigger.create({
              trigger: target,
              start: target.dataset.animStart || DEFAULTS.start,
              once: true,
              onEnter: function () { animate(target); },
            });
          })(el);
        } else {
          console.warn('[motion] ScrollTrigger not loaded — firing on load instead of scroll.');
          animate(el);
        }
      }
    }

    let refreshTimer;
    function debouncedRefresh() {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(function () { if (ScrollTrigger) ScrollTrigger.refresh(); }, 150);
    }

    window.Motion = {
      init: init,
      animate: animate,
      refresh: debouncedRefresh,
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { init(); }, { once: true });
    } else {
      init();
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(debouncedRefresh);
    }

    window.addEventListener('orientationchange', debouncedRefresh, { passive: true });
  }
})();