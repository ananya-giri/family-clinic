# Aarogya Family Clinic

Frontend-only demo website — "Mindora forest quiet" redesign (sage fern-shadow
background, Brygada 1918 / Poppins / Urbanist, frosted-glass cards).

## Pages
- `index.html` — Home: hero, 3 glass fact cards, review
- `treatments.html` — 6 treatments
- `doctors.html` — 3 sample doctor profiles
- `book.html` — booking flow (treatment → day → time → details → WhatsApp)

## Dynamics
- Every image is a short, silent, seamless looping video (fern-shadow
  background on all pages + 3 portrait cards on Home), with the original
  image as instant poster fallback. Clips ship as `videos/*.mp4.b64` text
  files decoded in-browser to Blob URLs.
- Letter-stagger headline reveals with a green shine sweep, 3D tilt + glare
  cards (fine pointers only), treatments marquee, shine-sweep CTAs, floating
  sparkles, and periodic jiggly Book/WhatsApp buttons.
- Mobile-first; animation never gates visibility; `prefers-reduced-motion`
  respected.

Sample details (phone, doctors) are placeholders — replace with real clinic
details before going live. No backend; bookings open WhatsApp.
