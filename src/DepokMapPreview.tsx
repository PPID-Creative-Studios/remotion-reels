import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { DepokRouteMap } from './components/DepokRouteMap';

export const DepokMapPreview: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ position: 'absolute', top: 36, left: 48, width: 1230 }}>
        <div style={{ fontSize: 38, fontWeight: 900, color: '#0F294A', marginBottom: 14 }}>
          PETA RUTE RESMI TRANS DEPOK KORIDOR 2
        </div>
        <div style={{ width: '100%', height: 910 }}>
          <DepokRouteMap darkMode={false} startFrame={10} drawDurationFrames={240} />
        </div>
      </div>

      <div style={{ position: 'absolute', right: 20, bottom: 0, width: 600 }}>
        <Img src={staticFile('gita.png')} style={{ width: '100%' }} />
      </div>
    </AbsoluteFill>
  );
};

