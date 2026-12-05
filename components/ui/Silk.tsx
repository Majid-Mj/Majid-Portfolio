'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Animated "silk" background.
 *
 * Visual output is identical to the original implementation (same canvas
 * resolution, 2x2 pixel blocks, 40fps, on-canvas vignette, 12px CSS blur).
 * Only optimisations that do not change a single pixel are applied:
 * - ImageData is allocated once per resize instead of every frame.
 * - The per-block noise is precomputed once per resize (it never changes).
 * - The linear-gradient fill is gone: putImageData overwrote every pixel of it anyway.
 * - The rAF loop stops entirely while the tab is hidden instead of spinning.
 */
export const SilkBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    const speed = 0.02;
    const scale = 2;
    const noiseIntensity = 0.8;

    const noise = (x: number, y: number) => {
      const G = 2.71828;
      const rx = G * Math.sin(G * x);
      const ry = G * Math.sin(G * y);
      return (rx * ry * (1 + x)) % 1;
    };

    let width = 0;
    let height = 0;
    let imageData: ImageData;
    let noiseTerm: Float64Array; // (rnd / 15) * noiseIntensity for each 2x2 block
    let blocksY = 0;

    const resizeCanvas = () => {
      canvas.width = Math.max(320, Math.floor(window.innerWidth / 2.5));
      canvas.height = Math.max(180, Math.floor(window.innerHeight / 2.5));
      width = canvas.width;
      height = canvas.height;
      imageData = ctx.createImageData(width, height);

      const blocksX = Math.ceil(width / 2);
      blocksY = Math.ceil(height / 2);
      noiseTerm = new Float64Array(blocksX * blocksY);
      for (let bx = 0; bx < blocksX; bx++) {
        for (let by = 0; by < blocksY; by++) {
          noiseTerm[bx * blocksY + by] = (noise(bx * 2, by * 2) / 15.0) * noiseIntensity;
        }
      }
    };

    resizeCanvas();

    const draw = () => {
      const data = imageData.data;
      const tOffset = speed * time;

      // Pixel stride of 2, filling 2x2 blocks (same as original)
      for (let x = 0, bx = 0; x < width; x += 2, bx++) {
        const tex_x = (x / width) * scale;
        const sinX = 0.03 * Math.sin(8.0 * tex_x - tOffset);
        for (let y = 0, by = 0; y < height; y += 2, by++) {
          const v = (y / height) * scale;
          const tex_y = v + sinX;

          const pattern = 0.6 + 0.4 * Math.sin(
            5.0 * (tex_x + tex_y +
              Math.cos(3.0 * tex_x + 5.0 * tex_y) +
              0.02 * tOffset) +
            Math.sin(20.0 * (tex_x + tex_y - 0.1 * tOffset))
          );

          const intensity = Math.max(0, pattern - noiseTerm[bx * blocksY + by]);

          const r = Math.floor(95 * intensity);
          const g = Math.floor(90 * intensity);
          const b = Math.floor(102 * intensity);

          for (let dy = 0; dy < 2 && y + dy < height; dy++) {
            let index = ((y + dy) * width + x) * 4;
            for (let dx = 0; dx < 2 && x + dx < width; dx++, index += 4) {
              data[index] = r;
              data[index + 1] = g;
              data[index + 2] = b;
              data[index + 3] = 255;
            }
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);

      // Subtle overlay for depth (drawn on the canvas, under the CSS blur, as before)
      const overlayGradient = ctx.createRadialGradient(
        width / 2, height / 2, 0,
        width / 2, height / 2, Math.max(width, height) / 2
      );
      overlayGradient.addColorStop(0, 'rgba(0, 0, 0, 0.15)');
      overlayGradient.addColorStop(1, 'rgba(0, 0, 0, 0.5)');
      ctx.fillStyle = overlayGradient;
      ctx.fillRect(0, 0, width, height);

      time += 1;
    };

    let rafId: number | null = null;
    let lastFrameTime = performance.now();
    const fpsLimit = 40;
    const frameInterval = 1000 / fpsLimit;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const elapsed = now - lastFrameTime;
      if (elapsed > frameInterval) {
        lastFrameTime = now - (elapsed % frameInterval);
        draw();
      }
    };

    const start = () => {
      if (rafId === null) rafId = requestAnimationFrame(animate);
    };
    const stop = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = null;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    window.addEventListener('resize', resizeCanvas);
    document.addEventListener('visibilitychange', onVisibility);
    if (!document.hidden) start();

    return () => {
      stop();
      window.removeEventListener('resize', resizeCanvas);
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
      {/* GPU Upscaled & Hardware Blurred Silk Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          filter: 'blur(12px)',
          transform: 'scale(1.05) translateZ(0)',
          willChange: 'transform',
        }}
      />

      {/* Top to Bottom Depth Overlay Gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.35), transparent 50%, rgba(0,0,0,0.55))',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
