import { Fragment, type CSSProperties } from 'react';

/** Splits a headline into masked words so each can rise into place (pure CSS animation). */
export default function Words({ text, start = 0.15, step = 0.09 }: { text: string; start?: number; step?: number }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {/* the space sits OUTSIDE the clipped .w box, otherwise trailing whitespace collapses and words run together */}
          {i > 0 ? ' ' : null}
          <span className="w">
            <span style={{ '--d': `${(start + i * step).toFixed(2)}s` } as CSSProperties}>{word}</span>
          </span>
        </Fragment>
      ))}
    </>
  );
}
