import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

// Komponen Ilustrasi Jalan Aspal & Marka Kuning Zig-Zag
const MarkaZigZagVisual: React.FC<{ highlightLarangan?: boolean }> = ({
  highlightLarangan = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const muncul = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  const scale = interpolate(muncul, [0, 1], [0.85, 1]);
  const opacity = interpolate(muncul, [0, 1], [0, 1]);

  // Efek garis kuning tergambar berurutan
  const dashOffset = interpolate(frame, [0, 45], [900, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 210,
        left: 70,
        right: 70,
        height: 310,
        backgroundColor: '#2B303A',
        borderRadius: 28,
        border: '4px solid #495057',
        boxShadow: '0 16px 36px rgba(0,0,0,0.45)',
        overflow: 'hidden',
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      {/* Trotoar Pinggir Jalan */}
      <div
        style={{
          height: 44,
          backgroundColor: '#ADB5BD',
          borderBottom: '6px solid #6C757D',
        }}
      />

      {/* SVG Marka Garis Kuning Zig-Zag */}
      <svg
        width="100%"
        height="210"
        viewBox="0 0 940 210"
        style={{ display: 'block' }}
      >
        {/* Garis Tepian Putih Putus-putus */}
        <line
          x1="30"
          y1="185"
          x2="910"
          y2="185"
          stroke="#FFFFFF"
          strokeWidth="8"
          strokeDasharray="36 28"
          opacity={0.7}
        />

        {/* Garis Kuning Zig-Zag (Zona Larangan Parkir) */}
        <polyline
          points="50,35 160,155 270,35 380,155 490,35 600,155 710,35 820,155 890,75"
          fill="none"
          stroke="#FFB703"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="900"
          strokeDashoffset={dashOffset}
        />
      </svg>

      {/* Badge Peringatan Saat Adegan 2 */}
      {highlightLarangan && (
        <div
          style={{
            position: 'absolute',
            bottom: 18,
            right: 24,
            backgroundColor: '#E63946',
            color: '#FFFFFF',
            padding: '8px 22px',
            borderRadius: 14,
            fontWeight: 800,
            fontSize: 24,
            letterSpacing: 0.5,
            boxShadow: '0 6px 14px rgba(0,0,0,0.35)',
          }}
        >
          DILARANG PARKIR & BERHENTI
        </div>
      )}
    </div>
  );
};

// Komponen Template Adegan Dialog Gita & Hubi
const AdeganDialog: React.FC<{
  audioFile: string;
  subtitle: string;
  pembicara: 'hubi' | 'gita';
  animasiMasukKarakter?: boolean;
  highlightLarangan?: boolean;
  tampilkanBadgeCTA?: boolean;
}> = ({
  audioFile,
  subtitle,
  pembicara,
  animasiMasukKarakter = false,
  highlightLarangan = false,
  tampilkanBadgeCTA = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animasi masuk karakter (hanya di Adegan 1)
  const gitaSpring = animasiMasukKarakter
    ? spring({ frame, fps, config: { damping: 14, stiffness: 110, mass: 0.9 } })
    : 1;

  const hubiSpring = animasiMasukKarakter
    ? spring({
        frame: frame - 8,
        fps,
        config: { damping: 14, stiffness: 110, mass: 0.9 },
      })
    : 1;

  // Gerakan idle napas + efek bicara aktif
  const napasGita = Math.sin(frame / 16) * 5;
  const napasHubi = Math.cos(frame / 18) * 5;

  const yGita = interpolate(gitaSpring, [0, 1], [350, 0]) + napasGita;
  const yHubi = interpolate(hubiSpring, [0, 1], [350, 0]) + napasHubi;

  const scaleGita = pembicara === 'gita' ? 1.04 : 0.96;
  const scaleHubi = pembicara === 'hubi' ? 1.04 : 0.96;

  // Animasi masuk kotak subtitle tiap pergantian adegan
  const subMasuk = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const subScale = interpolate(subMasuk, [0, 1], [0.92, 1]);
  const subOpacity = interpolate(subMasuk, [0, 1], [0, 1]);

  return (
    <AbsoluteFill>
      <Audio src={staticFile(audioFile)} />

      {/* Visual Jalan & Marka Kuning Zig-Zag */}
      <MarkaZigZagVisual highlightLarangan={highlightLarangan} />

      {/* Badge Ajakan DM di Adegan 3 */}
      {tampilkanBadgeCTA && (
        <div
          style={{
            position: 'absolute',
            top: 545,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <div
            style={{
              backgroundColor: '#2A9D8F',
              color: '#FFFFFF',
              padding: '12px 30px',
              borderRadius: 20,
              fontWeight: 800,
              fontSize: 28,
              boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
            }}
          >
            📲 DM Instagram @dishubdepok
          </div>
        </div>
      )}

      {/* Karakter Gita (Kiri) */}
      <Img
        src={staticFile('gita.png')}
        style={{
          position: 'absolute',
          bottom: 340,
          left: 40,
          width: 470,
          height: 'auto',
          transform: `translateY(${yGita}px) scale(${scaleGita})`,
          opacity: pembicara === 'gita' ? 1 : 0.85,
          filter: 'drop-shadow(0 16px 24px rgba(0,0,0,0.45))',
        }}
      />

      {/* Karakter Hubi (Kanan) */}
      <Img
        src={staticFile('hubi.png')}
        style={{
          position: 'absolute',
          bottom: 340,
          right: 40,
          width: 470,
          height: 'auto',
          transform: `translateY(${yHubi}px) scale(${scaleHubi})`,
          opacity: pembicara === 'hubi' ? 1 : 0.85,
          filter: 'drop-shadow(0 16px 24px rgba(0,0,0,0.45))',
        }}
      />

      {/* Kotak Subtitle Per Kalimat */}
      <div
        style={{
          position: 'absolute',
          bottom: 130,
          left: 60,
          right: 60,
          backgroundColor: 'rgba(11, 25, 44, 0.94)',
          border: `3px solid ${pembicara === 'gita' ? '#4CC9F0' : '#FFB703'}`,
          borderRadius: 28,
          padding: '26px 34px',
          transform: `scale(${subScale})`,
          opacity: subOpacity,
          boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
        }}
      >
        <div
          style={{
            color: pembicara === 'gita' ? '#4CC9F0' : '#FFB703',
            fontSize: 24,
            fontWeight: 800,
            marginBottom: 8,
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}
        >
          {pembicara === 'gita' ? 'Gita • PPID Dishub' : 'Hubi • PPID Dishub'}
        </div>
        <p
          style={{
            color: '#FFFFFF',
            fontSize: 38,
            fontWeight: 700,
            lineHeight: 1.35,
            margin: 0,
          }}
        >
          {subtitle}
        </p>
      </div>
    </AbsoluteFill>
  );
};

export const MyComposition: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #0B192C 0%, #1E3E62 65%, #0F233C 100%)',
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Header Badge Resmi PPID Dishub Depok (Tetap tampil di semua adegan) */}
      <div
        style={{
          position: 'absolute',
          top: 85,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          zIndex: 20,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFB703',
            color: '#0B192C',
            padding: '12px 32px',
            borderRadius: 50,
            fontWeight: 800,
            fontSize: 28,
            letterSpacing: 1,
            boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
          }}
        >
          PPID DISHUB KOTA DEPOK
        </div>
      </div>

      {/* Rangkaian Berurutan Adegan 1 -> Adegan 2 -> Adegan 3 */}
      <Series>
        {/* ADEGAN 1: 6 detik (180 frame) */}
        <Series.Sequence durationInFrames={180}>
          <AdeganDialog
            audioFile="adegan1.mp3"
            pembicara="hubi"
            animasiMasukKarakter={true}
            subtitle="Halo warga Depok. Pernah lihat garis kuning zig-zag di pinggir jalan tapi masih ada aja yang parkir di atasnya?"
          />
        </Series.Sequence>

        {/* ADEGAN 2: 9 detik (270 frame) */}
        <Series.Sequence durationInFrames={270}>
          <AdeganDialog
            audioFile="adegan2.mp3"
            pembicara="gita"
            highlightLarangan={true}
            subtitle="Eits, jangan ditiru ya. Marka zig-zag itu zona larangan parkir supaya pandangan pengendara luas dan jalan nggak macet."
          />
        </Series.Sequence>

        {/* ADEGAN 3: 9 detik (270 frame) */}
        <Series.Sequence durationInFrames={270}>
          <AdeganDialog
            audioFile="adegan3.mp3"
            pembicara="hubi"
            highlightLarangan={true}
            tampilkanBadgeCTA={true}
            subtitle="Setuju banget, Git. Yuk bareng-bareng jaga ketertiban jalan Kota Depok. Keluhan PJU atau rambu? Langsung DM Dishub Depok ya."
          />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};