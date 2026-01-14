import React, { useEffect, useMemo, useRef, useState } from 'react';

type CounterItem = {
  label: string;
  value: string;
  suffix?: string;
};

type CounterStatsProps = {
  title: string;
  items: CounterItem[];
};

function usePrefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
}

function useOnScreen<T extends HTMLElement>(rootMargin = '0px'): [React.RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting),
      { root: null, rootMargin, threshold: 0.2 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, isIntersecting];
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function CountUp({ target, decimals }: { target: number; decimals: number }) {
  const prefersReduced = usePrefersReducedMotion();
  const [ref, inView] = useOnScreen<HTMLSpanElement>('0px');
  const [value, setValue] = useState(0);
  const duration = 1400; // ms

  useEffect(() => {
    if (prefersReduced || !inView) return;
    let raf = 0;
    let start = 0;
    const tick = (ts: number) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(progress);
      const current = target * eased;
      setValue(current);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, inView, prefersReduced]);

  const display = useMemo(() => {
    const factor = Math.pow(10, decimals);
    return (Math.round(value * factor) / factor).toString();
  }, [value, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefersReduced ? target.toString() : display}
    </span>
  );
}

const CounterStats = ({ title, items }: CounterStatsProps): JSX.Element => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-10 md:p-14 bg-gradient-to-r from-rose-400 via-pink-400 to-orange-300 shadow-sm">
          <h2 className="text-center text-white text-3xl md:text-4xl font-extrabold tracking-tight">
            {title}
          </h2>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
            {items.map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-yellow-300 text-gray-900 text-xs font-semibold shadow-sm">
                  {item.label}
                </div>
                <div className="mt-4">
                  <span className="text-white text-6xl md:text-7xl font-extrabold tracking-tight">
                    <CountUp
                      target={parseFloat(item.value)}
                      decimals={(item.value.includes('.') ? item.value.split('.')[1].length : 0)}
                    />
                  </span>
                  {item.suffix && (
                    <span className="ml-2 text-white/90 text-4xl md:text-5xl font-bold">
                      {item.suffix}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CounterStats;

