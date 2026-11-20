'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  label: string;
  variant?: 'feature' | 'multi';
  autoplay?: boolean;
  dots?: boolean;
  bar?: boolean;
};

/**
 * Scroll-snap carousel: swipe on touch, arrow keys on the track, buttons, dots or progress bar.
 * Autoplay pauses on hover/focus/touch, when off-screen, when the tab is hidden, and never runs for visitors
 * who prefer reduced motion. Each direct child of the track must be an element with class "slide".
 */
export default function Carousel({ children, label, variant = 'feature', autoplay = false, dots = false, bar = false }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const hover = useRef(false);
  const visible = useRef(true);
  const reduce = useRef(false);
  const [idx, setIdx] = useState(0);
  const [max, setMax] = useState(0);
  const [playing, setPlaying] = useState(autoplay);

  const step = useCallback(() => {
    const t = track.current;
    const first = t?.children[0] as HTMLElement | undefined;
    if (!t || !first) return 1;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    return first.getBoundingClientRect().width + gap;
  }, []);

  const calcMax = useCallback(() => {
    const t = track.current;
    return t ? Math.max(0, Math.round((t.scrollWidth - t.clientWidth) / step())) : 0;
  }, [step]);

  const go = useCallback(
    (i: number) => {
      const t = track.current;
      if (!t) return;
      const n = Math.max(0, Math.min(calcMax(), i));
      t.scrollTo({ left: n * step(), behavior: reduce.current ? 'auto' : 'smooth' });
    },
    [calcMax, step],
  );

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const m = calcMax();
    let i = Math.round(t.scrollLeft / step());
    if (t.scrollLeft + t.clientWidth >= t.scrollWidth - 4) i = m;
    setMax(m);
    setIdx(i);
    Array.from(t.children).forEach((s, k) => s.classList.toggle('is-active', k === i));
  }, [calcMax, step]);

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce.current) setPlaying(false);
    update();
    window.addEventListener('resize', update);
    const el = root.current;
    const io = el ? new IntersectionObserver((e) => (visible.current = e[0].isIntersecting), { threshold: 0.3 }) : null;
    if (el && io) io.observe(el);
    return () => {
      window.removeEventListener('resize', update);
      io?.disconnect();
    };
  }, [update]);

  useEffect(() => {
    if (!autoplay || !playing) return;
    const id = window.setInterval(() => {
      if (hover.current || !visible.current || document.hidden) return;
      const t = track.current;
      if (!t) return;
      const cur = Math.round(t.scrollLeft / step());
      if (cur >= calcMax()) go(0);
      else go(cur + 1);
    }, 5600);
    return () => window.clearInterval(id);
  }, [autoplay, playing, calcMax, go, step]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(idx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(idx - 1);
    }
  };

  return (
    <div
      ref={root}
      className={`car${variant === 'multi' ? ' multi' : ''}`}
      data-anim="up"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => (hover.current = true)}
      onMouseLeave={() => (hover.current = false)}
      onFocus={() => (hover.current = true)}
      onBlur={() => (hover.current = false)}
      onTouchStart={() => (hover.current = true)}
      onTouchEnd={() => window.setTimeout(() => (hover.current = false), 4000)}
    >
      <div className="car-track" ref={track} tabIndex={0} aria-label={`${label}, slides`} onKeyDown={onKey} onScroll={() => requestAnimationFrame(update)}>
        {children}
      </div>
      <div className="car-ctl">
        <button className="car-prev" type="button" aria-label="Previous" disabled={idx <= 0 && !autoplay} onClick={() => go(idx - 1)}>‹</button>
        <button className="car-next" type="button" aria-label="Next" disabled={idx >= max && !autoplay} onClick={() => (idx >= max ? go(0) : go(idx + 1))}>›</button>
        {dots ? (
          <div className="car-dots">
            {Array.from({ length: max + 1 }, (_, i) => (
              <button key={i} type="button" aria-label={`Go to slide ${i + 1}`} aria-current={i === idx ? 'true' : 'false'} onClick={() => go(i)} />
            ))}
          </div>
        ) : null}
        {bar ? (
          <div className="car-bar" aria-hidden="true">
            <i style={{ width: `${max > 0 ? (idx / max) * 100 : 100}%` }} />
          </div>
        ) : null}
        {autoplay ? (
          <button className="car-play" type="button" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying((p) => !p)}>
            {playing ? '❚❚' : '▶'}
          </button>
        ) : null}
      </div>
    </div>
  );
}
