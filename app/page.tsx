import LoopVideo from '@/components/LoopVideo';
export const metadata = { title: 'Aarogya Family Clinic: book an appointment' };

export default function Page() {
  return (
    <>
<header className="hero" id="top">
  <div className="hero-copy">
    <p className="eyebrow" data-anim>Aarogya Family Clinic</p>
    <h1>
      <span className="line" data-anim>Caring doctors,</span>
      <span className="line" data-anim>close to home.</span>
    </h1>
    <p className="sub" data-anim>Family health, dental and skin care in one clinic. Pick a time that suits you and book in under a minute.</p>
    <a className="pill" data-anim href="/book" style={{fontSize: '1.02rem', padding: '15px 30px'}}>Book an appointment <span className="arr">↗</span></a>
  </div>

  <div className="hero-cards">
    <article className="gcard" data-card>
      <div className="photo">
        <LoopVideo src="/videos/card-1.mp4.b64" poster="/images/card-1.webp.b64" label="Doctor holding elderly patient hand, years of care" />
        <div className="inner">
          <div className="num">15+</div>
          <div className="lab">years of care</div>
          <div className="bars" aria-hidden="true">
            <div className="bar"><i data-h="64" style={{height: '64%'}}></i><span>M</span></div>
            <div className="bar"><i data-h="74" style={{height: '74%'}}></i><span>T</span></div>
            <div className="bar"><i data-h="57" style={{height: '57%'}}></i><span>W</span></div>
            <div className="bar"><i data-h="78" style={{height: '78%'}}></i><span>T</span></div>
            <div className="bar"><i data-h="68" style={{height: '68%'}}></i><span>F</span></div>
            <div className="bar"><i data-h="56" style={{height: '56%'}}></i><span>S</span></div>
            <div className="bar"><i data-h="18" style={{height: '18%'}}></i><span>S</span></div>
          </div>
          <p className="note">Open Monday to Saturday · Sunday: closed</p>
        </div>
      </div>
    </article>

    <article className="gcard" data-card>
      <div className="photo">
        <LoopVideo src="/videos/card-2.mp4.b64" poster="/images/card-2.webp.b64" label="Clinic reception in morning light with wall clock" />
        <div className="inner">
          <span className="chip">10 am – 8 pm</span>
          <div className="lab" style={{marginTop: '14px'}}>Mon–Sat</div>
          <p className="note">Clinic hours, Monday to Saturday.<br />Sunday: closed</p>
        </div>
      </div>
    </article>

    <article className="gcard" data-card>
      <div className="photo">
        <LoopVideo src="/videos/card-3.mp4.b64" poster="/images/card-3.webp.b64" label="Three specialist doctors together" />
        <div className="inner">
          <div className="num">3</div>
          <div className="lab">specialist doctors</div>
          <svg className="chart" viewBox="0 0 300 78" preserveAspectRatio="none" aria-hidden="true">
            <path id="chartFill" d="M0,52 L50,54 L100,66 L150,56 L200,68 L250,34 L300,44 L300,78 L0,78 Z" fill="rgba(255,255,255,.28)"/>
            <path id="chartLine" d="M0,52 L50,54 L100,66 L150,56 L200,68 L250,34 L300,44" fill="none" stroke="rgba(255,255,255,.95)" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          <p className="note">General, dental and skin care under one roof.</p>
        </div>
      </div>
    </article>
  </div>
</header>

<main className="wrap"><section style={{paddingTop: '56px'}}><div className="two" style={{gridTemplateColumns: '1fr', maxWidth: '760px', margin: '0 auto'}}>
<div className="glass box rev rv"><h3>What patients say</h3>
<p>“Short wait, and the doctor really listened. My whole family comes here now.”</p>
<span>Priya S., patient</span></div></div><div className="glass next-cta rv"><h2>Everything your family needs, under one roof.</h2><a className="pill" href="/treatments">See treatments <span className="arr">↗</span></a></div></section></main>
<div className="marquee" aria-hidden="true"><div className="marquee-track"><span>General checkup</span><b>✦</b><span>Dental care</span><b>✦</b><span>Skin and hair</span><b>✦</b><span>Child health</span><b>✦</b><span>Diabetes and BP</span><b>✦</b><span>Lab tests</span><b>✦</b><span>General checkup</span><b>✦</b><span>Dental care</span><b>✦</b><span>Skin and hair</span><b>✦</b><span>Child health</span><b>✦</b><span>Diabetes and BP</span><b>✦</b><span>Lab tests</span><b>✦</b></div></div>
    </>
  );
}
