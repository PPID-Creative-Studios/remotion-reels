import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface DestinationItem {
  name: string;
  stops: string;
  note: string;
}

interface CategoryGroup {
  title: string;
  accent: string;
  badgeBg: string;
  icon: string;
  items: DestinationItem[];
}

const CATEGORIES: CategoryGroup[] = [
  {
    title: 'Kesehatan',
    accent: '#FACC15',
    badgeBg: '#1D4ED8',
    icon: '🏥',
    items: [
      { name: 'RS Bakti Yudha', stops: 'Titik 8', note: 'Jl. Raya Sawangan' },
      { name: 'RSUD KISA Sawangan', stops: 'Titik 20 / 37', note: 'Seberang Kec. Sawangan' },
      { name: 'Puskesmas Sawangan', stops: 'Titik 18 / 39', note: 'Area Rivaria' },
    ],
  },
  {
    title: 'Pendidikan',
    accent: '#38BDF8',
    badgeBg: '#0284C7',
    icon: '🎓',
    items: [
      { name: 'Kampus UIN Bojongsari', stops: 'Titik 27 / 29', note: 'Jl. Parung - Ciputat' },
      { name: 'SD Anyelir', stops: 'Titik 3', note: 'Jl. Nusantara Raya' },
      { name: 'SDN Sawangan', stops: 'Titik 19 / 38', note: 'Jl. Muchtar Raya' },
    ],
  },
  {
    title: 'Pusat Kota & Belanja',
    accent: '#FACC15',
    badgeBg: '#0F294A',
    icon: '🛍️',
    items: [
      { name: 'Terminal Depok & ITC', stops: 'Titik 1 / 54 / 55', note: 'Dekat St. Depok Baru' },
      { name: 'Balai Kota Depok', stops: 'Titik 53', note: 'Jl. Margonda Raya' },
      { name: 'Depok Town Center (DTC)', stops: 'Titik 11 / 47', note: 'Jl. Sawangan Raya' },
      { name: 'Hypermart / The Park', stops: 'Titik 25', note: 'Bojongsari' },
    ],
  },
];

export const PopularDestinationsCard: React.FC<{
  startFrame?: number;
  title?: string;
  subtitle?: string;
  style?: React.CSSProperties;
}> = ({
  startFrame = 0,
  title = 'MAU KE MANA? TURUN DI SINI!',
  subtitle = 'Panduan cepat titik pemberhentian Trans Depok Koridor 2',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerScale = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#0F294A',
        borderRadius: 28,
        border: '4px solid #FACC15',
        boxShadow: '0 14px 0 rgba(15, 41, 74, 0.35)',
        padding: '32px 36px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        color: '#FFFFFF',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {/* Header */}
      <div
        style={{
          transform: `scale(${Math.min(1, Math.max(0.85, headerScale))})`,
          opacity: Math.min(1, Math.max(0, headerScale)),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '2px solid rgba(250, 204, 21, 0.35)',
          paddingBottom: 16,
          marginBottom: 16,
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-block',
              backgroundColor: '#FACC15',
              color: '#0F294A',
              fontWeight: 900,
              fontSize: 13,
              padding: '4px 12px',
              borderRadius: 99,
              marginBottom: 8,
              letterSpacing: 0.5,
            }}
          >
            KORIDOR 2 • 55 TITIK HENTI RESMI
          </div>
          <div style={{ fontSize: 34, fontWeight: 900, lineHeight: 1.15 }}>
            {title}
          </div>
          <div style={{ fontSize: 17, color: '#CBD5E1', marginTop: 4, fontWeight: 500 }}>
            {subtitle}
          </div>
        </div>
      </div>

      {/* 3 Kolom Kategori */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 20,
          flex: 1,
          alignItems: 'stretch',
        }}
      >
        {CATEGORIES.map((cat, idx) => {
          const cardProgress = spring({
            frame: frame - (startFrame + 8 + idx * 10),
            fps,
            config: { damping: 14, stiffness: 110 },
          });

          return (
            <div
              key={cat.title}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                borderRadius: 20,
                border: `2px solid ${cat.accent}`,
                padding: '18px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                transform: `translateY(${(1 - cardProgress) * 28}px)`,
                opacity: Math.min(1, Math.max(0, cardProgress)),
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: 21,
                  fontWeight: 900,
                  color: cat.accent,
                  borderBottom: '1px solid rgba(255,255,255,0.15)',
                  paddingBottom: 10,
                }}
              >
                <span style={{ fontSize: 24 }}>{cat.icon}</span>
                <span>{cat.title}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    style={{
                      backgroundColor: 'rgba(15, 41, 74, 0.75)',
                      borderRadius: 12,
                      padding: '10px 12px',
                      borderLeft: `4px solid ${cat.accent}`,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <span style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.2 }}>
                        {item.name}
                      </span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 5,
                        fontSize: 13,
                      }}
                    >
                      <span style={{ color: '#CBD5E1' }}>{item.note}</span>
                      <span
                        style={{
                          backgroundColor: cat.accent,
                          color: '#0F294A',
                          fontWeight: 900,
                          padding: '2px 8px',
                          borderRadius: 99,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.stops}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Info Singkat */}
      <div
        style={{
          marginTop: 16,
          paddingTop: 12,
          borderTop: '1px solid rgba(255,255,255,0.15)',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 14,
          color: '#E2E8F0',
          fontWeight: 600,
        }}
      >
        <span>🟡 Berangkat: Titik 1–28 &nbsp;|&nbsp; 🔵 Pulang: Titik 29–55</span>
        <span style={{ color: '#FACC15' }}>Tunggu di belakang rambu / titik henti resmi</span>
      </div>
    </div>
  );
};
