import Link from 'next/link';

export default function CtaBand() {
  return (
    <section className="cta-band" aria-label="Contact call to action">
      <div className="wrap cta-in">
        <div data-anim="left">
          <h2>Have a project in mind?</h2>
          <p>Tell us what you need built, installed or investigated and we will get back to you.</p>
        </div>
        <Link className="btn btn-light" data-anim="right" href="/contact">
          Contact us
        </Link>
      </div>
    </section>
  );
}
