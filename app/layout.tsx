import type { Metadata } from 'next';
import Link from 'next/link';
import Dynamics from '@/components/Dynamics';
import LoopVideo from '@/components/LoopVideo';
import NavLinks from '@/components/NavLinks';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aarogya Family Clinic: book an appointment',
  description:
    'Aarogya Family Clinic — caring doctors, close to home. General checkup, dental care, skin and hair, child health, diabetes and BP, lab tests. Open Monday to Saturday, 10 am to 8 pm.',
};

function SunMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="#2C3A22"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="5.5" fill="#A9D18E" stroke="none" />
      <path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M25.2 6.8l-2.8 2.8M9.6 22.4l-2.8 2.8" />
    </svg>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Brygada+1918:opsz,wght@12..96,400;12..96,500;12..96,600&family=Poppins:wght@400;500;600&family=Urbanist:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LoopVideo src="/videos/fern-bg.mp4.b64" poster="/images/fern-bg.webp.b64" className="bgvid" />
        <div className="bgoverlay" />
        <nav id="nav">
          <Link className="logo" href="/" aria-label="Aarogya Clinic home">
            <SunMark /> Aarogya Clinic
          </Link>
          <NavLinks />
          <a className="pill" href="tel:+919999999999">
            Call us <span className="arr">↗</span>
          </a>
        </nav>
        {children}
        <footer>
          <span className="flogo">
            <SunMark />
            Aarogya Family Clinic
          </span>
          <div>Aarogya Family Clinic. Sample website with placeholder details.</div>
        </footer>
        <div className="bar-fixed">
          <a className="b2" href="tel:+919999999999">
            Call
          </a>
          <Link className="b1" href="/book">
            Book appointment
          </Link>
        </div>
        <Dynamics />
      </body>
    </html>
  );
}
