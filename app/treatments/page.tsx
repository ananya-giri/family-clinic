
export const metadata = { title: 'Treatments · Aarogya Family Clinic' };

export default function Page() {
  return (
    <>
<header className="page-head"><p className="eyebrow" data-anim>Treatments</p>
<h1 data-anim>Everything your family needs, under one roof.</h1></header>
<main className="wrap"><section id="treatments">
    <div className="tr">
      <div className="glass rv"><span className="ic">🩺</span><b>General checkup</b><span>Fever, infections, routine health review</span></div>
      <div className="glass rv"><span className="ic">🦷</span><b>Dental care</b><span>Cleaning, fillings, root canal</span></div>
      <div className="glass rv"><span className="ic">🧴</span><b>Skin and hair</b><span>Acne, allergies, hair fall</span></div>
      <div className="glass rv"><span className="ic">👶</span><b>Child health</b><span>Vaccines and growth checks</span></div>
      <div className="glass rv"><span className="ic">🩸</span><b>Diabetes and BP</b><span>Regular monitoring and diet advice</span></div>
      <div className="glass rv"><span className="ic">🧪</span><b>Lab tests</b><span>Blood tests with quick reports</span></div>
    </div>
  </section>

  <div className="glass next-cta rv"><h2>Meet your doctors</h2><a className="pill" href="/doctors">Meet the doctors <span className="arr">↗</span></a></div></main>
    </>
  );
}
