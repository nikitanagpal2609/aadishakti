'use client';

import { useState } from 'react';
import Pic from './Pic';
import Lightbox from './Lightbox';

const LETTER = [
  {
    src: '/images/adani-letter.jpg',
    cap: 'Letter from Adani TotalEnergies E-Mobility Ltd',
    loc: 'Top performing vendor, Q2 FY26 (14 October 2025)',
  },
];

export default function LetterViewer() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <button type="button" id="letterBtn" aria-label="Enlarge the Adani TotalEnergies E-Mobility letter" onClick={() => setOpen(0)}>
        <Pic
          name="adani-letter.jpg"
          alt="Letter from Adani TotalEnergies E-Mobility Ltd congratulating Aadi Shakti on being a top performing vendor"
          sizes="(max-width: 980px) 90vw, 480px"
        />
      </button>
      <Lightbox items={LETTER} index={open} onClose={() => setOpen(null)} onStep={() => undefined} />
    </>
  );
}
