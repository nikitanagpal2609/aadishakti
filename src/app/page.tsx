import type { Metadata } from 'next';
import Link from 'next/link';
import Pic from '@/components/Pic';
import Words from '@/components/Words';
import SectionHead from '@/components/SectionHead';
import Carousel from '@/components/Carousel';
import CtaBand from '@/components/CtaBand';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const CLIENT_STRIP = [
  'Irrigation & Water Resources Dept, Haryana', 'Adani Group', 'Indian Railways', 'UPPCL', 'Public Health Dept, Haryana', 'Bajel',
  'PWD (B&R)', 'Jakson Limited', 'Military Engineer Services', 'RITES', 'Bharat Petroleum', 'ACME Solar',
  'Haryana Power Generation Corporation', 'Jain Irrigation Systems', 'Public Health Dept, Assam', 'Omaxe Construction',
];

const SERVICES = [
  { href: '/services#electrical', img: 'solar-roof-b.jpg', alt: 'Rooftop solar panels', title: 'Electrical and power', text: 'Installations, panels, earthing, lighting, solar and street lighting.' },
  { href: '/services#substations', img: 'sub-structure-a.jpg', alt: 'Substation structure', title: 'Power substations', text: '11, 33 and 66 kV substations, from foundations to erection.' },
  { href: '/services#telecom', img: 'th-pole.jpg', alt: 'Aerial fibre work', title: 'Telecom and fibre', text: 'OFC networks and telecom tower sites in India and Thailand.' },
  { href: '/services#mechanical', img: 'mech-axial-pump.jpg', alt: 'Large pump unit', title: 'Mechanical', text: 'Pumping systems, canal gates, pipelines and tower installation.' },
  { href: '/services#civil', img: 'geo-nashik-rig.jpg', alt: 'Borehole drilling rig', title: 'Civil and geotechnical', text: 'Soil investigation, surveys, testing and structural design.' },
];

const SLIDES = [
  { cat: 'sub', img: 'sub-site-wide.jpg', alt: 'Substation yard under construction', chip: 'Power substations', title: '11, 33 and 66 kV substations', text: 'Civil foundations, equipment installation and structural erection in Haryana and Maharashtra.' },
  { cat: 'sol', img: 'ev-ambedkarnagar.jpg', alt: 'Groundwork for an EV charging station', chip: 'EV charging', title: 'EV charging stations for Adani Group', text: 'Ongoing work in Uttar Pradesh. Adani TotalEnergies E-Mobility named us top performing vendor for Q2 FY26.' },
  { cat: 'tel', img: 'tower-site-b.jpg', alt: 'Telecom tower base and foundation', chip: 'Telecom and fibre', title: 'Telecom towers and OFC networks', text: 'Fibre splicing, joint closures and tower-site works, in India and in Thailand.' },
  { cat: 'geo', img: 'geo-cores-a.jpg', alt: 'Core samples in a sample box', chip: 'Geotechnical', title: 'Geotechnical investigation', text: 'Borehole drilling and soil investigation for rope-ways, MES sites and more than 200 road surveys.' },
  { cat: 'civ', img: 'road-agwanpur.jpg', alt: 'Bitumen road works in Agwanpur', chip: 'Roads', title: 'Bitumen road construction for PWD', text: 'Road works executed for the Public Works Department in Uttar Pradesh.' },
  { cat: 'sol', img: 'solar-roof-a.jpg', alt: '5 kW rooftop solar structure', chip: 'Solar', title: '5 kW rooftop solar', text: 'Mounting structure, PV module installation, conduit work and commissioning.' },
];

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-label="Introduction">
        <Pic
          name="hero.jpg"
          alt="Steel structures and equipment foundations at a substation under construction in Rahatgaon, Maharashtra"
          className="hero-img"
          parallax={0.1}
          priority
          sizes="100vw"
        />
        <div className="hero-shade" />
        <div className="hero-edge" />
        <div className="wrap hero-in">
          <h1>
            <span className="l1"><Words text="Powering development." start={0.2} step={0.12} /></span>{' '}
            <span className="l2"><Words text="Energizing futures." start={0.55} step={0.12} /></span>
          </h1>
          <p className="lead">
            Aadi Shakti Enterprises is an engineering, infrastructure and EPC company. We build power substations, telecom and fibre
            networks, pump stations, roads and foundations in India and Thailand.
          </p>
          <div className="cta">
            <Link className="btn btn-light" href="/contact">Contact us</Link>
            <Link className="btn btn-ghost" href="/projects">View our work</Link>
          </div>
        </div>
        <p className="hero-cap">Substation works, Rahatgaon, Maharashtra</p>
      </section>

      <section className="stats" aria-label="At a glance">
        <div className="wrap stats-in" data-stagger>
          <div className="stat"><b>2018</b><span>Started as a general works contractor</span></div>
          <div className="stat"><b><span className="count" data-to="100">100</span>+</b><span>Employees and partners in our teams</span></div>
          <div className="stat"><b><span className="count" data-to="200">200</span>+</b><span>Road survey projects across different states</span></div>
          <div className="stat"><b><span className="count" data-to="3">3</span></b><span>Offices in Rohtak, Lucknow and Pathum Thani</span></div>
        </div>
      </section>

      <div className="marquee" aria-label="Some of our clients">
        <div className="m-row">
          {CLIENT_STRIP.map((c) => <span key={c}>{c}</span>)}
          {CLIENT_STRIP.map((c) => <span key={`${c}-2`} aria-hidden="true">{c}</span>)}
        </div>
      </div>

      <section className="sec">
        <div className="wrap intro">
          <div>
            <SectionHead title="Built on expertise and human connections." style={{ marginBottom: 22 }} />
            <div data-anim="up" data-delay="150">
              <p>
                Aadi Shakti Enterprises began in 2018 as a general works contractor. Today we are an engineering, infrastructure and EPC
                company working in power distribution, electrical substations, transmission lines, renewable energy, EV-charging
                infrastructure, civil construction and telecom projects.
              </p>
              <p>More than 100 employees and partners make up our teams, and we act as main contractor for industrial, commercial, public and government projects.</p>
              <Link className="btn btn-line" href="/about">About us</Link>
            </div>
          </div>
          <div className="intro-img cham" data-anim="wipe">
            <Pic name="rahat-team.jpg" alt="Aadi Shakti site team in orange safety vests and helmets at the Rahatgaon substation site" sizes="(max-width: 980px) 100vw, 45vw" />
          </div>
        </div>
      </section>

      <section className="sec mist">
        <div className="wrap">
          <SectionHead title="What we do" lead="Five areas of work, delivered from design and supply through installation, testing and commissioning." />
          <div className="svc-grid" data-stagger>
            {SERVICES.map((s) => (
              <Link key={s.href} className="svc-card" href={s.href}>
                <div className="im"><Pic name={s.img} alt={s.alt} sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 20vw" /></div>
                <div className="tx"><h3>{s.title}</h3><p>{s.text}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead title="Projects delivered and in progress." lead="A selection of our work, with photographs taken on site." />
          <Carousel label="Featured projects" autoplay dots>
            {SLIDES.map((s) => (
              <article className="slide feat-slide" aria-roledescription="slide" key={s.title}>
                <div className="s-txt">
                  <span className="chip" style={{ alignSelf: 'flex-start' }}>{s.chip}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <Link className="btn btn-light" href={`/projects?cat=${s.cat}#gallery`}>See photos</Link>
                </div>
                <div className="s-img"><Pic name={s.img} alt={s.alt} sizes="(max-width: 980px) 100vw, 55vw" /></div>
              </article>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap recog-strip">
          <Pic name="adani-letter.jpg" alt="Letter from Adani TotalEnergies E-Mobility Ltd" data-anim="zoom" sizes="240px" />
          <div data-anim="right">
            <h2>Top performing vendor, Q2 FY26.</h2>
            <p>Adani TotalEnergies E-Mobility Ltd wrote to commend our performance and dedication to project timelines, quality and HSE across all of its project sites.</p>
            <Link className="btn btn-light" href="/clients">See our clients</Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
