import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const PALETTE = {
  navy: '#0F294A',
  blue: '#1D4ED8',
  sky: '#0284C7',
  yellow: '#FACC15',
  white: '#FFFFFF',
  slate: '#334155',
  border: '#CBD5E1',
  track: '#E2E8F0',
  green: '#16A34A',
};

export const AnimatedCounter: React.FC<{
  target: number;
  startFrame?: number;
  durationFrames?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  style?: React.CSSProperties;
}> = ({
  target,
  startFrame = 0,
  durationFrames = 45,
  prefix = '',
  suffix = '',
  decimals = 0,
  style,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: (t) => 1 - Math.pow(1 - t, 3), // easeOutCubic
    }
  );

  const currentVal = target * progress;
  const formatted = new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(decimals > 0 ? Number(currentVal.toFixed(decimals)) : Math.round(currentVal));

  return (
    <span style={{ fontVariantNumeric: 'tabular-nums', ...style }}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export interface BarItem {
  label: string;
  value: number;
  highlight?: boolean;
}

export const AnimatedBarChart: React.FC<{
  title?: string;
  items: BarItem[];
  unit?: string;
  startFrame?: number;
}> = ({ title, items, unit = '', startFrame = 10 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const maxVal = Math.max(...items.map((i) => i.value), 1);

  return (
    <div
      style={{
        width: '100%',
        backgroundColor: PALETTE.white,
        border: `4px solid ${PALETTE.navy}`,
        borderRadius: 26,
        padding: '26px 30px',
        boxShadow: '0 10px 0 #0F294A',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
    >
      {title && (
        <div style={{ fontSize: 28, fontWeight: 900, color: PALETTE.navy }}>
          {title}
        </div>
      )}

      {items.map((item, idx) => {
        const delay = startFrame + idx * 12;
        const grow = spring({
          frame: frame - delay,
          fps,
          config: { damping: 16, stiffness: 110 },
        });
        const widthPct = Math.min(100, Math.max(0, (item.value / maxVal) * 100 * grow));

        return (
          <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 23, fontWeight: 800, color: PALETTE.navy }}>
                {item.label}
              </span>
              <AnimatedCounter
                target={item.value}
                startFrame={delay}
                durationFrames={35}
                suffix={unit}
                style={{ fontSize: 24, fontWeight: 900, color: item.highlight ? PALETTE.blue : PALETTE.navy }}
              />
            </div>

            <div
              style={{
                width: '100%',
                height: 24,
                backgroundColor: PALETTE.track,
                borderRadius: 999,
                overflow: 'hidden',
                border: `2px solid ${PALETTE.border}`,
              }}
            >
              <div
                style={{
                  width: `${widthPct}%`,
                  height: '100%',
                  backgroundColor: item.highlight ? PALETTE.yellow : PALETTE.blue,
                  borderRadius: 999,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const AnimatedDonutChart: React.FC<{
  percentage: number;
  label: string;
  sublabel?: string;
  startFrame?: number;
  size?: number;
}> = ({ percentage, label, sublabel, startFrame = 10, size = 210 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 18, stiffness: 95 },
  });

  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedPct = Math.min(100, Math.max(0, percentage));
  const strokeDashoffset = circumference * (1 - (clampedPct / 100) * progress);

  return (
    <div
      style={{
        backgroundColor: PALETTE.white,
        border: `4px solid ${PALETTE.navy}`,
        borderRadius: 26,
        padding: '24px 28px',
        boxShadow: '0 10px 0 #0F294A',
        display: 'flex',
        alignItems: 'center',
        gap: 26,
      }}
    >
      <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={PALETTE.track}
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={PALETTE.blue}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 42,
            fontWeight: 900,
            color: PALETTE.navy,
          }}
        >
          <AnimatedCounter target={clampedPct} startFrame={startFrame} durationFrames={40} suffix="%" />
        </div>
      </div>

      <div>
        <div style={{ fontSize: 32, fontWeight: 900, color: PALETTE.navy, lineHeight: 1.2 }}>
          {label}
        </div>
        {sublabel && (
          <div style={{ fontSize: 22, fontWeight: 600, color: PALETTE.slate, marginTop: 8 }}>
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
};

export const StatComparisonCard: React.FC<{
  beforeLabel: string;
  beforeValue: string;
  afterLabel: string;
  afterValue: string;
  badge?: string;
  startFrame?: number;
}> = ({ beforeLabel, beforeValue, afterLabel, afterValue, badge, startFrame = 10 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftPop = spring({ frame: frame - startFrame, fps, config: { damping: 14, stiffness: 120 } });
  const rightPop = spring({ frame: frame - (startFrame + 18), fps, config: { damping: 14, stiffness: 120 } });

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, width: '100%' }}>
      <div
        style={{
          opacity: leftPop,
          transform: `translateY(${(1 - leftPop) * 24}px)`,
          backgroundColor: PALETTE.white,
          border: `4px solid ${PALETTE.navy}`,
          borderRadius: 24,
          padding: '24px 26px',
          boxShadow: '0 8px 0 #0F294A',
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 800, color: PALETTE.slate }}>{beforeLabel}</div>
        <div style={{ fontSize: 44, fontWeight: 900, color: PALETTE.navy, marginTop: 6 }}>
          {beforeValue}
        </div>
      </div>

      <div
        style={{
          opacity: rightPop,
          transform: `translateY(${(1 - rightPop) * 24}px)`,
          backgroundColor: PALETTE.navy,
          border: `4px solid ${PALETTE.navy}`,
          borderRadius: 24,
          padding: '24px 26px',
          boxShadow: '0 10px 24px rgba(15, 41, 74, 0.25)',
          position: 'relative',
        }}
      >
        {badge && (
          <span
            style={{
              display: 'inline-block',
              backgroundColor: PALETTE.yellow,
              color: PALETTE.navy,
              fontSize: 16,
              fontWeight: 900,
              padding: '4px 12px',
              borderRadius: 999,
              marginBottom: 8,
            }}
          >
            {badge}
          </span>
        )}
        <div style={{ fontSize: 20, fontWeight: 800, color: PALETTE.yellow }}>{afterLabel}</div>
        <div style={{ fontSize: 44, fontWeight: 900, color: PALETTE.white, marginTop: 4 }}>
          {afterValue}
        </div>
      </div>
    </div>
  );
};