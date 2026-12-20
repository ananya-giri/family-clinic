'use client';

import { useEffect, useRef } from 'react';

// Looping clips ship as .mp4.b64 text (the GitHub connector cannot push
// binary files) and are decoded in-browser to Blob URLs. Posters ship the
// same way as .webp.b64 and show instantly while the clip loads.
const cache = new Map<string, Promise<string>>();

function loadB64(url: string, type: string): Promise<string> {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => r.text())
      .then((t) => {
        const bin = atob(t.trim());
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return URL.createObjectURL(new Blob([bytes], { type }));
      });
    cache.set(url, p);
  }
  return p;
}

export default function LoopVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster?: string;
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let live = true;
    if (poster) {
      loadB64(poster, 'image/webp')
        .then((u) => {
          if (live) v.poster = u;
        })
        .catch(() => {});
    }
    loadB64(src, 'video/mp4')
      .then((u) => {
        if (!live) return;
        v.src = u;
        v.play().catch(() => {});
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [src, poster]);

  return (
    <video
      ref={ref}
      className={className}
      autoPlay
      muted
      loop
      playsInline
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
