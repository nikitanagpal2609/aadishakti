import type { Metadata } from 'next';
import Banner from '@/components/Banner';
import ContactForm from '@/components/ContactForm';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Aadi Shakti Enterprises: offices in Rohtak, Lucknow and Pathum Thani. Send an enquiry about your project.',
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact', title: 'Contact | Aadi Shakti Enterprises' },
};

export default function ContactPage() {
  return (
    <>
      <Banner
        crumb="Contact"
        title="Tell us about your Project."
        lead="Send an enquiry and our team will get back to you by email or phone."
        image="sub-switchgear.jpg"
        position="50% 45%"
      />
      <section className="sec contact">
        <div className="wrap">
          <div className="c-grid">
            <div className="c-info" data-anim="left">
              <div className="office" style={{ borderTop: 0, paddingTop: 0 }}><h3>Head office, Rohtak</h3><p># 973/25, Chinyot Colony, Rohtak, Haryana – 124001</p></div>
              <div className="office"><h3>Branch office, Lucknow</h3><p>603, 6th Floor, Summit Building, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh – 226010</p></div>
              <div className="office"><h3>Thailand office</h3><p>Aadi Shakti Global Co. Ltd, Pathum Thani Province</p></div>
              <div className="office"><h3>Email</h3><p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></div>
              <div className="people">
                <div>
                  <b>Sandeep Kumar</b><span>Proprietor</span>
                  <a href={`tel:${SITE.phones[0].tel}`}>{SITE.phones[0].display}</a>
                  <a href="mailto:aadishaktienterprises21@gmail.com">aadishaktienterprises21@gmail.com</a>
                </div>
                <div>
                  <b>Arvil Singh</b><span>Project Head</span>
                  <a href={`tel:${SITE.phones[1].tel}`}>{SITE.phones[1].display}</a>
                  <a href="mailto:arvil.singh@aadishaktigroup.in">arvil.singh@aadishaktigroup.in</a>
                </div>
              </div>
            </div>
            <div className="form-card" data-anim="right">
              <h3>Send an Enquiry</h3>
              <p>Fields marked with <i style={{ fontStyle: 'normal', color: 'var(--c600)' }}>*</i> are required.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
