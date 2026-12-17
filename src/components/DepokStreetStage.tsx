import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

interface DepokStreetStageProps {
  showGita?: boolean;
  showHubi?: boolean;
  gitaPose?: string;
  hubiPose?: string;
}

export const DepokStreetStage: React.FC<DepokStreetStageProps> = ({
  showGita = true,
  showHubi = true,
  gitaPose = 'gita_jelaskan.png',
  hubiPose = 'hubi_tunjuk.png',
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Parallax ringan untuk gedung & pohon
  const gedungX = interpolate(frame, [0, durationInFrames], [0, -40]);
  const pohonX = interpolate(frame, [0, durationInFrames], [0, -70]);

  // Bus TransDepok melaju mulus dari kiri ke kanan di atas aspal
  const busX = interpolate(frame, [0, durationInFrames], [-520, 2050]);

  // Animasi spring masuk karakter Gita & Hubi
  const charSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const charY = interpolate(charSpring, [0, 1], [180, 0]);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {/* Layer 1: Deretan Gedung Depok */}
      <Img
        src={staticFile('props/prop_gedung.png')}
        style={{
          position: 'absolute',
          bottom: 205,
          left: -30,
          width: 2020,
          height: 360,
          objectFit: 'cover',
          transform: `translateX(${gedungX}px)`,
          opacity: 0.94,
          zIndex: 1,
        }}
      />

      {/* Layer 2: Aspal Jalan Raya & Trotoar */}
      <Img
        src={staticFile('props/prop_jalan.png')}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: 1920,
          height: 240,
          objectFit: 'cover',
          zIndex: 2,
        }}
      />

      {/* Layer 3: Halte TransDepok & Pohon Peneduh (Duduk Pas di Garis Trotoar) */}
      <Img
        src={staticFile('props/prop_pohon.png')}
        style={{
          position: 'absolute',
          bottom: 185,
          left: 90,
          width: 270,
          transform: `translateX(${pohonX}px)`,
          zIndex: 3,
        }}
      />
      <Img
        src={staticFile('props/prop_halte.png')}
        style={{
          position: 'absolute',
          bottom: 165,
          left: 330,
          width: 460,
          zIndex: 3,
          translate: '-527.9px 75.6px',
          scale: 0.818
        }}
      />
      <Img
        src={staticFile('props/prop_pohon.png')}
        style={{
          position: 'absolute',
          bottom: 185,
          right: 110,
          width: 260,
          transform: `translateX(${pohonX}px)`,
          zIndex: 3,
        }}
      />

      {/* Layer 4: Rambu/PJU di Trotoar & Bus TransDepok Melintas di Aspal */}
      <Img
        src={staticFile('props/prop_rambu.png')}
        style={{
          position: 'absolute',
          bottom: 185,
          left: 840,
          width: 220,
          zIndex: 4,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 15,
          left: 0,
          width: 520,
          transform: `translateX(${busX}px)`,
          zIndex: 4,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '28%',
            top: '56%',
            width: '48%',
            height: '25%',
            backgroundColor: '#F8FAFC',
            borderRadius: 6,
            zIndex: -1,
          }}
        />
        <Img
          src={staticFile('props/prop_bus.png')}
          style={{
            width: '100%',
            display: 'block',
            translate: '0px 30.6px'
          }}
        />
      </div>

      {/* Layer 5: Karakter Gita & Hubi di Latar Depan */}
      {showGita && (
        <Img
          src={staticFile(gitaPose)}
          style={{
            position: 'absolute',
            bottom: 0,
            right: 290,
            width: 320,
            transform: `translateY(${charY}px)`,
            zIndex: 5,
          }}
        />
      )}
      {showHubi && (
        <Img
          src={staticFile(hubiPose)}
          style={{
            position: 'absolute',
            bottom: 0,
            right: 40,
            width: 320,
            transform: `translateY(${charY}px)`,
            zIndex: 5,
          }}
        />
      )}
    </div>
  );
};



