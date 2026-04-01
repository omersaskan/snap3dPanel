"use client";

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF, PresentationControls, ContactShadows } from '@react-three/drei';

interface ModelProps {
  url: string;
}

function Model({ url }: ModelProps) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

interface ThreeViewerProps {
  src?: string;
  autoRotate?: boolean;
}

const ThreeViewer = ({ src, autoRotate = true }: ThreeViewerProps) => {
  if (!src) return null;

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', background: '#000' }}>
      <Canvas shadows camera={{ position: [0, 0, 4], fov: 45 }}>
        <Suspense fallback={null}>
          <Stage intensity={0.5} environment="city" shadows={{ type: 'contact', opacity: 0.2 }}>
            <Model url={src} />
          </Stage>
          <PresentationControls
            speed={1.5}
            global
            zoom={0.5}
            polar={[-0.1, Math.PI / 4]}
          >
            <ContactShadows position={[0, -1.4, 0]} opacity={0.75} scale={10} blur={2.5} far={4} />
          </PresentationControls>
          <OrbitControls makeDefault autoRotate={autoRotate} enablePan={true} />
        </Suspense>
      </Canvas>
      <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', pointerEvents: 'none' }}>
        <p style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)' }}>Powered by R3F</p>
      </div>
    </div>
  );
};

export default ThreeViewer;
