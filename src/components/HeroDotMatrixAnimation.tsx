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

      // Quantized color buckets for efficient batch drawing
      // 10 buckets representing activation levels from 0 to 1
      const BUCKET_COUNT = 10;
      type DotBatch = { x: number; y: number; r: number };
      const batches: DotBatch[][] = Array.from({ length: BUCKET_COUNT }, () => []);

      for (let c = 0; c < cols; c++) {
        const x = c * spacing + (spacing / 2);
        const nx = x / width; // 0.0 (left) to 1.0 (right)

        // Strict spatial filter:
        // Left side (< 0.32) is completely clear for headline, description & CTA form.
        // Left-center (0.32 - 0.55): faint, restrained transition.
        // Center-right (0.55 - 0.78): clearly visible wave motion.
        // Right edge (0.78 - 1.0): strongest visual activity.
        if (nx < 0.30) continue;

        const normX = (nx - 0.30) / 0.70; // 0.0 at nx=0.30, 1.0 at nx=1.0
        const spatialWeight = Math.pow(normX, 1.55);

        for (let r = 0; r < rows; r++) {
          const y = r * spacing + (spacing / 2);
          const ny = y / height;

          // Gentle vertical attenuation near top/bottom boundaries
          const verticalWeight = Math.sin(Math.PI * Math.max(0, Math.min(1, ny)));
          const edgeSoftness = Math.pow(verticalWeight, 0.35);

          const finalSpatialFilter = spatialWeight * edgeSoftness;
          if (finalSpatialFilter < 0.02) continue;

          // ================= MOTION MECHANICS (RIGHT TO LEFT) =================
          // Waves moving from right to left: phase depends on (x + speed * t)
          
          // 1. Primary broad traveling wave front moving leftward
          const wave1 = Math.sin((x + t * 85) * 0.013 + Math.cos(y * 0.01 + t * 0.4) * 1.6);

          // 2. Secondary diagonal ripple traveling right-to-left
          const wave2 = Math.sin((x * 0.85 + y * 0.45 + t * 120) * 0.02);

          // 3. Periodic generative creation packet sweeping across right area
          // Pulses emerge on the right and travel toward the center
          const packetPeriod = width * 1.1;
          const packetTravel = ((width - x) + t * 95) % packetPeriod;
          const packetDist = Math.abs(packetTravel - width * 0.4);
          const wavePacket = Math.exp(-Math.pow(packetDist / (width * 0.22), 2));

          // 4. Subtle ambient breathing ripple
          const waveBreathe = Math.sin(y * 0.018 - t * 0.6) * Math.cos(x * 0.008 + t * 0.25);

          // Combine raw wave energy normalized to [0, 1]
          const rawEnergy = Math.max(
            0,
            Math.min(
              1,
              0.40 * (wave1 * 0.5 + 0.5) +
              0.25 * (wave2 * 0.5 + 0.5) +
              0.25 * wavePacket +
              0.10 * (waveBreathe * 0.5 + 0.5)
            )
          );

          // Activation level combines raw wave energy with spatial restriction
          const activation = rawEnergy * finalSpatialFilter;

          // Base dormant dots have faint presence on the right, zero on the left
          const baseAlpha = 0.07 * finalSpatialFilter;
          const activeAlpha = activation * 0.88;
          const totalAlpha = baseAlpha + activeAlpha;

          if (totalAlpha < 0.025) continue;

          // Dynamic radius expansion:
          // Unlit dot radius: ~1.1px
          // Fully illuminated dot radius: ~3.8px
          const dotRadius = 1.1 + activation * 2.7;

          // Sort into quantized bucket based on activation level
          const bucketIdx = Math.min(
            BUCKET_COUNT - 1,
            Math.floor(activation * (BUCKET_COUNT - 0.001))
          );

          batches[bucketIdx].push({ x, y, r: dotRadius });
        }
      }

      // Render batches with single fill calls
      for (let b = 0; b < BUCKET_COUNT; b++) {
        const batch = batches[b];
        if (batch.length === 0) continue;

        const normalizedLevel = b / (BUCKET_COUNT - 1); // 0.0 to 1.0

        // Color interpolation according to illumination level
        let rVal: number, gVal: number, bVal: number;
        let alpha: number;

        if (normalizedLevel < 0.35) {
          // Low activation: soft neutral stone (#ABA9AD) with low opacity
          const factor = normalizedLevel / 0.35;
          rVal = Math.round(COLOR_STONE[0] + (COLOR_ACCENT[0] - COLOR_STONE[0]) * factor);
          gVal = Math.round(COLOR_STONE[1] + (COLOR_ACCENT[1] - COLOR_STONE[1]) * factor);
          bVal = Math.round(COLOR_STONE[2] + (COLOR_ACCENT[2] - COLOR_STONE[2]) * factor);
          alpha = 0.12 + normalizedLevel * 0.35;
        } else if (normalizedLevel < 0.75) {
          // Medium activation: warm brand accent #6B6556
          const factor = (normalizedLevel - 0.35) / 0.40;
          rVal = Math.round(COLOR_ACCENT[0] + (COLOR_LIGHT[0] - COLOR_ACCENT[0]) * factor);
          gVal = Math.round(COLOR_ACCENT[1] + (COLOR_LIGHT[1] - COLOR_ACCENT[1]) * factor);
          bVal = Math.round(COLOR_ACCENT[2] + (COLOR_LIGHT[2] - COLOR_ACCENT[2]) * factor);
          alpha = 0.45 + factor * 0.35;
        } else {
          // Peak activation (wave crest): deep charcoal #22201B / #3D3930
          const factor = (normalizedLevel - 0.75) / 0.25;
          rVal = Math.round(COLOR_LIGHT[0] + (COLOR_DEEP[0] - COLOR_LIGHT[0]) * factor);
          gVal = Math.round(COLOR_LIGHT[1] + (COLOR_DEEP[1] - COLOR_LIGHT[1]) * factor);
          bVal = Math.round(COLOR_LIGHT[2] + (COLOR_DEEP[2] - COLOR_LIGHT[2]) * factor);
          alpha = 0.80 + factor * 0.18;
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
