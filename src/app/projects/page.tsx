import type { Metadata } from 'next';
import Pic from '@/components/Pic';
import Banner from '@/components/Banner';
import SectionHead from '@/components/SectionHead';
import Gallery from '@/components/Gallery';
import FilterLink from '@/components/FilterLink';
import CtaBand from '@/components/CtaBand';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Substations, EV charging stations, OFC networks, geotechnical investigations and road projects delivered by Aadi Shakti Enterprises, with site photographs.',
  alternates: { canonical: '/projects' },
  openGraph: { url: '/projects', title: 'Projects | Aadi Shakti Enterprises' },
};

const GEO_TRACK = [
  'Maa Kamakhya Temple, Guwahati, Assam',
  'Mata Naina Devi Temple, Himachal Pradesh',
  'Bijli Mahadev Temple, Himachal Pradesh',
  'Brahmgiri to Anjaneri, Trimbakeshwar, Nashik, Maharashtra',
  'Dhosi Hill, Narnaul, Haryana',
  'Shankaracharya Temple, Srinagar, Jammu and Kashmir',
  'Shri Shivkhori Shrine Board, Ransoo, Jammu and Kashmir',
  'Shri Mata Vaishno Devi, Katra, Jammu and Kashmir',
  'Soil investigation for MES at Leh',
  'Soil investigation for MES at Amritsar',
  'Soil investigation for MES at Auli, Uttarakhand',
];

export default function ProjectsPage() {
  return (
    <>
      <Banner
        crumb="Projects"
        title="Projects delivered and in progress."
        lead="Power, telecom, geotechnical and road projects, with photographs taken on site."
        image="sub-site-wide.jpg"
        position="50% 72%"
      />

      <section className="sec">
        <div className="wrap">
          <div className="feat" data-stagger>
            <FilterLink cat="sub" className="card c1">
              <Pic name="sub-site-wide.jpg" alt="Substation yard under construction at Rahatgaon" sizes="(max-width: 980px) 100vw, 58vw" />
              <div className="card-body">
                <span className="chip">Power substations</span>
                <h3>11, 33 and 66 kV substations</h3>
                <p className="loc">Haryana and Maharashtra</p>
                <p>Civil foundations, equipment installation and structural erection.</p>
                <ul>
                  <li>11 kV, Charkhi Dadri, Haryana (2023–24)</li>
                  <li>33 kV, Aurangabad, Maharashtra (2026)</li>
                  <li>66 kV, Aurangabad, Maharashtra (2026)</li>
                </ul>
              </div>
            </FilterLink>
            <FilterLink cat="sol" className="card c2">
              <Pic name="ev-basti.jpg" alt="Groundwork for an EV charging station in Basti, Uttar Pradesh" sizes="(max-width: 980px) 100vw, 42vw" />
              <div className="card-body">
                <span className="chip">EV charging</span>
                <h3>EV charging stations for Adani Group</h3>
                <p className="loc">Uttar Pradesh, ongoing</p>
                <p>Named top performing vendor by Adani TotalEnergies E-Mobility for Q2 FY26.</p>
              </div>
            </FilterLink>
            <FilterLink cat="tel" className="card c3">
              <Pic name="th-team.jpg" alt="Three Aadi Shakti engineers in grey uniforms and safety vests in Thailand" sizes="(max-width: 980px) 100vw, 42vw" />
              <div className="card-body">
                <span className="chip">Telecom and fibre</span>
                <h3>OFC project in Thailand</h3>
                <p className="loc">Thailand</p>
                <p>Fibre splicing, joint closures and OFC network installation.</p>
              </div>
            </FilterLink>
            <FilterLink cat="geo" className="card c4">
              <Pic name="geo-nashik-rig.jpg" alt="Borehole drilling rig at a geotechnical site" sizes="(max-width: 980px) 100vw, 50vw" />
              <div className="card-body">
                <span className="chip">Geotechnical</span>
                <h3>Geotechnical investigation</h3>
                <p className="loc">Maharashtra, Himachal Pradesh, Uttarakhand and more</p>
                <p>Soil investigations for MES at Leh, Amritsar and Auli, and more than 200 road surveys.</p>
              </div>
            </FilterLink>
            <FilterLink cat="civ" className="card c5">
              <Pic name="road-agwanpur.jpg" alt="Excavator on a bitumen road construction site in Agwanpur" sizes="(max-width: 980px) 100vw, 50vw" />
              <div className="card-body">
                <span className="chip">Roads</span>
                <h3>Bitumen road construction, PWD</h3>
                <p className="loc">Agwanpur and Mawana, Uttar Pradesh</p>
                <p>Road works executed for the Public Works Department.</p>
              </div>
            </FilterLink>
          </div>
          <p className="also" data-anim="up">Also on our project list: electrical work on the Ganga Expressway, and 5 kW rooftop solar installations.</p>
        </div>
      </section>

      <section className="sec mist">
        <div className="wrap">
          <SectionHead
            title="Geotechnical track record"
            lead="Rope-way and site investigations carried out for temples, shrines and defence sites, plus more than 200 road survey projects across different states."
          />
          <ul className="geo-list" data-stagger>
            {GEO_TRACK.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="sec" id="gallery-sec">
        <div className="wrap">
          <div id="gallery">
            <Gallery />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
