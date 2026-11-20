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
