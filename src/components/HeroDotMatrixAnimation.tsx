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
 * 4. Palette: Breno brand accent #6B6556, deep charcoal #22201B, and neutral stone.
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

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    });
    resizeObserver.observe(container);

    // Pause animation when hero is scrolled out of view
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    // Grid configuration
    const spacing = 18; // Dot center-to-center distance in CSS pixels

    // Palette RGB tuples
    const COLOR_STONE = [171, 169, 173]; // #ABA9AD
    const COLOR_ACCENT = [107, 101, 86]; // #6B6556 (Breno brand accent)
    const COLOR_DEEP = [34, 32, 27];     // #22201B (Deep charcoal)
    const COLOR_LIGHT = [140, 133, 115]; // #8C8573 (Accent light)

    let startTime = performance.now();

    const render = (now: number) => {
      if (!isVisible || document.hidden) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const elapsed = (now - startTime) * 0.001;
      const t = prefersReducedMotion ? 0 : elapsed;

      ctx.save();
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

        // Spanning the entire hero width:
        // Left side (nx < 0.4): minimal, delicate, unobtrusive dots (radius ~0.75-1.1px, alpha ~0.05-0.18)
        // Center to Right: smoothly ramps up into the rich generative wave dynamics
        const spatialWeight = 0.08 + 0.92 * Math.pow(nx, 1.35);

        for (let r = 0; r < rows; r++) {
          const y = r * spacing + (spacing / 2);
          const ny = y / height;

          // Gentle vertical attenuation near top/bottom boundaries
          const verticalWeight = Math.sin(Math.PI * Math.max(0, Math.min(1, ny)));
          const edgeSoftness = 0.35 + 0.65 * Math.pow(verticalWeight, 0.4);

          // ================= MOTION MECHANICS (RIGHT TO LEFT) =================
          // Waves propagating from right to left across the entire field
          
          // 1. Primary broad traveling wave front moving leftward
          const wave1 = Math.sin((x + t * 80) * 0.012 + Math.cos(y * 0.01 + t * 0.35) * 1.5);

          // 2. Secondary diagonal ripple traveling right-to-left
          const wave2 = Math.sin((x * 0.85 + y * 0.45 + t * 115) * 0.018);

          // 3. Periodic generative creation packet sweeping across
          const packetPeriod = width * 1.15;
          const packetTravel = ((width - x) + t * 90) % packetPeriod;
          const packetDist = Math.abs(packetTravel - width * 0.42);
          const wavePacket = Math.exp(-Math.pow(packetDist / (width * 0.24), 2));

          // 4. Subtle ambient breathing ripple
          const waveBreathe = Math.sin(y * 0.016 - t * 0.5) * Math.cos(x * 0.008 + t * 0.25);

          // Combine raw wave energy normalized to [0, 1]
          const rawEnergy = Math.max(
            0,
            Math.min(
              1,
              0.38 * (wave1 * 0.5 + 0.5) +
              0.26 * (wave2 * 0.5 + 0.5) +
              0.24 * wavePacket +
              0.12 * (waveBreathe * 0.5 + 0.5)
            )
          );

          // Activation level: minimal baseline on the left, full power on the right
          const activation = rawEnergy * spatialWeight * edgeSoftness;

          // Dot radius:
          // Left side: tiny base 0.75px, growing at most to ~1.2px
          // Right side: base 1.1px, growing up to ~3.6px during wave crests
          const baseRadius = 0.75 + 0.35 * nx;
          const maxGrowth = 0.40 + 2.35 * Math.pow(nx, 1.25);
          const dotRadius = baseRadius + activation * maxGrowth;

          // Dynamic alpha calculation:
          // Left side: strictly minimal between 0.05 and 0.18 (completely unobtrusive behind text)
          // Center: smooth transition 0.20 to 0.45
          // Right: expressive peak up to 0.82
          const baseAlpha = 0.045 + 0.045 * nx;
          const activeAlpha = activation * (0.22 + 0.62 * nx);
          const totalAlpha = Math.min(0.85, baseAlpha + activeAlpha);

          // Map totalAlpha to bucket index
          const bucketIdx = Math.min(
            BUCKET_COUNT - 1,
            Math.floor((totalAlpha / 0.85) * (BUCKET_COUNT - 0.001))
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
        // - Levels 0.0 to 0.25: soft stone (#ABA9AD) with minimal alpha (minimal on left)
        // - Levels 0.25 to 0.65: brand accent #6B6556 and #8C8573
        // - Levels 0.65 to 1.00: deep charcoal #22201B / #3D3930 at wave crests
        let rVal: number, gVal: number, bVal: number;
        let alpha: number;

        if (normalizedLevel < 0.25) {
          // Minimal baseline (under typography / left side): very faint stone
          const factor = normalizedLevel / 0.25;
          rVal = Math.round(COLOR_STONE[0] + (COLOR_ACCENT[0] - COLOR_STONE[0]) * (factor * 0.4));
          gVal = Math.round(COLOR_STONE[1] + (COLOR_ACCENT[1] - COLOR_STONE[1]) * (factor * 0.4));
          bVal = Math.round(COLOR_STONE[2] + (COLOR_ACCENT[2] - COLOR_STONE[2]) * (factor * 0.4));
          alpha = 0.05 + factor * 0.12; // 0.05 to 0.17
        } else if (normalizedLevel < 0.65) {
          // Medium level: signature #6B6556
          const factor = (normalizedLevel - 0.25) / 0.40;
          rVal = Math.round(COLOR_ACCENT[0] + (COLOR_LIGHT[0] - COLOR_ACCENT[0]) * factor);
          gVal = Math.round(COLOR_ACCENT[1] + (COLOR_LIGHT[1] - COLOR_ACCENT[1]) * factor);
          bVal = Math.round(COLOR_ACCENT[2] + (COLOR_LIGHT[2] - COLOR_ACCENT[2]) * factor);
          alpha = 0.18 + factor * 0.32; // 0.18 to 0.50
        } else {
          // Peak wave crests: deep charcoal #22201B
          const factor = (normalizedLevel - 0.65) / 0.35;
          rVal = Math.round(COLOR_LIGHT[0] + (COLOR_DEEP[0] - COLOR_LIGHT[0]) * factor);
          gVal = Math.round(COLOR_LIGHT[1] + (COLOR_DEEP[1] - COLOR_LIGHT[1]) * factor);
          bVal = Math.round(COLOR_LIGHT[2] + (COLOR_DEEP[2] - COLOR_LIGHT[2]) * factor);
          alpha = 0.52 + factor * 0.30; // 0.52 to 0.82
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
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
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
        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 85%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 85%, transparent 100%)',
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
    </div>
  );
}
