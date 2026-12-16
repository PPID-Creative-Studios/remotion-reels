import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const PALETTE = {
  navy: '#0F294A',
  blue: '#1D4ED8',
  sky: '#0284C7',
  yellow: '#FACC15',
  white: '#FFFFFF',
  slate: '#334155',
  bg: '#F8FAFC',
  border: '#CBD5E1',
};

export const TITIK_BERANGKAT: string[] = [
  'Terminal Depok',
  'Kembang Lio',
  'SD Anyelir',
  'Komplek SDN Depok Jaya',
  'Jalan Dukuh',
  'Taman Secawan 1',
  'Sekolah Setia Negara',
  'Rs Bakti Yudha',
  'Cakrabuana 1',
  'Simpang Kodim 1',
  'Halte DTC',
  'Samudera Jaya',
  'Tol Sawangan 1',
  'Simpang Parung Bingung 1',
  'Pemuda 1 (Villa Casablanca)',
  'Terminal Sawangan',
  'Yapan',
  'Rivaria Puskesmas Sawangan 1',
  'SDN Sawangan 1',
  'RSUD KISA Sawangan',
  'Simpang Pengasinan 1',
  'Alun Alun 1',
  'BSSN 1',
  'Simpang MCD Bojongsari 1',
  'Hypermart',
  'Kecamatan Bojongsari 1',
  'Kampus UIN Bojongsari 1',
  'Halte Gardens',
];

export const TITIK_PULANG: string[] = [
  'Kampus UIN Bojongsari 2',
  'Kecamatan Bojongsari 2',
  'Halte SDN Bojongsari',
  'Shila at Sawangan',
  'Simpang MCD Bojongsari 2',
  'BSSN 2',
  'Alun Alun 2',
  'Simpang Pengasinan 2',
  'RSUD KISA / Kecamatan Sawangan',
  'SDN Sawangan 2',
  'Rivaria Puskesmas Sawangan 2',
  'Enggram 1',
  'Enggram 2',
  'Pemuda',
  'Pemuda 2 (Villa Casablanca)',
  'Simpang Parung Bingung 2',
  'Tol Sawangan 2',
  'Samudera Jaya 2',
  'DTC',
  'Simpang Kodim 2',
  'Cakrabuana 2',
  'Simpang Tanah Baru',
  'Taman Secawan 2',
  'Apotik',
  'Balai Kota',
  'ITC',
  'Terminal Depok',
];

const StopColumnCard: React.FC<{
  title: string;
  headerBg: string;
  stops: string[];
  scrollProgress: number;
  maxScroll: number;
  enterSpring: number;
}> = ({ title, headerBg, stops, scrollProgress, maxScroll, enterSpring }) => {
  const translateY = -scrollProgress * maxScroll;

  return (
    <div
      style={{
        flex: 1,
        height: 820,
        backgroundColor: PALETTE.white,
        border: `4px solid ${PALETTE.navy}`,
        borderRadius: 28,
        boxShadow: '0 12px 0 #0F294A',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        opacity: enterSpring,
        transform: `translateY(${(1 - enterSpring) * 30}px)`,
      }}
    >
      {/* Header Kolom */}
      <div
        style={{
          backgroundColor: headerBg,
          padding: '18px 22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `4px solid ${PALETTE.navy}`,
          flexShrink: 0,
          zIndex: 2,
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 900, color: PALETTE.white, letterSpacing: 0.4 }}>
          {title}
        </div>
        <div
          style={{
            backgroundColor: PALETTE.yellow,
            color: PALETTE.navy,
            fontSize: 18,
            fontWeight: 900,
            padding: '5px 14px',
            borderRadius: 999,
          }}
        >
          {stops.length} TITIK
        </div>
      </div>

      {/* Area Daftar Halte Berjalan */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          overflow: 'hidden',
          padding: '14px 18px',
          backgroundColor: PALETTE.bg,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            transform: `translateY(${translateY}px)`,
          }}
        >
          {stops.map((stop, idx) => {
            const isTerminal = idx === 0 || idx === stops.length - 1;
            return (
              <div
                key={`${idx}-${stop}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  backgroundColor: isTerminal ? '#FEF9C3' : PALETTE.white,
                  border: `2px solid ${isTerminal ? PALETTE.navy : PALETTE.border}`,
                  borderRadius: 14,
                  padding: '10px 14px',
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 999,
                    backgroundColor: isTerminal ? PALETTE.navy : PALETTE.blue,
                    color: isTerminal ? PALETTE.yellow : PALETTE.white,
                    fontSize: 16,
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {idx + 1}
                </div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: isTerminal ? 900 : 700,
                    color: PALETTE.navy,
                    lineHeight: 1.2,
                  }}
                >
                  {stop}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const TransDepokKoridor2Rute: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 16, stiffness: 110 } });
  const leftCardSpring = spring({ frame: frame - 8, fps, config: { damping: 16, stiffness: 110 } });
  const rightCardSpring = spring({ frame: frame - 16, fps, config: { damping: 16, stiffness: 110 } });
  const gitaSpring = spring({ frame: frame - 10, fps, config: { damping: 15, stiffness: 95 } });

  // Scroll tuntas sebelum 40 frame terakhir agar penonton sempat membaca titik terakhir
  const scrollProgress = interpolate(
    frame,
    [45, Math.max(120, durationInFrames - 45)],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Tinggi tiap item ~62px -> 28 item = ~1736px (area terlihat ~715px -> maxScroll ~1030)
  const maxScrollBerangkat = 1030;
  const maxScrollPulang = 970;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bg,
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Audio VO Koridor 2 */}
      <Sequence from={0}>
        <Audio src={staticFile('vo/vo_koridor2_rute.mp3')} />
      </Sequence>

      {/* Dekorasi Latar Belakang Halus */}
      <div
        style={{
          position: 'absolute',
          right: -120,
          bottom: -120,
          width: 680,
          height: 680,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(29,78,216,0.12) 0%, rgba(248,250,252,0) 70%)',
        }}
      />

      {/* Konten Kiri (Judul + 2 Kolom Daftar Titik) */}
      <div
        style={{
          position: 'absolute',
          top: 38,
          left: 48,
          width: 1240,
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          zIndex: 2,
        }}
      >
        {/* Header Utama */}
        <div
          style={{
            opacity: headerSpring,
            transform: `translateY(${(1 - headerSpring) * -20}px)`,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              backgroundColor: PALETTE.navy,
              color: PALETTE.white,
              fontSize: 18,
              fontWeight: 800,
              padding: '8px 18px',
              borderRadius: 999,
              marginBottom: 10,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: PALETTE.yellow,
              }}
            />
            RUTE &amp; TITIK PEMBERHENTIAN RESMI KORIDOR 2
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              fontSize: 44,
              fontWeight: 900,
              color: PALETTE.navy,
              lineHeight: 1.15,
            }}
          >
            <span>Terminal Depok</span>
            <span
              style={{
                backgroundColor: PALETTE.yellow,
                color: PALETTE.navy,
                padding: '2px 14px',
                borderRadius: 12,
                fontSize: 34,
              }}
            >
              â‡„
            </span>
            <span>Halte Gardens</span>
          </div>

          <div style={{ fontSize: 22, fontWeight: 600, color: PALETTE.slate, marginTop: 4 }}>
            Naik &amp; turun resmi hanya di titik pemberhentian berikut (Total 55 Titik Henti):
          </div>
        </div>

        {/* Dua Kolom: Arah Berangkat (28 Titik) & Arah Pulang (27 Titik) */}
        <div style={{ display: 'flex', gap: 24, width: '100%' }}>
          <StopColumnCard
            title="ARAH BERANGKAT"
            headerBg={PALETTE.navy}
            stops={TITIK_BERANGKAT}
            scrollProgress={scrollProgress}
            maxScroll={maxScrollBerangkat}
            enterSpring={leftCardSpring}
          />
          <StopColumnCard
            title="ARAH PULANG"
            headerBg={PALETTE.blue}
            stops={TITIK_PULANG}
            scrollProgress={scrollProgress}
            maxScroll={maxScrollPulang}
            enterSpring={rightCardSpring}
          />
        </div>
      </div>

      {/* Maskot Gita di Kanan */}
      <div
        style={{
          position: 'absolute',
          right: 20,
          bottom: 0,
          width: 600,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          opacity: gitaSpring,
          transform: `translateX(${(1 - gitaSpring) * 60}px)`,
          zIndex: 3,
        }}
      >
        <Img
          src={staticFile('gita.png')}
          style={{
            width: '100%',
            height: 'auto',
            objectFit: 'contain',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
