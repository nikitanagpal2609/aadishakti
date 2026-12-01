'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import Lightbox from './Lightbox';
import { GALLERY, GALLERY_FILTERS, type GalleryCat } from '@/lib/gallery';

type Filter = 'all' | GalleryCat;
const VALID = GALLERY_FILTERS.map((f) => f.key) as string[];
const isFilter = (v: unknown): v is Filter => typeof v === 'string' && VALID.includes(v);
const PAGE = 12;

/** Up to five consecutive page numbers, kept around the current page. */
function pageWindow(current: number, total: number): number[] {
  const size = Math.min(5, total);
  const first = Math.min(Math.max(current - 2, 0), total - size);
  return Array.from({ length: size }, (_, i) => first + i);
}

function Chevron({ dir, double }: { dir: 'l' | 'r'; double?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={dir === 'r' ? { transform: 'scaleX(-1)' } : undefined}
    >
      {double ? (
        <>
          <path d="M13 6l-6 6 6 6" />
          <path d="M20 6l-6 6 6 6" />
        </>
      ) : (
        <path d="M15 6l-6 6 6 6" />
      )}
    </svg>
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<number | null>(null);
  const [page, setPage] = useState(0);

  const items = useMemo(() => (filter === 'all' ? GALLERY : GALLERY.filter((g) => g.cat === filter)), [filter]);
  const pages = Math.ceil(items.length / PAGE);
  const start = page * PAGE;
  const shown = items.slice(start, start + PAGE);

  useEffect(() => setPage(0), [filter]);

  const goTo = (p: number) => {
    setPage(p);
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    // ?cat=geo on arrival (from the home carousel) ...
    const q = new URLSearchParams(window.location.search).get('cat');
    if (isFilter(q) && q !== 'all') {
      setFilter(q);
      window.setTimeout(() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' }), 450);
    }
    // ... and clicks on the featured project cards on this page
    const onEvt = (e: Event) => {
      const cat = (e as CustomEvent<string>).detail;
      if (isFilter(cat)) setFilter(cat);
    };
    window.addEventListener('gallery-filter', onEvt);
    return () => window.removeEventListener('gallery-filter', onEvt);
  }, []);

  return (
    <>
      <div className="gal-head" style={{ marginTop: 0 }}>
        <div data-anim="up">
          <h3>Site photographs</h3>
          <span className="rule" style={{ marginBottom: 0 }} />
        </div>
        <div className="filters" role="group" aria-label="Filter photographs" data-anim="up" data-delay="150">
          {GALLERY_FILTERS.map((f) => (
            <button key={f.key} type="button" className="fbtn" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="gallery" aria-live="polite">
        {shown.map((g, i) => (
          <button
            key={`${filter}-${g.src}`}
            type="button"
            className="g"
            style={{ animationDelay: `${Math.min(i * 30, 420)}ms` }}
            aria-label={`Open photo: ${g.cap}, ${g.loc}`}
            onClick={() => setOpen(start + i)}
          >
            <Image src={g.src} alt={`${g.cap}, ${g.loc}`} width={g.w} height={g.h} sizes="(max-width: 980px) 50vw, 33vw" />
            <span className="cap">
              <b>{g.cap}</b>
              {g.loc}
            </span>
          </button>
        ))}
      </div>

      {pages > 1 && (
        <nav className="pager" aria-label="Photograph pages">
          <button type="button" className="pg" aria-label="First page" disabled={page === 0} onClick={() => goTo(0)}>
            <Chevron dir="l" double />
          </button>
          <button type="button" className="pg pg-prev" aria-label="Previous page" disabled={page === 0} onClick={() => goTo(page - 1)}>
            <Chevron dir="l" />
          </button>
          {pageWindow(page, pages).map((p) => (
            <button
              key={p}
              type="button"
              className="pg pg-num"
              aria-label={`Page ${p + 1}`}
              aria-current={p === page ? 'page' : undefined}
              onClick={() => goTo(p)}
            >
              {p + 1}
            </button>
          ))}
          <button type="button" className="pg pg-next" aria-label="Next page" disabled={page === pages - 1} onClick={() => goTo(page + 1)}>
            <Chevron dir="r" />
          </button>
          <button type="button" className="pg" aria-label="Last page" disabled={page === pages - 1} onClick={() => goTo(pages - 1)}>
            <Chevron dir="r" double />
          </button>
        </nav>
      )}

      <Lightbox
        items={items}
        index={open}
        onClose={() => setOpen(null)}
        onStep={(d) => setOpen((i) => (i === null ? null : (i + d + items.length) % items.length))}
      />
    </>
  );
}
