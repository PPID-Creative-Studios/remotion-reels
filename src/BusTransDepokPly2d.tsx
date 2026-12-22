import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { SpriteStack } from 'ply2d/react';
import 'ply2d/style.css';

// Generate slice strip 2D bus panjang (48 x 14, 14 irisan)
const useTransDepokBusSlices = () => {
  return useMemo(() => {
    const w = 48; // panjang bus
    const h = 14; // lebar bus
    const slices = 14;

    const canvas = document.createElement('canvas');
    canvas.width = w * slices;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;

    for (let s = 0; s < slices; s++) {
      const ox = s * w;

      if (s === 0 || s === 1) {
        // Roda / ban (depan & belakang, kiri & kanan)
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(ox + 8, 0, 6, 2);
        ctx.fillRect(ox + 34, 0, 6, 2);
        ctx.fillRect(ox + 8, 12, 6, 2);
        ctx.fillRect(ox + 34, 12, 6, 2);
      }

      if (s >= 1 && s <= 3) {
        // Sasis & bumper bawah biru tua Dishub
        ctx.fillStyle = '#0F294A';
        ctx.fillRect(ox + 2, 1, 44, 12);

        // Lampu depan (kuning/putih) di sisi kanan (x = 45)
        ctx.fillStyle = '#FEF08A';
        ctx.fillRect(ox + 45, 2, 1, 2);
        ctx.fillRect(ox + 45, 10, 1, 2);

        // Lampu belakang (merah) di sisi kiri (x = 2)
        ctx.fillStyle = '#EF4444';
        ctx.fillRect(ox + 2, 2, 1, 2);
        ctx.fillRect(ox + 2, 10, 1, 2);
      } else if (s >= 4 && s <= 5) {
        // Garis tengah khas Trans Depok (Kuning cerah)
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(ox + 2, 1, 44, 12);
      } else if (s >= 6 && s <= 10) {
        // Inti interior gelap biar kaca benar-benar tembus & tegas
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(ox + 2, 1, 44, 12);

        // Kaca samping memanjang (biru kaca) — nempel sampai tepi luar!
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(ox + 5, 1, 37, 1);   // sisi atas/kiri
        ctx.fillRect(ox + 5, 12, 37, 1);  // sisi bawah/kanan

        // Kaca depan lebar (windshield)
        ctx.fillStyle = '#7DD3FC';
        ctx.fillRect(ox + 44, 2, 2, 10);

        // Kaca belakang
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(ox + 2, 2, 1, 10);

        // Pilar tipis pemisah jendela (putih)
        ctx.fillStyle = '#FFFFFF';
        for (const px of [14, 23, 32, 41]) {
          ctx.fillRect(ox + px, 1, 1, 1);
          ctx.fillRect(ox + px, 12, 1, 1);
        }
        // Pintu lipat di depan (hitam abu)
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(ox + 36, 12, 4, 1);
      } else if (s === 11) {
        // Bingkai atap putih
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(ox + 2, 1, 44, 12);
      } else if (s === 12) {
        // Atap putih sedikit mengecil biar membulat rapi
        ctx.fillStyle = '#F8FAFC';
        ctx.fillRect(ox + 3, 2, 42, 10);
      } else if (s === 13) {
        // Unit AC di atas atap
        ctx.fillStyle = '#CBD5E1';
        ctx.fillRect(ox + 16, 4, 16, 6);
        ctx.fillStyle = '#94A3B8';
        ctx.fillRect(ox + 18, 5, 5, 4);
        ctx.fillRect(ox + 25, 5, 5, 4);
      }
    }

    return canvas.toDataURL('image/png');
  }, []);
};

export const BusTransDepokPly2d: React.FC = () => {
  const frame = useCurrentFrame();
  const busSrc = useTransDepokBusSlices();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#E2E8F0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ transform: 'scale(1.5)' }}>
        <SpriteStack
          src={busSrc}
          slices={14}
          scale={10}
          angle={(frame / 180) * 360}
        />
      </div>

      <div
        style={{
          marginTop: 120,
          fontFamily: 'sans-serif',
          fontSize: 36,
          fontWeight: 900,
          color: '#0F294A',
          letterSpacing: 2,
        }}
      >
        TRANS DEPOK KORIDOR 2 — PLY2D
      </div>
    </AbsoluteFill>
  );
};
