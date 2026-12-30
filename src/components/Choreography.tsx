import { useEffect, useRef, useState, type ReactNode } from 'react';

type MotionVariant =
  | 'shutter-x'
  | 'strata-up'
  | 'aperture'
  | 'mask-quote'
  | 'slide-left'
  | 'slide-right'
  | 'plinth-settle';

interface ChoreographedBlockProps {
  variant: MotionVariant;
  delayMs?: number;
  className?: string;
  children?: ReactNode;
  threshold?: number;
}

const VARIANT_CLASS: Record<MotionVariant, string> = {
  'shutter-x': 'motion-shutter-x',
  'strata-up': 'motion-strata-up',
  aperture: 'motion-aperture',
  'mask-quote': 'motion-mask-quote',
  'slide-left': 'motion-slide-left',
  'slide-right': 'motion-slide-right',
  'plinth-settle': 'motion-plinth-settle',
};

export function useReveal(threshold = 0.05) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

export function ChoreographedBlock({
  variant,
  delayMs = 0,
  className = '',
  children,
  threshold = 0.05,
}: ChoreographedBlockProps) {
  const { ref, visible } = useReveal(threshold);

  return (
    <div
      ref={ref}
      data-visible={visible ? 'true' : 'false'}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`${VARIANT_CLASS[variant]} ${className}`}
    >
      {children}
    </div>
  );
}

/** Smooth scroll-linked horizontal parallax offset for decorative ribbon strips */
export function useScrollProgress() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = vh + rect.height;
      const raw = (vh - rect.top) / total;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return { ref, progress };
}
