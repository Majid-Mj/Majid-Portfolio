'use client';

import React, { useEffect, useRef } from 'react';

export const SilkBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    const speed = 0.02;
    const scale = 2;
    const noiseIntensity = 0.8;

    // High performance resolution downscaling (renders 10x faster for 0 CPU lag)
    const resizeCanvas = () => {
      canvas.width = Math.max(320, Math.floor(window.innerWidth / 2.5));
      canvas.height = Math.max(180, Math.floor(window.innerHeight / 2.5));
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Simple noise function
    const noise = (x: number, y: number) => {
      const G = 2.71828;
      const rx = G * Math.sin(G * x);
      const ry = G * Math.sin(G * y);
      return (rx * ry * (1 + x)) % 1;
    };

    let lastFrameTime = performance.now();
    const fpsLimit = 40; // Target 40 FPS cap for 0% CPU strain
    const frameInterval = 1000 / fpsLimit;

    const animate = (now: number) => {
      // Pause animation calculation if browser tab is inactive
      if (document.hidden) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      const elapsed = now - lastFrameTime;

      if (elapsed > frameInterval) {
        lastFrameTime = now - (elapsed % frameInterval);

        const { width, height } = canvas;

        // Create gradient background
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#151417');
        gradient.addColorStop(0.5, '#201e22');
        gradient.addColorStop(1, '#151417');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // Create silk-like pattern
        const imageData = ctx.createImageData(width, height);
        const data = imageData.data;

        // Pixel Stride: Step by 2 pixels for maximum performance
        for (let x = 0; x < width; x += 2) {
          for (let y = 0; y < height; y += 2) {
            const u = (x / width) * scale;
            const v = (y / height) * scale;

            const tOffset = speed * time;
            const tex_x = u;
            const tex_y = v + 0.03 * Math.sin(8.0 * tex_x - tOffset);

            const pattern = 0.6 + 0.4 * Math.sin(
              5.0 * (tex_x + tex_y +
                Math.cos(3.0 * tex_x + 5.0 * tex_y) +
                0.02 * tOffset) +
              Math.sin(20.0 * (tex_x + tex_y - 0.1 * tOffset))
            );

            const rnd = noise(x, y);
            const intensity = Math.max(0, pattern - (rnd / 15.0) * noiseIntensity);

            // Balanced subtle dark purple-gray silk palette
            const r = Math.floor(95 * intensity);
            const g = Math.floor(90 * intensity);
            const b = Math.floor(102 * intensity);
            const a = 255;

            // Fill 2x2 pixel block
            for (let dy = 0; dy < 2 && y + dy < height; dy++) {
              for (let dx = 0; dx < 2 && x + dx < width; dx++) {
                const index = ((y + dy) * width + (x + dx)) * 4;
                if (index < data.length) {
                  data[index] = r;
                  data[index + 1] = g;
                  data[index + 2] = b;
                  data[index + 3] = a;
                }
              }
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);

        // Add subtle overlay for depth
        const overlayGradient = ctx.createRadialGradient(
          width / 2, height / 2, 0,
          width / 2, height / 2, Math.max(width, height) / 2
        );
        overlayGradient.addColorStop(0, 'rgba(0, 0, 0, 0.15)');
        overlayGradient.addColorStop(1, 'rgba(0, 0, 0, 0.5)');

        ctx.fillStyle = overlayGradient;
        ctx.fillRect(0, 0, width, height);

        time += 1;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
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
