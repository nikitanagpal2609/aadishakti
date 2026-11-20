import Link from 'next/link';
import Pic from './Pic';
import { SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="f-grid">
          <div>
            <Link className="f-logo" href="/" aria-label={`${SITE.name}, home`}>
              <Pic name="logo.png" alt={SITE.name} sizes="160px" />
            </Link>
            <p className="tagline">{SITE.tagline}</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/quality">Quality &amp; safety</Link></li>
              <li><Link href="/clients">Clients</Link></li>
              <li><Link href="/contact">Contact us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <p>Chinyot Colony, Rohtak, Haryana – 124001</p>
            <p>Gomti Nagar, Lucknow, Uttar Pradesh – 226010</p>
            <p>Pathum Thani Province, Thailand</p>
            <p style={{ marginTop: 12 }}><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p>
              <a href={`tel:${SITE.phones[0].tel}`}>{SITE.phones[0].display}</a> &nbsp;/&nbsp;{' '}
              <a href={`tel:${SITE.phones[1].tel}`}>{SITE.phones[1].display}</a>
            </p>
          </div>
        </div>
        <div className="f-bar">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <span>Electrical, mechanical, civil and telecom engineering.</span>
        </div>
      </div>
    </footer>
  );
}
