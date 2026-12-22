import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { DepokRouteMap } from './components/DepokRouteMap';
import { PopularDestinationsCard } from './components/PopularDestinationsCard';

const PALETTE = {
  bg: '#F8FAFC',
  navy: '#0F294A',
  yellow: '#FACC15',
  sky: '#38BDF8',
  white: '#FFFFFF',
};

const BackgroundBatik: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}>
    <Img
      src={staticFile('bg_batik.jpg')}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transform: 'scale(1.06)',
      }}
    />
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(248, 250, 252, 0.88)',
      }}
    />
  </AbsoluteFill>
);

// Scene 1: Peta Rute + Patokan Nyata (15 detik / 450 frame)
const ScenePetaRute: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const badgePop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bg,
        padding: '32px 44px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'stretch',
        gap: 28,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <BackgroundBatik />

      {/* Area Peta Utama (Kiri) */}
      <div style={{ flex: 1, height: '100%', zIndex: 10 }}>
        <DepokRouteMap
          startFrame={10}
          drawDurationFrames={380}
          badgeTitle="KORIDOR 2 • 55 TITIK HENTI RESMI"
        />
      </div>

      {/* Panel Samping Kanan: Judul + Gita */}
      <div
        style={{
          width: 340,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <div
          style={{
            transform: `translateY(${(1 - badgePop) * 20}px)`,
            opacity: badgePop,
            backgroundColor: PALETTE.navy,
            color: PALETTE.white,
            borderRadius: 22,
            border: `4px solid ${PALETTE.yellow}`,
            padding: '18px 20px',
            textAlign: 'center',
            width: '100%',
            boxShadow: '0 8px 0 rgba(15,41,74,0.2)',
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 900, color: PALETTE.yellow, letterSpacing: 0.6 }}>
            DISHUB KOTA DEPOK
          </div>
          <div style={{ fontSize: 26, fontWeight: 900, lineHeight: 1.2, marginTop: 6 }}>
            Rute &amp; Titik Pemberhentian
          </div>
          <div style={{ fontSize: 15, color: '#CBD5E1', marginTop: 6, fontWeight: 600 }}>
            Terminal Depok ⇄ Halte Gardens
          </div>
        </div>

        <Img
          src={staticFile('gita.png')}
          style={{
            width: '100%',
            height: 'auto',
            objectFit: 'contain',
            filter: 'drop-shadow(0 12px 20px rgba(15,41,74,0.22))',
            marginBottom: -32,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// Scene 2: Kartu Tujuan Populer (7 detik / 210 frame)
const SceneTujuanPopuler: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: PALETTE.bg,
      padding: '36px 48px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <BackgroundBatik />
    <div style={{ width: '100%', height: '100%', zIndex: 10 }}>
      <PopularDestinationsCard startFrame={0} />
    </div>
  </AbsoluteFill>
);

export const TransDepokRuteKoridor2: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg }}>
      <Sequence from={0} durationInFrames={450}>
        <Audio src={staticFile('vo/vo_koridor2_rute.mp3')} />
        <ScenePetaRute />
      </Sequence>

      <Sequence from={450} durationInFrames={210}>
        <SceneTujuanPopuler />
      </Sequence>
    </AbsoluteFill>
  );
};
