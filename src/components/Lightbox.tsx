'use client';

import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react';

export type LightboxItem = { src: string; cap: string; loc: string; w?: number; h?: number };

/** Accessible photo viewer built on the native <dialog> element (focus trap + Esc handled by the browser). */
export default function Lightbox({
  items,
  index,
  onClose,
  onStep,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const item = index !== null ? items[index] : null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  const onClick = (e: MouseEvent<HTMLDialogElement>) => {
    const t = e.target as HTMLElement;
    if (t === e.currentTarget || t.classList.contains('lb-in')) onClose();
  };
  const onKey = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === 'ArrowLeft') onStep(-1);
    else if (e.key === 'ArrowRight') onStep(1);
  };

  return (
    <dialog ref={ref} className="lb" aria-label="Photograph viewer" onClose={onClose} onClick={onClick} onKeyDown={onKey}>
      <div className="lb-in">
        <button className="x" type="button" aria-label="Close" onClick={onClose}>×</button>
        {items.length > 1 ? (
          <>
            <button className="pv" type="button" aria-label="Previous photo" onClick={() => onStep(-1)}>‹</button>
            <button className="nx" type="button" aria-label="Next photo" onClick={() => onStep(1)}>›</button>
          </>
        ) : null}
        {item ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={item.src} src={item.src} alt={`${item.cap}, ${item.loc}`} width={item.w} height={item.h} />
        ) : null}
        <div className="lb-cap">
          <b>{item?.cap}</b>
          <span>{item?.loc}</span>
        </div>
      </div>
    </dialog>
  );
}
