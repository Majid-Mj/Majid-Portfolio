'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Animated "silk" background.
 *
 * Performance notes:
 * - The pattern is very low-frequency, so it is rendered into a tiny canvas
 *   (1/6 of the viewport per axis) and upscaled by the browser's bilinear
 *   filtering. That alone is ~36x fewer pixels than full resolution and
 *   replaces the expensive full-screen CSS `blur()` that was re-applied every frame.
 * - ImageData and the per-pixel noise are allocated once per resize, not per frame.
 * - The static radial vignette is plain CSS instead of being redrawn each frame.
 * - The loop stops completely while the tab is hidden, and draws a single
 *   still frame when the user prefers reduced motion.
 */

const DOWNSCALE = 6;
const FPS = 30;
const FRAME_MS = 1000 / FPS;
const TIME_PER_MS = 0.04; // matches the original 1 tick per frame at 40fps
const SPEED = 0.02;
const SCALE = 2;
const NOISE_INTENSITY = 0.8;

const noise = (x: number, y: number) => {
  const G = 2.71828;
  const rx = G * Math.sin(G * x);
  const ry = G * Math.sin(G * y);
  return (rx * ry * (1 + x)) % 1;
};

export const SilkBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let imageData: ImageData;
    let noiseTerm: Float32Array; // precomputed (rnd / 15) * intensity per pixel

    const resize = () => {
      width = Math.max(64, Math.ceil(window.innerWidth / DOWNSCALE));
      height = Math.max(36, Math.ceil(window.innerHeight / DOWNSCALE));
      canvas.width = width;
      canvas.height = height;
      imageData = ctx.createImageData(width, height);
      noiseTerm = new Float32Array(width * height);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          // Sample noise on the original canvas' coordinate grid so the grain looks the same.
          noiseTerm[y * width + x] =
            (noise(x * DOWNSCALE / 2.5, y * DOWNSCALE / 2.5) / 15) * NOISE_INTENSITY;
        }
      }
    };

    const draw = (time: number) => {
      const data = imageData.data;
      const t = SPEED * time;
      let i = 0;
      for (let y = 0; y < height; y++) {
        const v = (y / height) * SCALE;
        for (let x = 0; x < width; x++) {
          const u = (x / width) * SCALE;
          const ty = v + 0.03 * Math.sin(8.0 * u - t);
          const pattern =
            0.6 +
            0.4 *
              Math.sin(
                5.0 * (u + ty + Math.cos(3.0 * u + 5.0 * ty) + 0.02 * t) +
                  Math.sin(20.0 * (u + ty - 0.1 * t))
              );
          const intensity = Math.max(0, pattern - noiseTerm[y * width + x]);
          const p = i * 4;
          data[p] = 95 * intensity;
          data[p + 1] = 90 * intensity;
          data[p + 2] = 102 * intensity;
          data[p + 3] = 255;
          i++;
        }
      }
      ctx.putImageData(imageData, 0, 0);
    };

    resize();

    let rafId: number | null = null;
    let last = 0;
    const start = performance.now();

    const frame = (now: number) => {
      rafId = requestAnimationFrame(frame);
      if (now - last < FRAME_MS) return;
      last = now;
      draw((now - start) * TIME_PER_MS);
    };

    const startLoop = () => {
      if (rafId === null && !reduceMotion) rafId = requestAnimationFrame(frame);
    };
    const stopLoop = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = null;
    };

    const onResize = () => {
      resize();
      draw((performance.now() - start) * TIME_PER_MS);
    };
    const onVisibility = () => (document.hidden ? stopLoop() : startLoop());

    draw(0);
    startLoop();
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stopLoop();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: '#040404',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    >
      {/* Low-res canvas, smoothly upscaled by the browser */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
        }}
      />

      {/* Radial vignette (was redrawn on the canvas every frame) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'radial-gradient(circle farthest-side at center, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.5) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top to Bottom Depth Overlay Gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.35), transparent 50%, rgba(0,0,0,0.55))',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
