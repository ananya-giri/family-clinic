'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Animation layer ported from the static site: entrance, scroll reveals
// (visible-by-default, threshold 0 so mobile text can never vanish),
// letter-stagger headlines, 3D tilt + glare cards, jiggly booking
// buttons and floating sparkles. Reduced motion is respected.
export default function Dynamics() {
  const pathname = usePathname();

  useEffect(() => {
    const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ease = 'cubic-bezier(.16,1,.3,1)';

    // entrance
    if (!REDUCED) {
      const nav = document.getElementById('nav');
      nav?.animate(
        [
          { opacity: 0, transform: 'translateY(-16px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 700, easing: ease, fill: 'backwards' },
      );
      document.querySelectorAll('[data-anim]').forEach((el, i) => {
        el.animate(
          [
            { opacity: 0, transform: 'translateY(26px)', filter: 'blur(8px)' },
            { opacity: 1, transform: 'none', filter: 'blur(0)' },
          ],
          { duration: 900, delay: 150 + i * 130, easing: ease, fill: 'backwards' },
        );
      });
      document.querySelectorAll('[data-card]').forEach((el, i) => {
        el.animate(
          [
            { opacity: 0, transform: 'translateY(44px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 950, delay: 620 + i * 120, easing: ease, fill: 'backwards' },
        );
      });
      document.querySelectorAll('.bar i').forEach((el, i) => {
        el.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], {
          duration: 800,
          delay: 1050 + i * 70,
          easing: ease,
          fill: 'backwards',
        });
      });
      const line = document.getElementById('chartLine') as unknown as SVGPathElement | null;
      if (line && line.getTotalLength) {
        const len = line.getTotalLength();
        line.style.strokeDasharray = String(len);
        line.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], {
          duration: 1100,
          delay: 1100,
          easing: ease,
          fill: 'backwards',
        });
      }
    }

    // scroll reveals — threshold 0 + failsafe, animation never gates visibility
    const rvEls = document.querySelectorAll<HTMLElement>('.rv');
    let io: IntersectionObserver | null = null;
    if (REDUCED || !('IntersectionObserver' in window)) {
      rvEls.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    } else {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.animate(
                [
                  { opacity: 0, transform: 'translateY(26px)' },
                  { opacity: 1, transform: 'none' },
                ],
                { duration: 750, easing: ease, fill: 'forwards' },
              );
              io?.unobserve(e.target);
            }
          });
        },
        { threshold: 0, rootMargin: '0px 0px -5% 0px' },
      );
      rvEls.forEach((el, i) => {
        el.style.transitionDelay = (i % 3) * 80 + 'ms';
        io?.observe(el);
      });
      setTimeout(() => {
        rvEls.forEach((el) => {
          el.style.opacity = '1';
          el.style.transform = 'none';
        });
      }, 2500);
    }

    // letter-stagger headlines
    document.querySelectorAll('h1,h2').forEach((h) => {
      const walk = (node: Node) => {
        Array.prototype.slice.call(node.childNodes).forEach((n: Node) => {
          if (n.nodeType === 3 && n.textContent?.trim()) {
            const frag = document.createDocumentFragment();
            let d = 0;
            n.textContent.split('').forEach((c) => {
              if (c === ' ') {
                frag.appendChild(document.createTextNode(' '));
                return;
              }
              const s = document.createElement('span');
              s.className = 'ch';
              s.textContent = c;
              s.style.animationDelay = d++ * 0.028 + 's';
              frag.appendChild(s);
            });
            node.replaceChild(frag, n);
          } else if (n.nodeType === 1 && !(n as Element).classList.contains('ch')) {
            walk(n);
          }
        });
      };
      walk(h);
      setTimeout(() => {
        h.querySelectorAll<HTMLElement>('.ch').forEach((s) => {
          s.style.opacity = '1';
          s.style.transform = 'none';
        });
      }, 2600);
    });

    // shine sweep on last word of the main headline
    const h1 = document.querySelector('.hero h1, .page-head h1');
    if (h1) {
      const chs = h1.querySelectorAll('.ch');
      const last: Element[] = [];
      for (let i = chs.length - 1; i >= 0; i--) {
        last.unshift(chs[i]);
        const prev = chs[i - 1];
        if (prev && prev.previousSibling && prev.previousSibling.nodeType === 3) break;
      }
      last.forEach((s) => s.classList.add('shine-word'));
    }

    // 3D tilt + glare, fine pointers only
    const cleanups: Array<() => void> = [];
    if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
      document.querySelectorAll<HTMLElement>('.gcard,.glass').forEach((card) => {
        card.classList.add('tilt');
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          card.style.setProperty('--mx', x * 100 + '%');
          card.style.setProperty('--my', y * 100 + '%');
          card.style.transform =
            `perspective(900px) rotateX(${(0.5 - y) * 6}deg) ` +
            `rotateY(${(x - 0.5) * 6}deg) translateY(-3px)`;
        };
        const leave = () => {
          card.style.transform = '';
        };
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          card.removeEventListener('pointermove', move);
          card.removeEventListener('pointerleave', leave);
        });
      });
    }

    // jiggly attention buttons, alternating timing
    let n = 0;
    document.querySelectorAll('a,button').forEach((b) => {
      const t = (b.textContent || '').trim().toLowerCase();
      if (
        /book|whatsapp|confirm appointment/.test(t) &&
        (b.classList.contains('pill') || b.classList.contains('wa') || b.classList.contains('b1'))
      ) {
        b.classList.add('jiggle');
        (b as HTMLElement).style.animationDelay = n++ * 1.6 + 's';
      }
    });

    // floating sparkles
    const host = document.querySelector('.hero,.page-head');
    const sparks: HTMLElement[] = [];
    if (host) {
      (
        [
          ['8%', '22%', '18px'],
          ['88%', '18%', '14px'],
          ['78%', '46%', '20px'],
          ['14%', '52%', '13px'],
        ] as const
      ).forEach((p, i) => {
        const s = document.createElement('span');
        s.className = 'spark';
        s.textContent = '✦';
        s.style.left = p[0];
        s.style.top = p[1];
        s.style.fontSize = p[2];
        s.style.animationDelay = i * 0.9 + 's';
        host.appendChild(s);
        sparks.push(s);
      });
    }

    return () => {
      io?.disconnect();
      cleanups.forEach((fn) => fn());
      sparks.forEach((s) => s.remove());
    };
  }, [pathname]);

  return null;
}
