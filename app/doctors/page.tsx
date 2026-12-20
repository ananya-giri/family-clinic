
export const metadata = { title: 'Doctors · Aarogya Family Clinic' };

export default function Page() {
  return (
    <>
<header className="page-head"><p className="eyebrow" data-anim>Meet your doctors</p>
<h1 data-anim>Sample profiles. Replace with your own team.</h1></header>
<main className="wrap"><section id="doctors">
    <div className="docs">
      <div className="glass doc rv"><div className="av">MN</div><b>Dr. Meera Nair</b><span>General physician, 15 years</span></div>
      <div className="glass doc rv"><div className="av">AK</div><b>Dr. Arjun Khanna</b><span>Dentist, 10 years</span></div>
      <div className="glass doc rv"><div className="av">SR</div><b>Dr. Sana Rahman</b><span>Dermatologist, 8 years</span></div>
    </div>
  </section>

  <div className="glass next-cta rv"><h2>Book your appointment</h2><a className="pill" href="/book">Book an appointment <span className="arr">↗</span></a></div></main>
    </>
  );
}
