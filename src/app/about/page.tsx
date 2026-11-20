import type { Metadata } from 'next';
import Pic from '@/components/Pic';
import Banner from '@/components/Banner';
import SectionHead from '@/components/SectionHead';
import Carousel from '@/components/Carousel';
import CtaBand from '@/components/CtaBand';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Aadi Shakti Enterprises: an engineering, infrastructure and EPC company founded in 2018, with offices in Rohtak, Lucknow and Pathum Thani.',
  alternates: { canonical: '/about' },
  openGraph: { url: '/about', title: 'About | Aadi Shakti Enterprises' },
};

const TEAM = [
  ['rahat-team.jpg', 'Site team at the Rahatgaon substation, Maharashtra'],
  ['th-team.jpg', 'Project team, OFC project in Thailand'],
  ['geo-kashwari.jpg', 'Borehole site team at Kashwari, Himachal Pradesh'],
  ['tower-crew.jpg', 'Site crew at a tower location'],
  ['ofc-04.jpg', 'Splicing a fibre joint closure'],
  ['geo-nashik-rig.jpg', 'Borehole drilling at Nashik, Maharashtra'],
  ['ofc-01.jpg', 'Fibre splicing at height'],
  ['rahat-control-room.jpg', 'Control room building, Rahatgaon'],
] as const;

const STEPS = [
  ['Our approach', 'A successful project starts with a strong relationship with our clients. We make smart moves, together.'],
  ['Design', 'We base our work on solid knowledge and creative imagination to deliver practical, innovative and sustainable designs.'],
  ['Construction', 'We plan precisely, execute efficiently and build to the highest standards while staying within budget and timeline.'],
  ['Costs', 'We manage costs with transparency and accuracy to deliver maximum value without compromising quality.'],
] as const;

export default function AboutPage() {
  return (
    <>
      <Banner
        crumb="About"
        title="Built on expertise and human connections."
        lead="An engineering, infrastructure and EPC company that began in 2018 and now works across India and Thailand."
        image="sub-structure-a.jpg"
        position="50% 30%"
      />

      <section className="sec">
        <div className="wrap cols2">
          <div>
            <SectionHead title="Who we are" />
            <div data-anim="up" data-delay="100">
              <p>
                Aadi Shakti Enterprises (ASE) began in 2018 as a general works contractor. Today we are an engineering, infrastructure and EPC
                company working in power distribution, electrical substations, transmission lines, renewable energy, EV-charging
                infrastructure, civil construction and telecom and OFC projects.
              </p>
              <p>
                Knowledge, efficient management and transparency guide how we work. More than 100 employees and partners make up a professional
                and scalable workforce. We act as main contractor for small and medium-sized industrial, commercial, public and government
                projects, coordinating specialist trades and adding design inputs and engineering solutions where they help the client.
              </p>
            </div>
            <div className="values" data-stagger>
              <div><h3>Quality</h3><p>Committed to delivering excellence in every project.</p></div>
              <div><h3>Commitment</h3><p>Dedicated to our promises and client satisfaction.</p></div>
              <div><h3>Innovation</h3><p>Embracing new ideas and technology for better solutions.</p></div>
            </div>
            <dl className="facts" data-anim="up">
              <dt>Firm</dt><dd>Aadi Shakti Enterprises</dd>
              <dt>Proprietor</dt><dd>Mr. Sandeep Kumar</dd>
              <dt>Registered office</dt><dd>Chinyot Colony, Rohtak, Haryana</dd>
              <dt>Branch office</dt><dd>Gomti Nagar, Lucknow, Uttar Pradesh</dd>
              <dt>International</dt><dd>Aadi Shakti Global Co. Ltd, Pathum Thani, Thailand</dd>
            </dl>
          </div>
          <div>
            <div className="cham" data-anim="wipe">
              <Pic name="sub-structure-a.jpg" alt="Steel structure erected on foundations at a substation site" style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover' }} sizes="(max-width: 980px) 100vw, 45vw" />
            </div>
            <div className="vision" data-anim="up" data-delay="200">
              <h3>You dream it, we will deliver it.</h3>
              <p>
                We will not rest until we have built and delivered first-rate work and workplaces and better infrastructure, while growing our
                organisation in a balanced way. Innovation, professionalism, social responsibility and service are the standards we hold ourselves to.
              </p>
            </div>
          </div>
        </div>
        <div className="wrap">
          <div className="why" data-stagger style={{ marginTop: 'clamp(40px,5vw,64px)' }} aria-label="Why clients choose us">
            <div>Experienced team</div><div>Quality assurance</div><div>Timely delivery</div><div>Customer satisfaction</div><div>Safety and compliance</div>
          </div>
        </div>
      </section>

      <section className="sec mist">
        <div className="wrap">
          <SectionHead title="Our journey so far" lead="Milestones from our company profile." />
          <div className="timeline">
            <span className="tl-fill" />
            <article className="tl-item" data-anim="left"><b>2018</b><p>Aadi Shakti Enterprises begins as a general works contractor.</p></article>
            <article className="tl-item" data-anim="right"><b>2023–24</b><p>11 kV substation completed at Charkhi Dadri, Haryana.</p></article>
            <article className="tl-item" data-anim="left"><b>October 2025</b><p>Adani TotalEnergies E-Mobility names us its top performing vendor for Q2 FY26.</p></article>
            <article className="tl-item" data-anim="right"><b>2026</b><p>33 kV and 66 kV substations at Aurangabad, Maharashtra, and OFC network works in Thailand.</p></article>
          </div>
        </div>
      </section>

      <section className="sec dark" id="approach">
        <div className="wrap">
          <SectionHead
            title="Information that flows keeps projects on track."
            lead="We use thoroughly tested management methods and up-to-date IT tools, so everyone on the project team can focus on the result instead of the method."
          />
          <ol className="steps" data-stagger style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {STEPS.map(([t, d], i) => (
              <li className="step" key={t}><span className="n">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
          <p className="slogan" data-anim="up"><span>Plan smart.</span><span>Build better.</span><span>Deliver value.</span></p>
          <p className="note" data-anim="up">
            We follow progress in energy efficiency and sustainability, combining new technologies with proven techniques so we can help clients choose the best options to include in the plan.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead title="Our teams in the field" lead="The people who build, install and investigate on our sites." />
          <Carousel label="Photos of our teams" variant="multi" bar>
            {TEAM.map(([img, cap]) => (
              <div className="slide" key={img}>
                <figure>
                  <Pic name={img} alt={cap} sizes="(max-width: 640px) 84vw, (max-width: 980px) 50vw, 33vw" />
                  <figcaption>{cap}</figcaption>
                </figure>
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
