'use client';

import { useMemo, useRef, useState } from 'react';

// Booking flow ported 1:1 from the static site: same services, slots,
// Sunday-closed rule, taken-slot pattern, validation and WhatsApp message.
const CLINIC_WA = '919999999999';
const SERVICES = [
  'General checkup',
  'Dental care',
  'Skin and hair',
  'Child health',
  'Diabetes and BP',
  'Lab tests',
];
const MORNING = ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM'];
const EVENING = ['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function mins(t: string): number {
  const m = t.match(/(\d+):(\d+) (AM|PM)/)!;
  const h = (+m[1] % 12) + (m[3] === 'PM' ? 12 : 0);
  return h * 60 + +m[2];
}
function taken(d: Date, t: string): boolean {
  const n = d.getDate() * 7 + d.getMonth() * 3 + mins(t);
  return n % 5 === 0;
}
function label(d: Date): string {
  return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export default function BookingForm() {
  const [svc, setSvc] = useState<string | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState<null | { ref: string; wa: string }>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const today = useMemo(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return t;
  }, []);
  const dates = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        return d;
      }),
    [today],
  );

  const phoneDigits = phone.replace(/\D/g, '');
  const okPick = Boolean(svc && date && time);

  function slotGroup(title: string, list: string[]) {
    if (!date) return null;
    const now = new Date();
    const isToday = date.getTime() === today.getTime();
    const cur = now.getHours() * 60 + now.getMinutes();
    return (
      <>
        <div className="slotlabel">{title}</div>
        <div className="chips">
          {list.map((t) => {
            const off = taken(date, t) || (isToday && mins(t) <= cur + 30);
            return (
              <button
                key={t}
                type="button"
                className="chipbtn"
                aria-pressed={time === t}
                disabled={off}
                onClick={() => setTime(t)}
              >
                {t}
              </button>
            );
          })}
        </div>
      </>
    );
  }

  function confirm() {
    setTried(true);
    if (!name.trim() || phoneDigits.length < 10 || !okPick || !date) return;
    const ref = 'AC' + Math.floor(1000 + Math.random() * 9000);
    const msg =
      `Hello, I would like to book an appointment.\nName: ${name.trim()}\nPhone: ${phoneDigits}` +
      `\nTreatment: ${svc}\nDate: ${label(date)}\nTime: ${time}\nRef: ${ref}`;
    setDone({ ref, wa: `https://wa.me/${CLINIC_WA}?text=${encodeURIComponent(msg)}` });
    requestAnimationFrame(() => {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      doneRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    });
  }

  return (
    <div className="glass book rv">
      {!done && (
        <div id="bf">
          <div className="step">
            <h3>
              <em>01</em>1. Treatment
            </h3>
            <div className="chips" id="svc">
              {SERVICES.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="chipbtn"
                  aria-pressed={svc === s}
                  onClick={() => setSvc(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="step">
            <h3>
              <em>02</em>2. Date
            </h3>
            <div className="chips" id="dates">
              {dates.map((d, i) => (
                <button
                  key={d.toISOString()}
                  type="button"
                  className="chipbtn date"
                  aria-pressed={date?.getTime() === d.getTime()}
                  disabled={d.getDay() === 0}
                  title={d.getDay() === 0 ? 'Closed on Sunday' : undefined}
                  onClick={() => {
                    setDate(d);
                    setTime(null);
                  }}
                >
                  <small>{i === 0 ? 'Today' : DAYS[d.getDay()]}</small>
                  <b>{d.getDate()}</b>
                  <small>{MONTHS[d.getMonth()]}</small>
                </button>
              ))}
            </div>
          </div>
          <div className="step">
            <h3>
              <em>03</em>3. Time
            </h3>
            <div id="times">
              {date ? (
                <>
                  {slotGroup('Morning', MORNING)}
                  {slotGroup('Evening', EVENING)}
                </>
              ) : (
                <p className="small" style={{ margin: 0 }}>
                  Pick a date to see open times.
                </p>
              )}
            </div>
          </div>
          <div className="step" style={{ marginBottom: '6px' }}>
            <h3>
              <em>04</em>4. Your details
            </h3>
            <div className={`field${tried && !name.trim() ? ' bad' : ''}`} id="fn">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                autoComplete="name"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <p className="err">Enter your name.</p>
            </div>
            <div className={`field${tried && phoneDigits.length < 10 ? ' bad' : ''}`} id="fp">
              <label htmlFor="phone">Mobile number</label>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="Your mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <p className="err">Enter a number with at least 10 digits.</p>
            </div>
            <p className="err" id="pick" style={{ display: tried && !okPick ? 'block' : 'none' }}>
              Choose a treatment, a date and a time first.
            </p>
          </div>
          <button type="button" className="pill submit" id="go" onClick={confirm}>
            Confirm appointment <span className="arr">↗</span>
          </button>
        </div>
      )}
      <div className={`done${done ? ' show' : ''}`} id="done" role="status" ref={doneRef}>
        <h3>Your slot is reserved</h3>
        {done && date && (
          <dl id="sum">
            <dt>Name</dt>
            <dd>{name.trim()}</dd>
            <dt>Treatment</dt>
            <dd>{svc}</dd>
            <dt>Date</dt>
            <dd>{label(date)}</dd>
            <dt>Time</dt>
            <dd>{time}</dd>
            <dt>Reference</dt>
            <dd>{done.ref}</dd>
          </dl>
        )}
        <a className="wa" id="wa" href={done?.wa ?? '#'} target="_blank" rel="noreferrer">
          Send details on WhatsApp
        </a>
        <p className="small">
          Tap the green button to send your request to the clinic. The clinic will confirm by
          message.
        </p>
      </div>
    </div>
  );
}
