'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Wires up scroll behaviour for whatever page is currently showing. Server components just mark up:
 *   data-anim="up|left|right|zoom|wipe"   one element animates in once
 *   data-stagger                          children animate in one after another
 *   data-parallax="0.12"                  image drifts at a fraction of scroll speed
 *   .count[data-to]                       number counts up
 *   .timeline                             line fills as you scroll
 *   .subnav a                             scroll-spy on the services jump bar
 * Everything is visible by default when JS is off (see <noscript> in layout) and when the visitor prefers reduced motion.
 */
export default function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const all = <T extends Element = HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T>(sel));
    const timers: number[] = [];
    const observers: IntersectionObserver[] = [];
    let raf = 0;

    const init = () => {
      // ---- stagger index
      all('[data-stagger]').forEach((c) =>
        Array.from(c.children).forEach((k, i) => (k as HTMLElement).style.setProperty('--i', String(i))),
      );

      // ---- reveal on scroll
      const targets = all('[data-anim],[data-stagger]');
      if (!('IntersectionObserver' in window)) {
        targets.forEach((t) => t.classList.add('in', 'done'));
      } else {
        const proxy = new Map<Element, Element[]>(); // wipe elements are clipped to nothing at first, so watch their parent
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (!e.isIntersecting) return;
              const t = e.target;
              io.unobserve(t);
              const wipes = proxy.get(t);
              if (wipes) {
                wipes.forEach((w) => w.classList.add('in'));
                return;
              }
              t.classList.add('in');
              if (t.hasAttribute('data-stagger')) timers.push(window.setTimeout(() => t.classList.add('done'), 1600));
            });
          },
          { threshold: 0.14, rootMargin: '0px 0px -7% 0px' },
        );
        observers.push(io);
        targets.forEach((el) => {
          const d = el.getAttribute('data-delay');
          if (d) (el as HTMLElement).style.setProperty('--delay', `${d}ms`);
          const p = el.parentElement;
          if (el.getAttribute('data-anim') === 'wipe' && p) {
            if (!proxy.has(p)) {
              proxy.set(p, []);
              io.observe(p);
            }
            proxy.get(p)!.push(el);
          } else {
            io.observe(el);
          }
        });
        // safety net: if an observer callback is ever missed (heavy load, very fast scrolling), reveal anything
        // that is on screen as soon as scrolling pauses, so content can never stay hidden.
        const sweep = () => {
          all('[data-anim]:not(.in),[data-stagger]:not(.in)').forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('in');
          });
        };
        let idle = 0;
        const onIdleScroll = () => {
          window.clearTimeout(idle);
          idle = window.setTimeout(sweep, 220);
        };
        window.addEventListener('scroll', onIdleScroll, { passive: true });
        timers.push(window.setTimeout(sweep, 2500));
        removeSweep = () => {
          window.clearTimeout(idle);
          window.removeEventListener('scroll', onIdleScroll);
        };
      }

      // ---- counters
      const countUp = (el: HTMLElement) => {
        const to = Number(el.dataset.to);
        if (reduce || Number.isNaN(to)) {
          el.textContent = String(to);
          return;
        }
        const t0 = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - t0) / 1400, 1);
          el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      if ('IntersectionObserver' in window) {
        const cio = new IntersectionObserver(
          (entries) =>
            entries.forEach((e) => {
              if (e.isIntersecting) {
                countUp(e.target as HTMLElement);
                cio.unobserve(e.target);
              }
            }),
          { threshold: 0.6 },
        );
        observers.push(cio);
        all('.count').forEach((el) => {
          if (!reduce) el.textContent = '0';
          cio.observe(el);
        });
      }

      // ---- parallax + timeline progress
      const par = all<HTMLElement>('[data-parallax]').map((el) => ({ el, k: parseFloat(el.dataset.parallax ?? '') || 0.15 }));
      const timelines = all('.timeline');
      let ticking = false;
      const frame = () => {
        ticking = false;
        const vh = window.innerHeight;
        if (!reduce) {
          par.forEach(({ el, k }) => {
            const box = el.parentElement?.getBoundingClientRect();
            if (!box || box.bottom < -100 || box.top > vh + 100) return;
            el.style.translate = `0 ${Math.round((box.top + box.height / 2 - vh / 2) * -k)}px`;
          });
        }
        timelines.forEach((t) => {
          const r = t.getBoundingClientRect();
          const p = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height));
          (t as HTMLElement).style.setProperty('--p', p.toFixed(3));
        });
      };
      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          raf = requestAnimationFrame(frame);
        }
      };
      if (par.length || timelines.length) {
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        frame();
      }

      // ---- services sub-navigation scroll-spy
      const links = all<HTMLAnchorElement>('.subnav a');
      if (links.length && 'IntersectionObserver' in window) {
        const spy = new IntersectionObserver(
          (entries) =>
            entries.forEach((e) => {
              if (!e.isIntersecting) return;
              links.forEach((a) => {
                const on = a.getAttribute('href') === `#${e.target.id}`;
                a.classList.toggle('active', on);
                const bar = a.parentElement;
                if (on && bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: a.offsetLeft - 24, behavior: 'smooth' });
              });
            }),
          { rootMargin: '-40% 0px -55% 0px' },
        );
        observers.push(spy);
        links.forEach((a) => {
          const s = document.querySelector(a.getAttribute('href') ?? '');
          if (s) spy.observe(s);
        });
      }

      cleanupScroll = () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      };
    };

    let cleanupScroll = () => {};
    let removeSweep = () => {};
    // wait a tick so React has finished hydrating before we touch the DOM
    const start = window.setTimeout(init, 60);
    return () => {
      window.clearTimeout(start);
      timers.forEach((t) => window.clearTimeout(t));
      observers.forEach((o) => o.disconnect());
      cancelAnimationFrame(raf);
      cleanupScroll();
      removeSweep();
    };
  }, [pathname]);

  return null;
}
