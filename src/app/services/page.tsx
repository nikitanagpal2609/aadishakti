import type { Metadata } from 'next';
import Link from 'next/link';
import Pic from '@/components/Pic';
import Banner from '@/components/Banner';
import CtaBand from '@/components/CtaBand';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Electrical installations, 11/33/66 kV substations, telecom and fibre networks, mechanical works and civil and geotechnical engineering.',
  alternates: { canonical: '/services' },
  openGraph: { url: '/services', title: 'Services | Aadi Shakti Enterprises' },
};

const ELECTRICAL = [
  'Electrical lighting and power installations', 'Consumer substations', 'HT/LT transformer substations',
  'Underground and overhead cable distribution', 'Emergency lighting', 'Lightning protection', 'Earthing systems and protection',
  'Telephone equipment and distribution', 'Telephone and data installation', 'HT/LT control panels', 'HT/LT motors',
  'Switching stations', 'Generator installations', 'Battery banks for power backup', 'Solar pumping installations',
  'Street lighting, solar and electrical', 'Capacitor bank installation', 'Rooftop solar, including 5 kW systems',
];

type Def = readonly [string, string];
const TELECOM: Def[] = [
  ['OFC cable and distribution network', 'Cable installation, fibre splicing and joint closures, with testing and commissioning.'],
  ['Telecom tower sites', 'Tower foundation and structural inspection, equipment shelter and power systems, DG backup and electrical integration, cable routing and earthing.'],
  ['Site upkeep', 'Preventive maintenance and site housekeeping.'],
];
const MECHANICAL: Def[] = [
  ['Turnkey vertical turbine pump projects', '1 to 15 cusecs, for canal-based lift irrigation systems.'],
  ['Flood management pumping systems', '2 to 100 cusecs pumping solutions for flood control.'],
  ['Horizontal water pump installations', 'Complete execution for sewage and water treatment plants.'],
  ['Canal gate installation', 'Manual and electrically operated gate systems.'],
  ['Pipeline and water supply works', 'CI, DI and MS pipelines and booster pumping systems.'],
  ['Industrial mechanical works', 'Valve, bend and coupler installation, structural fabrication, and transmission and telecom tower installation.'],
];
const CIVIL: Def[] = [
  ['Geotechnical investigation', 'Soil exploration, borehole drilling and site investigation.'],
  ['Field and laboratory testing', 'Soil, rock, concrete and material testing.'],
  ['Structural design and analysis', 'Safe, economical and code-compliant structural solutions.'],
  ['Land survey and demarcation', 'Topographical surveys, contour mapping and boundary marking.'],
  ['Road, bridge and DPR preparation', 'Detailed project reports, surveys and engineering design.'],
  ['Load testing and material evaluation', 'Plate load and pile load tests, NDT, and testing of concrete, steel, bitumen, aggregate and AAC blocks.'],
];

function Defs({ items }: { items: Def[] }) {
  return (
    <div className="defs" data-stagger>
      {items.map(([b, s]) => (
        <div key={b}><b>{b}</b><span>{s}</span></div>
      ))}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <Banner
        crumb="Services"
        title="Electrical, mechanical, civil and telecom works."
        lead="Project management, design, supply, installation, testing, commissioning and maintenance from one contractor."
        image="solar-roof-a.jpg"
        position="50% 40%"
      />
      <nav className="subnav" aria-label="Services">
        <div className="wrap">
          <a href="#electrical">Electrical and power</a>
          <a href="#substations">Power substations</a>
          <a href="#telecom">Telecom and fibre</a>
          <a href="#mechanical">Mechanical</a>
          <a href="#civil">Civil and geotechnical</a>
        </div>
      </nav>

      <div className="wrap">
        <section className="svc" id="electrical">
          <div className="svc-img cham" data-anim="wipe"><Pic name="solar-roof-b.jpg" alt="Solar PV modules installed on a rooftop" sizes="(max-width: 980px) 100vw, 40vw" /></div>
          <div>
            <div data-anim="up"><h2>Electrical and power installations</h2><span className="rule" /></div>
            <p data-anim="up" data-delay="100">Electrical contracting and maintenance for public-sector, government, private, commercial, telecom, transmission, domestic and industrial customers.</p>
            <ul className="checks" data-stagger>
              {ELECTRICAL.map((e) => <li key={e}>{e}</li>)}
            </ul>
          </div>
        </section>

        <section className="svc flip" id="substations">
          <div className="svc-img cham" data-anim="wipe"><Pic name="sub-structure-a.jpg" alt="Steel gantry structure and equipment foundations at a substation site" sizes="(max-width: 980px) 100vw, 40vw" /></div>
          <div>
            <div data-anim="up"><h2>Power substations: 11, 33 and 66 kV</h2><span className="rule" /></div>
            <p data-anim="up" data-delay="100">
              We have built substations for Haryana irrigation and in Maharashtra. The work covers precise civil foundations, equipment
              installation and structural erection, for a robust and safe power supply.
            </p>
            <ul className="milestones" data-stagger>
              <li><b>2023–24</b><span>11 kV substation, Charkhi Dadri, Haryana</span></li>
              <li><b>2026</b><span>33 kV substation, Aurangabad, Maharashtra</span></li>
              <li><b>2026</b><span>66 kV substation, Aurangabad, Maharashtra</span></li>
            </ul>
            <p className="mini" data-anim="up"><strong>Related scope:</strong> consumer and HT/LT transformer substations, HT/LT control panels, switching stations, earthing and lightning protection.</p>
          </div>
        </section>

        <section className="svc" id="telecom">
          <div className="svc-img cham" data-anim="wipe"><Pic name="th-pole.jpg" alt="Technicians on ladders working on an aerial optical fibre cable in Thailand" sizes="(max-width: 980px) 100vw, 40vw" /></div>
          <div>
            <div data-anim="up"><h2>Telecom and fibre networks</h2><span className="rule" /></div>
            <p data-anim="up" data-delay="100">Field teams install and commission optical fibre networks and telecom tower sites, in India and in Thailand.</p>
            <Defs items={TELECOM} />
          </div>
        </section>

        <section className="svc flip" id="mechanical">
          <div className="svc-img cham" data-anim="wipe"><Pic name="mech-axial-pump.jpg" alt="Large blue pump unit in a workshop" style={{ aspectRatio: 'auto', height: 'auto' }} sizes="(max-width: 980px) 100vw, 40vw" /></div>
          <div>
            <div data-anim="up"><h2>Mechanical engineering</h2><span className="rule" /></div>
            <p data-anim="up" data-delay="100">Design and procurement through installation, testing, commissioning and maintenance for government, industrial, commercial and infrastructure projects.</p>
            <Defs items={MECHANICAL} />
          </div>
        </section>

        <section className="svc" id="civil">
          <div className="svc-img cham" data-anim="wipe"><Pic name="geo-nashik-rig.jpg" alt="Engineer beside a borehole drilling rig on a geotechnical investigation site" sizes="(max-width: 980px) 100vw, 40vw" /></div>
          <div>
            <div data-anim="up"><h2>Civil and geotechnical engineering</h2><span className="rule" /></div>
            <p data-anim="up" data-delay="100">Civil engineering, geotechnical investigation, surveying, testing and structural consultancy for buildings, roads, bridges, industrial projects and infrastructure.</p>
            <Defs items={CIVIL} />
            <p className="mini" data-anim="up">
              <strong>Also built:</strong> commercial and institutional buildings, roads, bridges, power lines and public sewer systems. See our{' '}
              <Link href="/projects?cat=geo#gallery" style={{ color: 'var(--c700)', fontWeight: 600 }}>geotechnical track record</Link>.
            </p>
          </div>
        </section>
      </div>

      <CtaBand />
    </>
  );
}
