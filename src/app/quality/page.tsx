import type { Metadata } from 'next';
import Pic from '@/components/Pic';
import Banner from '@/components/Banner';
import SectionHead from '@/components/SectionHead';
import CtaBand from '@/components/CtaBand';
import { DIMS } from '@/lib/image-dims';

export const metadata: Metadata = {
  title: 'Quality and safety',
  description:
    'Aadi Shakti Enterprises quality management and health, safety and environment commitments: process excellence, right first time and Zero Harm.',
  alternates: { canonical: '/quality' },
  openGraph: { url: '/quality', title: 'Quality and safety | Aadi Shakti Enterprises' },
};

const HSE_PHOTOS = [
  ['hse-1.jpg', 'Worker in helmet and safety harness on an elevated structure'],
  ['hse-2.jpg', 'Worker in helmet and orange vest at a site fence'],
  ['hse-3.jpg', 'Worker in high-visibility vest and safety gear on open ground'],
  ['hse-4.jpg', 'Site crew gathered at the base of a lattice structure'],
] as const;

const QUALITY = [
  ['Process Excellence', 'Long-term quality control through established processes and systems.'],
  ['Quality Culture', 'Policies and procedures that guide how our people work.'],
  ['Client-Focused Standards', 'We identify and control the quality standard and design quality our clients define.'],
  ['Quality Planning', 'We set the measures for the quality required, including construction methods, equipment, materials and personnel.'],
  ['Right First Time', 'All parties work together to deliver the best, first time.'],
  ['Continuous Improvement', 'A process for correcting potential quality deficiencies as they arise.'],
] as const;

const SAFETY = [
  ['Safety First', 'The safety and wellbeing of our people is our top priority.'],
  ['Risk Management', 'Proactive identification, assessment and control of risks.'],
  ['Training and Awareness', 'Continuous training to build a strong safety culture.'],
  ['Compliance', 'Strict adherence to legal requirements and industry standards.'],
  ['Continuous Improvement', 'Regular audits and reviews to improve performance.'],
] as const;

const Cards = ({ items }: { items: readonly (readonly [string, string])[] }) => (
  <div className="cards3" data-stagger>
    {items.map(([t, d]) => (
      <div className="pcard" key={t}><h3>{t}</h3><p>{d}</p></div>
    ))}
  </div>
);

export default function QualityPage() {
  return (
    <>
      <Banner
        crumb="Quality & Safety"
        title="Quality, Health, Safety and Environment come first."
        lead="HSEQ is the foundation of our operations: a safe and healthy workplace, environmental responsibility and quality in every project."
        image="tower-site-b.jpg"
        position="50% 60%"
      />

      <section className="sec">
        <div className="wrap">
          <div className="cols2">
            <div>
              <SectionHead title="Quality management" />
              <p data-anim="up" data-delay="100">
                Quality matters to every member of our team. We keep evaluating and improving the service we offer, and aim to deliver projects
                that go beyond fit-for-purpose in quality of build and function, through a proven Quality Management System.
              </p>
            </div>
            <div className="vision" data-anim="right" style={{ marginTop: 0 }}>
              <h3>Delivering quality. Building trust. Creating value.</h3>
              <p>
                We regularly monitor and seek to improve the quality of our service through customer satisfaction surveys and your feedback, so
                we can set goals and standards that improve delivery further.
              </p>
            </div>
          </div>
          <h3 className="sub-h" data-anim="up">Our Quality Principles</h3>
          <Cards items={QUALITY} />
        </div>
      </section>

      <section className="sec mist">
        <div className="wrap">
          <div className="cols2">
            <div>
              <div className="hse-head" data-anim="up">
                <Pic name="hse-logo.jpg" alt="HSE: Health, Safety, Environment" sizes="78px" />
                <h2 style={{ fontSize: 'clamp(1.7rem,3vw,2.4rem)', fontWeight: 800, letterSpacing: '-.025em' }}>Health, safety and environment</h2>
              </div>
              <p data-anim="up" data-delay="100">
                The wellbeing of people at work, and of people affected by our work, is our highest priority. Our staff are our most important
                asset, and their health and safety is our greatest responsibility. Management is committed to a safe and healthy working
                environment, and we carry out all activities with care for the environment.
              </p>
              <p data-anim="up" data-delay="150">
                Our HSEQ management system is built on proactive planning, risk assessment, safety training, regular inspections and continuous
                improvement. We comply with all statutory regulations and industry standards.
              </p>
            </div>
            <div className="zero" data-anim="right" style={{ marginTop: 0, fontSize: 'clamp(1.3rem,2.2vw,1.7rem)', padding: 30 }}>
              We believe every incident is preventable. We protect our employees, clients, contractors and the communities we serve. Our goal is Zero Harm.
            </div>
          </div>
          <h3 className="sub-h" data-anim="up">Our safety commitments</h3>
          <Cards items={SAFETY} />
          <div className="hse-photos" data-stagger>
            {HSE_PHOTOS.map(([name, alt]) => {
              const [w, h] = DIMS[name];
              return <Pic key={name} name={name} alt={alt} sizes="(max-width: 640px) 50vw, 25vw" style={{ flexGrow: w / h }} />;
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
