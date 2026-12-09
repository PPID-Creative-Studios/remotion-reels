import React, { useEffect, useMemo, useRef } from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { createTikTokStyleCaptions } from '@remotion/captions';
import {
  AlertTriangle,
  ArrowRight,
  Compass,
  MapPin,
  Navigation,
  Route,
} from 'lucide-react';
import rough from 'roughjs';
import captionsData from '../public/captions.json';
import mapData from '../public/maps/enggram_parung_bingung.json';

interface RoadItem {
  id: number;
  name: string;
  type: string;
  d: string;
}

const INFO_POINTS = [
  'Pelebaran Jalan Enggram – Pemuda',
  'Menuju Simpang Parung Bingung',
  'Uji Coba Sistem Satu Arah',
];

const MAJOR_TYPES = new Set(['trunk', 'primary', 'secondary', 'tertiary']);

export const SsaEnggramPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const roughSvgRef = useRef<SVGSVGElement | null>(null);

  const roads = (mapData.roads || []) as RoadItem[];

  // Animasi masuk & zoom kamera peta pelan
  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const gitaSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const mapZoom = interpolate(frame, [0, 300], [1.0, 1.14], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const highlightOpacity = interpolate(frame, [15, 55], [0.2, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bingkai sketsa spidol (roughjs)
  useEffect(() => {
    const svg = roughSvgRef.current;
    if (!svg) return;
    while (svg.firstChild) {
      svg.removeChild(svg.firstChild);
    }
    const rc = rough.svg(svg);
    const box = rc.rectangle(6, 6, 948, 258, {
      stroke: '#F59E0B',
      strokeWidth: 4,
      roughness: 1.6,
      bowing: 1.5,
      fill: 'rgba(15, 23, 42, 0.88)',
      fillStyle: 'solid',
    });
    svg.appendChild(box);
  }, []);

  // Auto-Caption dinamis (@remotion/captions)
  const { pages } = useMemo(() => {
    const formatted = (
      captionsData as Array<{ text: string; startMs: number; endMs: number }>
    ).map((item, idx) => ({
      text: (idx === 0 ? '' : ' ') + item.text,
      startMs: item.startMs,
      endMs: item.endMs,
      timestampMs: item.startMs,
      confidence: 1,
    }));
    return createTikTokStyleCaptions({
      captions: formatted,
      combineTokensWithinMilliseconds: 1200,
    });
  }, []);

  const currentTimeMs = (frame / fps) * 1000;
  const activePage = pages.find(
    (p) => currentTimeMs >= p.startMs && currentTimeMs < p.startMs + p.durationMs
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#0F172A', fontFamily: 'sans-serif' }}>
      {/* Background Batik Dishub */}
      <Img
        src={staticFile('bg_batik.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.28,
        }}
      />

      {/* Overlay Gradient */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.55) 50%, rgba(15,23,42,0.92) 100%)',
        }}
      />

      {/* HEADER ATAS */}
      <div
        style={{
          position: 'absolute',
          top: 75,
          left: 60,
          right: 60,
          transform: `translateY(${(1 - headerSpring) * -40}px)`,
          opacity: headerSpring,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            backgroundColor: '#F59E0B',
            color: '#0F172A',
            padding: '10px 22px',
            borderRadius: 999,
            fontWeight: 800,
            fontSize: 24,
            alignSelf: 'flex-start',
          }}
        >
          <Route size={28} strokeWidth={2.6} />
          <span>INFO REKAYASA LALU LINTAS</span>
        </div>

        <h1
          style={{
            color: '#FFFFFF',
            fontSize: 54,
            fontWeight: 900,
            lineHeight: 1.15,
            margin: 0,
          }}
        >
          Penataan Koridor Enggram – Pemuda Depok
        </h1>
      </div>

      {/* PANEL PETA JARINGAN JALAN ASLI DEPOK (483 RUAS OSM) */}
      <div
        style={{
          position: 'absolute',
          top: 330,
          left: 60,
          width: 960,
          height: 580,
          backgroundColor: '#E2E8F0',
          borderRadius: 28,
          border: '3px solid rgba(56, 189, 248, 0.45)',
          overflow: 'hidden',
          boxShadow: '0 20px 45px rgba(0,0,0,0.5)',
        }}
      >
        {/* Layer Peta Jalan dengan Kamera Zoom Pelan */}
        <svg
          width="960"
          height="580"
          viewBox="0 0 960 580"
          style={{
            position: 'absolute',
            inset: 0,
            transform: `scale(${mapZoom})`,
            transformOrigin: 'center center',
          }}
        >
          {/* 1. Jalan Lingkungan & Gang (Monokrom Redup) */}
          {roads
            .filter((r) => !MAJOR_TYPES.has(r.type))
            .map((r) => (
              <path
                key={r.id}
                d={r.d}
                fill="none"
                stroke="#1E293B"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}

          {/* 2. Jalan Penghubung / Kolektor (Abu Terang) */}
          {roads
            .filter((r) => r.type === 'tertiary')
            .map((r) => (
              <path
                key={r.id}
                d={r.d}
                fill="none"
                stroke="#475569"
                strokeWidth={5.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}

          {/* 3. Jalan Utama / Arteri (Raya Muchtar, Sawangan, dll) */}
          {roads
            .filter((r) => ['trunk', 'primary', 'secondary'].includes(r.type))
            .map((r) => (
              <g key={r.id}>
                {/* Glow Jalan Utama */}
                <path
                  d={r.d}
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth={14}
                  strokeOpacity={0.35 * highlightOpacity}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Garis Jalan Utama */}
                <path
                  d={r.d}
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth={7.5}
                  strokeOpacity={highlightOpacity}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ))}

          {/* 4. Sorotan Koridor Fokus (Enggram - Pemuda - Parung Bingung) */}
          {roads
            .filter((r) =>
              /enggram|pemuda|muchtar|sawangan/i.test(r.name || '')
            )
            .map((r) => (
              <path
                key={`focus-${r.id}`}
                d={r.d}
                fill="none"
                stroke="#F59E0B"
                strokeWidth={9}
                strokeOpacity={highlightOpacity}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
        </svg>

        {/* Kompas & Info Sumber Peta */}
        <div
          style={{
            position: 'absolute',
            top: 20,
            right: 22,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: 'rgba(15, 23, 42, 0.88)',
            border: '1px solid rgba(148, 163, 184, 0.3)',
            color: '#E2E8F0',
            padding: '8px 16px',
            borderRadius: 12,
            fontSize: 19,
            fontWeight: 700,
          }}
        >
          <Compass size={22} color="#38BDF8" />
          <span>PETA KORIDOR PARUNG BINGUNG</span>
        </div>

        {/* Pin Titik Awal */}
        <div
          style={{
            position: 'absolute',
            left: 36,
            bottom: 32,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: 'rgba(15, 23, 42, 0.92)',
            border: '2px solid #F59E0B',
            padding: '10px 16px',
            borderRadius: 14,
            color: '#FFFFFF',
            fontWeight: 700,
            fontSize: 21,
          }}
        >
          <MapPin size={24} color="#F59E0B" />
          <span>Koridor Jl. Enggram – Pemuda</span>
        </div>

        {/* Pin Titik Simpang */}
        <div
          style={{
            position: 'absolute',
            right: 36,
            bottom: 32,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: 'rgba(15, 23, 42, 0.92)',
            border: '2px solid #38BDF8',
            padding: '10px 16px',
            borderRadius: 14,
            color: '#FFFFFF',
            fontWeight: 700,
            fontSize: 21,
          }}
        >
          <Navigation size={24} color="#38BDF8" />
          <span>Simpang Parung Bingung</span>
        </div>
      </div>

      {/* KARTU POIN RINGKAS DENGAN BINGKAI SKETSA (roughjs) */}
      <div
        style={{
          position: 'absolute',
          top: 945,
          left: 60,
          width: 960,
          height: 270,
        }}
      >
        <svg
          ref={roughSvgRef}
          width={960}
          height={270}
          style={{ position: 'absolute', inset: 0 }}
        />
        <div
          style={{
            position: 'relative',
            padding: '28px 36px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {INFO_POINTS.map((text, idx) => {
            const itemOpacity = interpolate(
              frame,
              [35 + idx * 18, 50 + idx * 18],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            return (
              <div
                key={text}
                style={{
                  opacity: itemOpacity,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  color: '#F8FAFC',
                  fontSize: 30,
                  fontWeight: 700,
                }}
              >
                <ArrowRight size={30} color="#F59E0B" strokeWidth={3} />
                <span>{text}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* KARAKTER GITA */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 20,
          width: 440,
          transform: `translateY(${(1 - gitaSpring) * 120}px)`,
          opacity: gitaSpring,
          zIndex: 10,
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

      {/* BADGE IMBAUAN KANAN BAWAH */}
      <div
        style={{
          position: 'absolute',
          bottom: 260,
          right: 60,
          width: 520,
          backgroundColor: 'rgba(245, 158, 11, 0.16)',
          border: '2px solid #F59E0B',
          borderRadius: 20,
          padding: '18px 22px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          color: '#FDE68A',
          fontSize: 24,
          fontWeight: 700,
        }}
      >
        <AlertTriangle size={34} color="#F59E0B" style={{ flexShrink: 0 }} />
        <span>Patuhi rambu & petugas Dishub di lapangan</span>
      </div>

      {/* SUBTITLE DINAMIS (@remotion/captions) */}
      {activePage && (
        <div
          style={{
            position: 'absolute',
            bottom: 85,
            left: 440,
            right: 50,
            backgroundColor: 'rgba(15, 23, 42, 0.92)',
            border: '2px solid rgba(56, 189, 248, 0.5)',
            borderRadius: 18,
            padding: '16px 24px',
            textAlign: 'center',
            zIndex: 20,
          }}
        >
          <span style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.3 }}>
            {activePage.tokens.map((t, i) => {
              const isSpoken = currentTimeMs >= t.fromMs && currentTimeMs <= t.toMs;
              return (
                <span
                  key={i}
                  style={{
                    color: isSpoken ? '#F59E0B' : '#FFFFFF',
                  }}
                >
                  {t.text}
                </span>
              );
            })}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};
