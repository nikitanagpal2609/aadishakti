import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="sec">
      <div className="wrap" style={{ maxWidth: 720 }}>
        <h1 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 800, color: 'var(--c700)' }}>That page could not be found.</h1>
        <span className="rule" />
        <p>The address may have changed. Try one of these instead.</p>
        <p style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link className="btn btn-primary" href="/">Home</Link>
          <Link className="btn btn-line" href="/projects">Projects</Link>
          <Link className="btn btn-line" href="/contact">Contact us</Link>
        </p>
      </div>
    </section>
  );
}
