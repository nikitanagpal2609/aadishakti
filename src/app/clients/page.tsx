import type { Metadata } from 'next';
import Banner from '@/components/Banner';
import LetterViewer from '@/components/LetterViewer';
import CtaBand from '@/components/CtaBand';

export const metadata: Metadata = {
  title: 'Clients',
  description:
    'Government departments, utilities and companies we have worked for, including Adani TotalEnergies E-Mobility, Indian Railways and state PWDs.',
  alternates: { canonical: '/clients' },
  openGraph: { url: '/clients', title: 'Clients | Aadi Shakti Enterprises' },
};

const GROUPS: { title: string; items: string[] }[] = [
  {
    title: 'Government and public sector',
    items: [
      'Irrigation & Water Resources Department, Haryana', 'Public Health Department, Haryana', 'Public Health Department, Assam',
      'PWD (B&R), Haryana', 'PWD (B&R), Himachal Pradesh', 'PWD (B&R), Uttarakhand', 'Haryana Police Housing Corporation',
      'Haryana Power Generation Corporation', 'Military Engineer Services, Hundal (Leh)', 'Registered vendor: Indian Railways, PWD and UPPCL',
    ],
  },
  {
    title: 'Corporate and EPC',
    items: ['Adani Group', 'Adani TotalEnergies E-Mobility', 'Bajel', 'Jakson Limited', 'Bharat Petroleum Corporation', 'ACME Solar', 'Shri Jyoti Renewable Energy', 'Omaxe Construction'],
  },
  {
    title: 'Consultants, contractors and industry',
    items: ['Bernard Consultants India', 'Usha Breco', 'RITES', 'Jain Irrigation Systems', 'Mago Thermal', 'Relish Structural Engineers', 'VMAKS Construction', 'Emm Dee Bio Gas', 'Mann Builders', 'Sahil Engg. Works'],
  },
];

export default function ClientsPage() {
  return (
    <>
      <Banner
        crumb="Clients"
        title="Trusted by government departments, utilities and industry."
        lead="The organisations we have built, installed and investigated for."
        image="hero.jpg"
        position="50% 30%"
      />
      <section className="sec mist">
        <div className="wrap clients">
          <div className="recog" data-anim="left">
            <LetterViewer />
            <h3>Top performing vendor, Q2 FY26</h3>
            <p>Adani TotalEnergies E-Mobility Ltd wrote to commend our performance and dedication to project timelines, quality and HSE across all of its project sites.</p>
            <small>Letter dated 14 October 2025. Select the letter to enlarge.</small>
          </div>
          <div>
            {GROUPS.map((g) => (
              <div className="clist" data-anim="up" key={g.title}>
                <h3>{g.title}</h3>
                <ul data-stagger>
                  {g.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
