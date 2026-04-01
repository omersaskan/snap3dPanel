"use client";

import { useEffect, useState } from 'react';
import ThreeViewer from './ThreeViewer';

interface ModelViewerProps {
  src?: string;
  poster?: string;
  alt?: string;
  quality?: 'high' | 'fast';
}

const ModelViewer = ({ src, poster, alt, quality = 'high' }: ModelViewerProps) => {
  const [useR3F, setUseR3F] = useState(quality === 'high');

  useEffect(() => {
    if (!useR3F) {
      import('@google/model-viewer');
    }
  }, [useR3F]);

  if (!src) return <div style={{ background: '#111', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>No model</div>;

  return (
    <div className="glass-card" style={{ padding: '0', overflow: 'hidden', height: '300px', position: 'relative' }}>
      {useR3F ? (
        <ThreeViewer src={src} />
      ) : (
        /* @ts-expect-error - model-viewer is a web component */
        <model-viewer
          src={src}
          poster={poster}
          alt={alt || "3D Model Preview"}
          auto-rotate
          camera-controls
          touch-action="pan-y"
          style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
        >
          <div slot="poster" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <p style={{ fontSize: '0.8rem' }}>Loading 3D Preview...</p>
          </div>
        {/* @ts-expect-error - model-viewer is a web component */}
        </model-viewer>
      )}
      
      <button 
        onClick={() => setUseR3F(!useR3F)}
        style={{ 
          position: 'absolute', 
          top: '0.5rem', 
          left: '0.5rem', 
          zIndex: 10,
          background: 'rgba(0,0,0,0.5)',
          border: '1px solid rgba(255,255,255,0.1)',
          color: 'white',
          fontSize: '0.6rem',
          padding: '2px 6px',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        {useR3F ? 'High Quality' : 'Fast Mode'}
      </button>
    </div>
  );
};

export default ModelViewer;
