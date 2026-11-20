'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import Lightbox from './Lightbox';
import { GALLERY, GALLERY_FILTERS, type GalleryCat } from '@/lib/gallery';

type Filter = 'all' | GalleryCat;
const VALID = GALLERY_FILTERS.map((f) => f.key) as string[];
const isFilter = (v: unknown): v is Filter => typeof v === 'string' && VALID.includes(v);

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(() => (filter === 'all' ? GALLERY : GALLERY.filter((g) => g.cat === filter)), [filter]);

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
        {items.map((g, i) => (
          <button
            key={`${filter}-${g.src}`}
            type="button"
            className="g"
            style={{ animationDelay: `${Math.min(i * 30, 420)}ms` }}
            aria-label={`Open photo: ${g.cap}, ${g.loc}`}
            onClick={() => setOpen(i)}
          >
            <Image src={g.src} alt={`${g.cap}, ${g.loc}`} width={g.w} height={g.h} sizes="(max-width: 1100px) 50vw, 33vw" />
            <span className="cap">
              <b>{g.cap}</b>
              {g.loc}
            </span>
          </button>
        ))}
      </div>

      <Lightbox
        items={items}
        index={open}
        onClose={() => setOpen(null)}
        onStep={(d) => setOpen((i) => (i === null ? null : (i + d + items.length) % items.length))}
      />
    </>
  );
}
