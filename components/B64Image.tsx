'use client';

import { useEffect, useState } from 'react';

// Images ship as .webp.b64 text (the GitHub connector cannot push binary
// files) and are decoded in-browser to Blob URLs.
const cache = new Map<string, Promise<string>>();

function loadB64(url: string): Promise<string> {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => r.text())
      .then((t) => {
        const bin = atob(t.trim());
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return URL.createObjectURL(new Blob([bytes], { type: 'image/webp' }));
      });
    cache.set(url, p);
  }
  return p;
}

export default function B64Image({ src, alt }: { src: string; alt: string }) {
  const [url, setUrl] = useState<string | undefined>(undefined);
  useEffect(() => {
    let live = true;
    loadB64(src)
      .then((u) => {
        if (live) setUrl(u);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [src]);
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt={alt} loading="lazy" />;
}
