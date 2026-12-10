import React from 'react';
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

export const VoxPaperBackground: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: dark ? '#18181B' : '#F4F1EA',
      backgroundImage: dark
        ? 'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)'
        : 'linear-gradient(to right, rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.06) 1px, transparent 1px)',
      backgroundSize: '48px 48px',
    }}
  />
);

export const VoxHighlighter: React.FC<{ children: React.ReactNode; delay?: number; color?: string }> = ({
  children,
  delay = 10,
  color = '#FACC15',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 18, stiffness: 110 } });
  return (
    <span style={{ position: 'relative', display: 'inline-block', padding: '0 8px' }}>
      <span
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: '6%',
          height: '82%',
          backgroundColor: color,
          transformOrigin: 'left center',
          transform: `scaleX(${progress})`,
          borderRadius: 4,
          zIndex: 0,
        }}
      />
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </span>
  );
};

export const VoxDocumentClip: React.FC<{
  tag: string;
  headline: string;
  body: string;
  footnote?: string;
  delay?: number;
}> = ({ tag, headline, body, footnote, delay = 6 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 16, stiffness: 100 } });
  const zoom = 1 + Math.min(0.04, Math.max(0, frame - delay) * 0.00035);
  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        border: '2px solid #1E293B',
        borderRadius: 8,
        padding: '28px 34px',
        boxShadow: '10px 12px 0px rgba(15, 23, 42, 0.16)',
        opacity: enter,
        transform: `translateY(${(1 - enter) * 28}px) scale(${zoom})`,
      }}
    >
      <div
        style={{
          display: 'inline-block',
          backgroundColor: '#0F172A',
          color: '#FACC15',
          fontSize: 14,
          fontWeight: 800,
          padding: '5px 12px',
          borderRadius: 4,
          marginBottom: 14,
        }}
      >
        {tag}
      </div>
      <div style={{ fontSize: 32, fontWeight: 900, color: '#0F172A', lineHeight: 1.2, marginBottom: 14, fontFamily: 'Georgia, serif' }}>
        {headline}
      </div>
      <div style={{ fontSize: 22, lineHeight: 1.55, color: '#334155', fontWeight: 500 }}>{body}</div>
      {footnote && (
        <div style={{ marginTop: 18, paddingTop: 12, borderTop: '1px dashed #CBD5E1', fontSize: 15, fontWeight: 700, color: '#64748B' }}>
          {footnote}
        </div>
      )}
    </div>
  );
};

export const VoxNarratorBadge: React.FC<{ character?: 'gita' | 'hubi'; label?: string }> = ({
  character = 'gita',
  label = 'PPID DISHUB KOTA DEPOK',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 15, stiffness: 120 } });
  return (
    <div
      style={{
        position: 'absolute',
        right: 48,
        bottom: 36,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transform: `scale(${pop})`,
        transformOrigin: 'bottom center',
        zIndex: 20,
      }}
    >
      <div
        style={{
          width: 230,
          height: 230,
          borderRadius: '50%',
          backgroundColor: '#E2E8F0',
          border: '5px solid #0F172A',
          boxShadow: '6px 8px 0px #FACC15',
          overflow: 'hidden',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
        }}
      >
        <Img src={staticFile(character === 'hubi' ? 'hubi.png' : 'gita.png')} style={{ width: '125%', height: 'auto', marginTop: 6 }} />
      </div>
      <div
        style={{
          marginTop: -16,
          backgroundColor: '#0F172A',
          color: '#FFFFFF',
          fontSize: 14,
          fontWeight: 800,
          padding: '6px 16px',
          borderRadius: 999,
          border: '2px solid #FACC15',
        }}
      >
        {label}
      </div>
    </div>
  );
};