'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/treatments', label: 'Treatments' },
  { href: '/doctors', label: 'Doctors' },
  { href: '/book', label: 'Book' },
];

export default function NavLinks() {
  const pathname = usePathname();
  return (
    <div className="nav-links">
      {LINKS.map((l) => (
        <Link key={l.href} href={l.href} className={pathname === l.href ? 'current' : undefined}>
          {l.label}
        </Link>
      ))}
    </div>
  );
}
