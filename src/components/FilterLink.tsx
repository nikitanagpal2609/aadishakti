'use client';

import type { ReactNode } from 'react';

/** A card that jumps to the photo gallery and filters it (see Gallery.tsx). */
export default function FilterLink({ cat, className, children }: { cat: string; className?: string; children: ReactNode }) {
  return (
    <a
      href="#gallery"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent('gallery-filter', { detail: cat }))}
    >
      {children}
    </a>
  );
}
