import Link from 'next/link';
import Pic from './Pic';
import Words from './Words';

export default function Banner({
  crumb,
  title,
  lead,
  image,
  position = '50% 50%',
}: {
  crumb: string;
  title: string;
  lead: string;
  image: string;
  position?: string;
}) {
  return (
    <section className="banner" aria-label="Page title">
      <Pic name={image} alt="" aria-hidden="true" className="banner-img" parallax={0.12} priority style={{ objectPosition: position }} />
      <div className="banner-shade" />
      <div className="wrap banner-in">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1>
          <Words text={title} start={0.1} step={0.07} />
        </h1>
        <p data-anim="up" data-delay="450">
          {lead}
        </p>
      </div>
    </section>
  );
}
