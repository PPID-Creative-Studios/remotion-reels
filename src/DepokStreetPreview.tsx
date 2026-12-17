import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DepokStreetStage } from './components/DepokStreetStage';

export const DepokStreetPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const titleY = interpolate(titleSpring, [0, 1], [-40, 0]);
  const highlightWidth = interpolate(frame, [10, 35], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#F4F1EA', fontFamily: 'sans-serif' }}>
      {/* Header Editorial Ala Vox */}
      <div
        style={{
          position: 'absolute',
          top: 75,
          left: 90,
          zIndex: 10,
          opacity: titleSpring,
          transform: `translateY(${titleY}px)`,
          maxWidth: 1150,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            backgroundColor: '#1E293B',
            color: '#F8FAFC',
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 1.5,
            padding: '8px 18px',
            borderRadius: 6,
            marginBottom: 18,
          }}
        >
          PPID DISHUB KOTA DEPOK
        </div>

        <h1
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: '#0F172A',
            lineHeight: 1.15,
            margin: 0,
          }}
        >
          Wajah Baru{' '}
          <span style={{ position: 'relative', display: 'inline-block', padding: '0 10px' }}>
            <span
              style={{
                position: 'absolute',
                left: 0,
                bottom: 6,
                height: '42%',
                width: `${highlightWidth}%`,
                backgroundColor: '#FACC15',
                zIndex: -1,
              }}
            />
            Transportasi & Lalin
          </span>{' '}
          Kota Depok
        </h1>
      </div>

      {/* Panggung Jalan Raya 5 Layer + Gita & Hubi */}
      <DepokStreetStage
        showGita={true}
        showHubi={true}
        gitaPose="gita_jelaskan.png"
        hubiPose="hubi_tunjuk.png"
      />
    </AbsoluteFill>
  );
};
