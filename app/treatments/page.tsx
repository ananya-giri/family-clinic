import B64Image from '@/components/B64Image';

export const metadata = { title: 'Treatments · Aarogya Family Clinic' };

const TREATMENTS = [
  {
    img: '/images/treat-general.webp.b64',
    alt: 'Doctor examining a patient with a stethoscope',
    title: 'General checkup',
    text: 'Fever, infections, routine health review',
  },
  {
    img: '/images/treat-dental.webp.b64',
    alt: 'Dentist examining a smiling patient',
    title: 'Dental care',
    text: 'Cleaning, fillings, root canal',
  },
  {
    img: '/images/treat-skin.webp.b64',
    alt: 'Dermatologist examining skin and hair',
    title: 'Skin and hair',
    text: 'Acne, allergies, hair fall',
  },
  {
    img: '/images/treat-child.webp.b64',
    alt: 'Pediatrician checking a child’s growth',
    title: 'Child health',
    text: 'Vaccines and growth checks',
  },
  {
    img: '/images/treat-diabetes.webp.b64',
    alt: 'Blood pressure and diabetes monitoring',
    title: 'Diabetes and BP',
    text: 'Regular monitoring and diet advice',
  },
  {
    img: '/images/treat-lab.webp.b64',
    alt: 'Lab technician with blood sample tubes',
    title: 'Lab tests',
    text: 'Blood tests with quick reports',
  },
];

export default function Page() {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow" data-anim>
          Treatments
        </p>
        <h1 data-anim>Everything your family needs, under one roof.</h1>
      </header>
      <main className="wrap">
        <section id="treatments">
          <div className="tr">
            {TREATMENTS.map((t) => (
              <div className="glass rv tr-card" key={t.title}>
                <div className="tr-img">
                  <B64Image src={t.img} alt={t.alt} />
                </div>
                <div className="tr-body">
                  <b>{t.title}</b>
                  <span>{t.text}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="glass next-cta rv">
          <h2>Meet your doctors</h2>
          <a className="pill" href="/doctors">
            Meet the doctors <span className="arr">↗</span>
          </a>
        </div>
      </main>
    </>
  );
}
