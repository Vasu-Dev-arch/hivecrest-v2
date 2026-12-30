import { useEffect, useRef } from 'react';

interface LivingWaveCanvasProps {
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Ambient topographic wave ribbons directly echoing the sculpted gold-to-bronze
 * strata of the Hivecrest crest. Purely ambient — no cursor tracking.
 */
export function LivingWaveCanvas({ tone = 'light', className = '' }: LivingWaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let active = false;
    let gradients: CanvasGradient[] = [];
    const lineCount = 10;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const buildGradients = () => {
      gradients = [];
      for (let i = 0; i < lineCount; i++) {
        const ratio = i / (lineCount - 1);
        const grad = ctx.createLinearGradient(0, 0, width, 0);
        if (tone === 'light') {
          const alpha = 0.11 + Math.sin(ratio * Math.PI) * 0.22;
          if (ratio < 0.35) {
            grad.addColorStop(0, 'rgba(233, 177, 42, 0)');
            grad.addColorStop(0.5, `rgba(233, 177, 42, ${alpha.toFixed(3)})`);
            grad.addColorStop(1, 'rgba(200, 136, 22, 0)');
          } else if (ratio < 0.72) {
            grad.addColorStop(0, 'rgba(200, 136, 22, 0)');
            grad.addColorStop(0.5, `rgba(165, 106, 16, ${alpha.toFixed(3)})`);
            grad.addColorStop(1, 'rgba(127, 78, 18, 0)');
          } else {
            grad.addColorStop(0, 'rgba(58, 49, 40, 0)');
            grad.addColorStop(0.5, `rgba(58, 49, 40, ${(alpha * 0.85).toFixed(3)})`);
            grad.addColorStop(1, 'rgba(58, 49, 40, 0)');
          }
        } else {
          const alpha = 0.1 + Math.sin(ratio * Math.PI) * 0.18;
          grad.addColorStop(0, 'rgba(246, 210, 59, 0)');
          grad.addColorStop(0.5, `rgba(233, 177, 42, ${alpha.toFixed(3)})`);
          grad.addColorStop(1, 'rgba(200, 136, 22, 0)');
        }
        gradients.push(grad);
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGradients();
    };

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.0005;
      ctx.clearRect(0, 0, width, height);

      const centerY = height * 0.52;
      const span = Math.min(height * 0.72, 420);
      const step = width < 640 ? 18 : 22;

      for (let i = 0; i < lineCount; i++) {
        const ratio = i / (lineCount - 1);
        const yBase = centerY - span * 0.5 + ratio * span;
        const amplitude = (12 + Math.sin(ratio * Math.PI) * 20) * (width < 520 ? 0.65 : 1);
        const frequency = 0.0085 + (i % 3) * 0.0014;
        const phase = t * (0.9 + ratio * 0.45) + i * 0.55;

        ctx.beginPath();
        for (let x = -20; x <= width + 24; x += step) {
          const envelope = Math.sin(((x + 20) / (width + 44)) * Math.PI);
          const wave =
            Math.sin(x * frequency + phase) * amplitude * (0.35 + envelope * 0.65) +
            Math.cos(x * frequency * 1.9 - phase * 0.6) * (amplitude * 0.22) * envelope;
          const y = yBase + wave;
          if (x === -20) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = gradients[i];
        ctx.lineWidth = i === 4 ? 1.65 : 1.1;
        ctx.stroke();
      }
    };

    resize();
    drawFrame(0);

    const onResize = () => {
      resize();
      if (!active) drawFrame(0);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let observer: IntersectionObserver | null = null;
    if (!prefersReduced) {
      const loop = (time: number) => {
        if (!active) return;
        drawFrame(time);
        rafId = window.requestAnimationFrame(loop);
      };

      const startLoop = () => {
        if (active) return;
        active = true;
        rafId = window.requestAnimationFrame(loop);
      };

      const stopLoop = () => {
        active = false;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              startLoop();
            } else {
              stopLoop();
            }
          },
          { threshold: 0.01 }
        );
        observer.observe(canvas);
      } else {
        startLoop();
      }
    }

    return () => {
      active = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      observer?.disconnect();
    };
  }, [tone]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
