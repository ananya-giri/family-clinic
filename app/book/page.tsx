import BookingForm from '@/components/BookingForm';
export const metadata = { title: 'Book an appointment · Aarogya Family Clinic' };

export default function Page() {
  return (
    <>
<header className="page-head"><p className="eyebrow" data-anim>Book your appointment</p>
<h1 data-anim>Choose a treatment, a day and a time.</h1></header>
<main className="wrap"><section id="book">
    <BookingForm /></section>

  <section id="visit" style={{paddingBottom: '20px'}}>
    <div className="two">
      <div className="glass box rv">
        <h3>Visit us</h3>
        <p><b>12 Park Road, Your City</b></p>
        <p>Monday to Saturday: 10 am to 8 pm</p>
        <p>Sunday: closed</p>
        <p style={{marginTop: '12px'}}><a href="tel:+919999999999">+91 99999 99999</a></p>
      </div>
      <div className="glass box rev rv">
        <h3>What patients say</h3>
        <p>“Short wait, and the doctor really listened. My whole family comes here now.”</p>
        <span>Priya S., patient</span>
      </div>
    </div>
  </section>
</main>
    </>
  );
}
