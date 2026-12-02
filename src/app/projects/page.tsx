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
        lead="Power, Telecom, Geotechnical and Road Projects, with Photographs taken on site."
        image="sub-site-wide.jpg"
        position="50% 72%"
      />

      <section className="sec">
        <div className="wrap">
          <div className="feat" data-stagger>
            <FilterLink cat="sub" className="card c1">
              <Pic name="sub-site-wide.jpg" alt="Substation yard under construction at Rahatgaon" sizes="(max-width: 980px) 100vw, 58vw" />
              <div className="card-body">
                <span className="chip">Power Substations</span>
                <h3>11 KV and 33/11 KV Substations</h3>
                <p className="loc">Haryana and Maharashtra</p>
                <p>Civil Foundations, Equipment Installation and Structural Erection.</p>
                <ul>
                  <li>11 KV, Charkhi Dadri, Haryana (2023–24)</li>
                  <li>33/11 KV, Rahatgaon, Aurangabad, Maharashtra (2026)</li>
                  <li>33/11 KV, Sillod, Aurangabad, Maharashtra (2026)</li>
                </ul>
              </div>
            </FilterLink>
            <FilterLink cat="ev" className="card c2">
              <Pic name="ev-basti.jpg" alt="Groundwork for an EV charging station in Basti, Uttar Pradesh" sizes="(max-width: 980px) 100vw, 42vw" />
              <div className="card-body">
                <span className="chip">EV Charging</span>
                <h3>EV Charging Stations for Adani Group</h3>
                <p className="loc">Uttar Pradesh, ongoing</p>
                <p>Named top performing vendor by Adani TotalEnergies E-Mobility for Q2 FY26.</p>
              </div>
            </FilterLink>
            <FilterLink cat="tel" className="card c3">
              <Pic name="th-team.jpg" alt="Three Aadi Shakti engineers in grey uniforms and safety vests in Thailand" sizes="(max-width: 980px) 100vw, 42vw" />
              <div className="card-body">
                <span className="chip">Telecom and Fibre</span>
                <h3>OFC project in Thailand</h3>
                <p className="loc">Thailand</p>
                <p>Fibre Splicing, Joint Closures and OFC Network Installation.</p>
              </div>
            </FilterLink>
            <FilterLink cat="geo" className="card c4">
              <Pic name="geo-nashik-rig-v2.jpg" alt="Borehole drilling rig at a geotechnical site" sizes="(max-width: 980px) 100vw, 50vw" />
              <div className="card-body">
                <span className="chip">Geotechnical</span>
                <h3>Geotechnical Investigation</h3>
                <p className="loc">Maharashtra, Himachal Pradesh, Uttarakhand and more</p>
                <p>Soil Investigations for MES at Leh, Amritsar and Auli, and more than 200 Road Surveys.</p>
              </div>
            </FilterLink>
            <FilterLink cat="civ" className="card c5">
              <Pic name="road-agwanpur.jpg" alt="Excavator on a bitumen road construction site in Agwanpur" sizes="(max-width: 980px) 100vw, 50vw" />
              <div className="card-body">
                <span className="chip">Roads</span>
                <h3>Bitumen Road Construction, PWD</h3>
                <p className="loc">Agwanpur and Mawana, Uttar Pradesh</p>
                <p>Road works executed for the Public Works Department.</p>
              </div>
            </FilterLink>
            <FilterLink cat="civ" className="card c6">
              <Pic name="civil-jjm-meghalaya-1.png" alt="Blue and white painted water supply structure at a JJM site in Meghalaya" sizes="(max-width: 980px) 100vw, 33vw" />
              <div className="card-body">
                <span className="chip">Jal Jeevan Mission</span>
                <h3>JJM project, Meghalaya</h3>
                <p className="loc">Meghalaya</p>
                <p>Works for the Jal Jeevan Mission, including Solar Installations.</p>
              </div>
            </FilterLink>
            <FilterLink cat="civ" className="card c7">
              <Pic name="mivan-shuttering-3.png" alt="Row of multi-storey concrete building blocks built with Mivan shuttering" sizes="(max-width: 980px) 100vw, 50vw" />
              <div className="card-body">
                <span className="chip">Building Construction</span>
                <h3>Mivan Shuttering</h3>
                <p className="loc">Multi-storey building blocks</p>
                <p>Mivan Shuttering works for cast-in-place concrete building blocks.</p>
              </div>
            </FilterLink>
          </div>
          <p className="also" data-anim="up">Also on our project list: electrical work on the Ganga Expressway, Adani EV charging stations across India, power distribution pole erection, DTR pole and pole shifting works in Tamil Nadu (Madurai and Kallakurichi), a substation structure in Tamil Nadu, solar work for the JJM project in Meghalaya, civil works in Ayodhya and Aurangabad, PWD road works in Uttar Pradesh (Kampil, Hardoi, Meerut, Bareilly, Moradabad and Baghpat), and 5 kW rooftop solar installations.</p>
        </div>
      </section>

      <section className="sec mist">
        <div className="wrap">
          <SectionHead
            title="Geotechnical Track Record"
            lead="Rope-Way and Site Investigations carried out for Temples, Shrines and Defence Sites, plus more than 200 Road Survey Projects across different States."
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
