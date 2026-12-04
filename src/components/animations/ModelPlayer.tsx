'use client';

import { useEffect, useRef, useState } from 'react';
import { AmbientLight, DirectionalLight, Mesh, MeshStandardMaterial, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';

type Rotation = { pitch: number; yaw: number };

export function ModelPlayer({ src }: { src: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const rotation = useRef<Rotation>({ pitch: .12, yaw: -.35 });
  const redraw = useRef<() => void>(() => undefined);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const drag = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas: element, antialias: true, alpha: true });
    } catch {
      setStatus('error');
      return;
    }

    const abort = new AbortController();
    const scene = new Scene();
    const camera = new PerspectiveCamera(38, 1, .1, 20);
    camera.position.set(0, 0, 3.0);
    const light = new DirectionalLight('#ffe6d4', 2.2);
    light.position.set(1.4, 2, 3);
    const rim = new DirectionalLight('#91d6ff', 1.45);
    rim.position.set(-3, -.1, -.6);
    scene.add(light, rim, new AmbientLight('#fff2eb', .75));
    const material = new MeshStandardMaterial({ color: '#b64e50', roughness: .75 });
    let mesh: Mesh | undefined;

    const draw = () => {
      if (!mesh) return;
      const { pitch, yaw } = rotation.current;
      mesh.rotation.set(pitch, yaw, 0);
      renderer.render(scene, camera);
    };
    redraw.current = draw;
    const onResize = () => {
      const { clientWidth, clientHeight } = element;
      if (!clientWidth || !clientHeight) return;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(clientWidth, clientHeight, false);
      draw();
    };

    const resize = new ResizeObserver(onResize);
    resize.observe(element);
    onResize();

    fetch(src, { signal: abort.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Model request failed');
        return response.arrayBuffer();
      })
      .then((binary) => {
        if (abort.signal.aborted) return;
        const geometry = new STLLoader().parse(binary);
        geometry.center();
        geometry.computeBoundingSphere();
        const radius = geometry.boundingSphere?.radius ?? 1;
        geometry.scale(.91 / radius, .91 / radius, .91 / radius);
        mesh = new Mesh(geometry, material);
        scene.add(mesh);
        setStatus('ready');
        draw();
      })
      .catch(() => { if (!abort.signal.aborted) setStatus('error'); });

    return () => {
      abort.abort();
      resize.disconnect();
      redraw.current = () => undefined;
      mesh?.geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [src]);

  function rotate(yaw: number, pitch: number) {
    const current = rotation.current;
    current.yaw += yaw;
    current.pitch = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, current.pitch + pitch));
    redraw.current();
  }

  return <>
    <div className="animation-model-stage">
      <canvas ref={canvas} aria-label="Rotatable model of the external surface of a human heart"
        role="img"
        onPointerDown={(event) => {
          if (status !== 'ready' || event.button !== 0) return;
          drag.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          rotate((event.clientX - drag.current.x) * .012, (event.clientY - drag.current.y) * .012);
          drag.current = { x: event.clientX, y: event.clientY };
        }}
        onLostPointerCapture={() => { drag.current = null; }} />
      {status !== 'ready' && <p role="status">{status === 'loading' ? 'Loading heart model…' : 'The 3D model could not load. The lesson summary is available below.'}</p>}
    </div>
    <div className="animation-model-controls animation-steps">
      <button type="button" disabled={status !== 'ready'} onClick={() => rotate(-.35, 0)}>Rotate left</button>
      <button type="button" disabled={status !== 'ready'} onClick={() => rotate(.35, 0)}>Rotate right</button>
      <button type="button" disabled={status !== 'ready'} onClick={() => rotate(0, -.26)}>Tilt up</button>
      <button type="button" disabled={status !== 'ready'} onClick={() => rotate(0, .26)}>Tilt down</button>
      <button type="button" disabled={status !== 'ready'} onClick={() => { rotation.current = { pitch: .12, yaw: -.35 }; redraw.current(); }}>Reset view</button>
    </div>
  </>;
}
