'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Pic from './Pic';
import { NAV, SITE } from '@/lib/site';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  // close the mobile menu after navigating
  useEffect(() => setOpen(false), [pathname]);

  // no page scrolling behind the open menu; padding keeps the layout from shifting when the scrollbar goes
  useEffect(() => {
    if (!open) return;
    const { body, documentElement: root } = document;
    const prev = { root: root.style.overflow, padding: body.style.paddingRight };
    const scrollbar = window.innerWidth - root.clientWidth;
    // lock html only: overflow on body would make it a scroll container and unpin the sticky header
    root.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    // the hamburger is hidden above 1100px, so release the lock if the window is widened
    const wide = window.matchMedia('(min-width: 1101px)');
    const onWide = () => wide.matches && setOpen(false);
    wide.addEventListener('change', onWide);

    return () => {
      wide.removeEventListener('change', onWide);
      root.style.overflow = prev.root;
      body.style.paddingRight = prev.padding;
    };
  }, [open]);

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}${open ? ' open' : ''}`} id="nav">
      <div className="wrap nav-in">
        <Link className="brand" href="/" aria-label={`${SITE.name}, home`}>
          <Pic name="logo-mark.png" alt="" priority sizes="48px" />
          <span>{SITE.name}</span>
        </Link>
        <nav className="menu" id="menu" aria-label="Primary">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
          <Link className="btn btn-primary m-cta" href="/contact">
            Contact us
          </Link>
        </nav>
        <Link className="btn btn-primary nav-cta" href="/contact">
          Contact us
        </Link>
        <button
          className="burger"
          id="burger"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
        </button>
      </div>
      <div className="progress" ref={bar} aria-hidden="true" />
    </header>
  );
}
