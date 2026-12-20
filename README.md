# Aarogya Family Clinic

Next.js (App Router) frontend-only demo — "Mindora forest quiet" redesign:
sage fern-shadow background, Brygada 1918 / Poppins / Urbanist, frosted-glass
cards. Deploys on Vercel with zero configuration (`npm run build`).

## Pages
- `/` — Home: hero, 3 glass fact cards, patient review, treatments marquee
- `/treatments` — 6 treatments
- `/doctors` — 3 sample doctor profiles
- `/book` — booking flow (treatment → date → time → details → WhatsApp)

## Dynamics
- Every image is a short, silent, seamless looping video matched to its
  card's text: fern-shadow background on all pages; Home cards show an
  experienced doctor with a patient ("15+ years of care"), the reception in
  morning light with a 10 o'clock clock ("10 am – 8 pm"), and the three
  specialist doctors together. Clips ship as `public/videos/*.mp4.b64` text
  decoded in-browser to Blob URLs, with poster images in `public/images/`.
- Letter-stagger headlines with shine sweep, 3D tilt + glare cards (fine
  pointers only), shine-sweep CTAs, floating sparkles, periodic jiggly
  Book/WhatsApp buttons. Mobile-first; animation never gates visibility;
  `prefers-reduced-motion` respected.

Sample details (phone, doctors, address) are placeholders — replace with real
clinic details before going live. No backend; bookings open WhatsApp.
