import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { VoxDocumentClip, VoxHighlighter, VoxNarratorBadge, VoxPaperBackground } from './components/vox/VoxPrimitives';

export const VoxExplainerDemo: React.FC<{ character?: 'gita' | 'hubi' }> = ({ character = 'gita' }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <VoxPaperBackground />
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 64,
          right: 64,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '3px solid #0F172A',
          paddingBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ backgroundColor: '#FACC15', color: '#0F172A', fontWeight: 900, fontSize: 18, padding: '4px 12px', borderRadius: 4 }}>
            EXPLAINER
          </span>
          <span style={{ fontSize: 18, fontWeight: 800, color: '#0F172A' }}>DISHUB KOTA DEPOK • ANALISIS KEBIJAKAN</span>
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, color: '#475569' }}>FRAME {String(frame).padStart(3, '0')}</div>
      </div>
      <div style={{ position: 'absolute', top: 130, left: 64, width: 1120 }}>
        <h1 style={{ fontSize: 54, fontWeight: 900, color: '#0F172A', lineHeight: 1.15, margin: '0 0 28px 0' }}>
          Kenapa Mulai <VoxHighlighter delay={12}>17 Desember 2026</VoxHighlighter> TransDepok Koridor 2 Resmi Bertarif?
        </h1>
        <VoxDocumentClip
          tag="RUJUKAN REGULASI RESMI"
          headline="Skema Pembelian Layanan (Buy The Service) & Subsidi Tepat Sasaran"
          body="Pemberlakuan tarif umum Rp 6.000 menjaga keberlanjutan operasional armada, sementara tarif khusus Rp 2.000 tetap melindungi pelajar, mahasiswa, lansia, dan penyandang disabilitas."
          footnote="Dasar Hukum: PMK No. 79 Tahun 2026 & PM No. 44 Tahun 2023"
          delay={24}
        />
      </div>
      <VoxNarratorBadge character={character} />
    </AbsoluteFill>
  );
};