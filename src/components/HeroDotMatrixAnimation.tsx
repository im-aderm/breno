'use client';

import React, { useEffect, useRef } from 'react';

/**
 * HeroDotMatrixAnimation
 * 
 * Recreates the generative AI image-creation dot matrix animation inspired by
 * hero-animation-sample.mov.
 * 
 * Key characteristics:
 * 1. 2D grid of circular dots with dynamic sizing, opacity, and illumination.
 * 2. Direction: Traveling waves propagate from RIGHT to LEFT.
 * 3. Spatial distribution: Concentrated on the right side of the hero,
 *    smoothly fading out to zero on the left so headline, description,
 *    and waitlist form maintain 100% clarity and legibility.
 * 4. Palette: Breno Blue family, from deep midnight through highlight blue.
 * 5. Performance: Canvas 2D with batch drawing, DPR retina support, and
 *    automatic pause when off-screen or tab is hidden.
 */
export default function HeroDotMatrixAnimation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Respect motion preferences dynamically.
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    // Handle responsive sizing
    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      if (prefersReducedMotion) render(0);
    });
    resizeObserver.observe(container);

    // Pause animation when hero is scrolled out of view
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReducedMotion && !document.hidden) startAnimation();
        else if (!isVisible) stopAnimation();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);


    // Palette RGB tuples
    const COLOR_STONE = [36, 87, 214];   // #2457D6 Breno Blue
    const COLOR_ACCENT = [75, 123, 255]; // #4B7BFF Intelligence Blue
    const COLOR_LIGHT = [142, 168, 255]; // #8EA8FF Highlight Blue

    let startTime = performance.now();
    const loadStart = performance.now();
    let typingPulse = 0;
    const typingElement = document.querySelector('.homeexp_hero-text');
    const typingObserver = typingElement ? new MutationObserver(() => { typingPulse = 1; }) : null;
    typingObserver?.observe(typingElement as Node, { childList: true, characterData: true, subtree: true });

    const render = (now: number) => {
      animationFrameId = 0;
      if (!isVisible || document.hidden) return;

      const elapsed = (now - startTime) * 0.001;
      const t = prefersReducedMotion ? 0 : elapsed;
      const entrance = prefersReducedMotion ? 1 : Math.min(1, (now - loadStart) / 700);
      typingPulse *= 0.94;
      const spacing = width < 640 ? 26 : width < 1024 ? 22 : 18;

      ctx.save();
      ctx.globalAlpha = entrance;
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      // Quantized color/alpha buckets for high-performance 60 FPS batch drawing
      const BUCKET_COUNT = 12;
      type DotBatch = { x: number; y: number; r: number };
      const batches: DotBatch[][] = Array.from({ length: BUCKET_COUNT }, () => []);

      for (let c = 0; c < cols; c++) {
        const x = c * spacing + (spacing / 2);
        const nx = Math.max(0, Math.min(1, x / width)); // 0.0 (left) to 1.0 (right)

        for (let r = 0; r < rows; r++) {
          const y = r * spacing + (spacing / 2);
          const ny = Math.max(0, Math.min(1, y / height)); // 0.0 (top) to 1.0 (bottom)

          // Gentle bottom boundary fade near the section end (ny > 0.88)
          const bottomFade = Math.min(1, Math.max(0, (1 - ny) / 0.12));

          // Natural spatial weight across the hero, gracefully modulated by bottom fade
          const spatialWeight = (0.40 + 0.60 * nx) * bottomFade;
          if (spatialWeight < 0.02) continue;

          // ================= MOTION MECHANICS (RIGHT TO LEFT) =================
          // Waves propagating from right to left across the field
          
          // One readable packet gathers signals toward the hero query card.
          const packetPeriod = Math.max(width * 1.15, 720);
          const packetTravel = (t * 72) % packetPeriod;
          const packetCenter = width * 0.92 - packetTravel;
          const packetDist = Math.abs(x - packetCenter + (ny - 0.5) * 70);
          const wavePacket = Math.exp(-Math.pow(packetDist / Math.max(width * 0.12, 110), 2));
          const waveBreathe = Math.sin(y * 0.012 - t * 0.35) * Math.cos(x * 0.006 + t * 0.18);
          const convergence = Math.exp(-Math.pow((x / width - 0.82) / 0.2, 2)) * (0.55 + 0.45 * wavePacket + typingPulse * 0.25);

          // Combine wave energy normalized to [0, 1]
          const rawEnergy = Math.max(
            0,
            Math.min(
              1,
              0.58 * wavePacket +
              0.24 * convergence +
              0.06 +
              0.12 * (waveBreathe * 0.5 + 0.5)
            )
          );

          // Full activation across field
          const activation = rawEnergy * spatialWeight;

          // Dynamic radius:
          // Base dot radius ~1.35px (crisp, clearly visible grid)
          // Peak wave crest expands up to ~3.8px
          const baseRadius = 1.35;
          const maxGrowth = 2.45;
          const dotRadius = Math.max(0.6, baseRadius + activation * maxGrowth);

          // Dynamic alpha calculation:
          // Base grid alpha ~0.18
          // Active wave alpha rises up to ~0.88 for striking wave contrast
          const baseAlpha = 0.18 * spatialWeight;
          const activeAlpha = activation * 0.67;
          const totalAlpha = Math.min(0.88, baseAlpha + activeAlpha);

          // Map totalAlpha to bucket index
          const bucketIdx = Math.min(
            BUCKET_COUNT - 1,
            Math.floor((totalAlpha / 0.88) * (BUCKET_COUNT - 0.001))
          );

          batches[bucketIdx].push({ x, y, r: dotRadius });
        }
      }

      // Render buckets
      for (let b = 0; b < BUCKET_COUNT; b++) {
        const batch = batches[b];
        if (batch.length === 0) continue;

        const normalizedLevel = b / (BUCKET_COUNT - 1); // 0.0 to 1.0

        // Smooth color interpolation across levels:
        // - Levels 0.0 to 0.28: Breno Blue foundation
        // - Levels 0.28 to 0.68: Intelligence Blue interaction
        // - Levels 0.68 to 1.00: Highlight Blue at the convergence crest
        let rVal: number, gVal: number, bVal: number;
        let alpha: number;

        if (normalizedLevel < 0.28) {
          // Visible baseline: restrained Breno Blue
          const factor = normalizedLevel / 0.28;
          rVal = Math.round(COLOR_STONE[0] + (COLOR_LIGHT[0] - COLOR_STONE[0]) * factor);
          gVal = Math.round(COLOR_STONE[1] + (COLOR_LIGHT[1] - COLOR_STONE[1]) * factor);
          bVal = Math.round(COLOR_STONE[2] + (COLOR_LIGHT[2] - COLOR_STONE[2]) * factor);
          alpha = 0.15 + factor * 0.10; // 0.15 to 0.25
        } else if (normalizedLevel < 0.68) {
          // Dynamic wave bodies: Intelligence Blue
          const factor = (normalizedLevel - 0.28) / 0.40;
          rVal = Math.round(COLOR_LIGHT[0] + (COLOR_ACCENT[0] - COLOR_LIGHT[0]) * factor);
          gVal = Math.round(COLOR_LIGHT[1] + (COLOR_ACCENT[1] - COLOR_LIGHT[1]) * factor);
          bVal = Math.round(COLOR_LIGHT[2] + (COLOR_ACCENT[2] - COLOR_LIGHT[2]) * factor);
          alpha = 0.25 + factor * 0.40; // 0.25 to 0.65
        } else {
          // Peak wave crests: bright intelligence/highlight blue
          const factor = (normalizedLevel - 0.68) / 0.32;
          rVal = Math.round(COLOR_ACCENT[0] + (COLOR_LIGHT[0] - COLOR_ACCENT[0]) * factor);
          gVal = Math.round(COLOR_ACCENT[1] + (COLOR_LIGHT[1] - COLOR_ACCENT[1]) * factor);
          bVal = Math.round(COLOR_ACCENT[2] + (COLOR_LIGHT[2] - COLOR_ACCENT[2]) * factor);
          alpha = 0.65 + factor * 0.20; // 0.65 to 0.85
        }

        ctx.fillStyle = `rgba(${rVal}, ${gVal}, ${bVal}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        for (let i = 0; i < batch.length; i++) {
          const dot = batch[i];
          ctx.moveTo(dot.x + dot.r, dot.y);
          ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      ctx.restore();
      if (!prefersReducedMotion && isVisible && !document.hidden) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const startAnimation = () => {
      if (prefersReducedMotion || !isVisible || document.hidden || animationFrameId) return;
      startTime = performance.now();
      animationFrameId = requestAnimationFrame(render);
    };

    const stopAnimation = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const handleMotionPreference = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        stopAnimation();
        render(0);
      } else {
        startAnimation();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) stopAnimation();
      else startAnimation();
    };

    motionQuery.addEventListener('change', handleMotionPreference);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    if (prefersReducedMotion) render(0);
    else startAnimation();

    return () => {
      stopAnimation();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      typingObserver?.disconnect();
      motionQuery.removeEventListener('change', handleMotionPreference);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        userSelect: 'none',
        zIndex: 0,
        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 88%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 88%, transparent 100%)',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      />
      {/* Gradient overlay from left to right: 90% opacity from the left, 75% then 0% in the right */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          background: 'linear-gradient(to right, rgba(247, 249, 252, 0.93) 0%, rgba(247, 249, 252, 0.76) 50%, rgba(247, 249, 252, 0) 100%)',
        }}
      />
    </div>
  );
}
