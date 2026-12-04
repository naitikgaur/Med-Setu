'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

const ModelPlayer = dynamic(() => import('./ModelPlayer').then(({ ModelPlayer }) => ModelPlayer), {
  ssr: false,
  loading: () => <p role="status" className="animation-model-placeholder">Loading viewer…</p>,
});

export default function LazyModel({ src }: { src: string }) {
  const [loaded, setLoaded] = useState(false);
  return <section className="animation-player" aria-label="3D heart viewer">
    {loaded ? <ModelPlayer src={src} /> : <div className="animation-model-placeholder">
      <button type="button" className="animation-hero-link" onClick={() => setLoaded(true)}>Load 3D heart model</button>
      <p>1.1 MB model · drag or use the rotation buttons</p>
    </div>}
  </section>;
}
