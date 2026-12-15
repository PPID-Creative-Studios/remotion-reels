---
name: remotion-infographic-charts
description: Create animated data visualizations, number counters, bar charts, donut rings, and statistical comparison cards in Remotion using lightweight SVG, spring, and interpolate tailored to PPID Dishub Kota Depok branding.
---

# Remotion Infographic & Statistical Charts Skill

Use this skill whenever the user asks for motion graphics involving numbers, statistics, performance reports, ridership data, PJU counts, traffic comparisons, or animated charts in `remotion-reels`.

## Core Rules
1. **Zero Heavy Chart Libraries:** Do NOT install `chart.js`, `recharts`, or heavy canvas libraries. Always use pure React + SVG + Remotion `interpolate()` and `spring()` so rendering stays fast on office hardware.
2. **Indonesian Number Formatting:** Always format thousands with dots (`12.450`) and decimals with commas using `Intl.NumberFormat('id-ID')` or `.toLocaleString('id-ID')`.
3. **Brand Palette Consistency:**
   - Primary Navy: `#0F294A`
   - Action Blue: `#1D4ED8`
   - Accent Sky: `#0284C7`
   - Highlight Yellow: `#FACC15`
   - Surface White: `#FFFFFF`
   - Background Slate: `#F8FAFC`
4. **Safe Zone with Mascots (Gita & Hubi):**
   - Landscape (`1920x1080`): Keep right `42%` clear (`paddingRight: '42%'`) for Gita/Hubi.
   - Portrait (`1080x1920`): Keep bottom `510px` clear (`paddingBottom: '510px'`) for Gita/Hubi.
5. **Motion Pacing:**
   - Stagger multiple bars/cards by `8` to `15` frames.
   - Number counters should settle 15–20 frames before the voiceover finishes the sentence so viewers can read the final figure clearly.

## Available Reusable Components (`src/components/InfographicPrimitives.tsx`)
Import directly from `./components/InfographicPrimitives`:
- `<AnimatedCounter target={12450} prefix="Rp " suffix=" Penumpang" startFrame={10} durationFrames={45} />`
- `<AnimatedBarChart title="..." items={[{ label: 'Koridor 1', value: 4200 }, { label: 'Koridor 2', value: 6850 }]} unit=" pnp" />`
- `<AnimatedDonutChart percentage={78} label="Tingkat Kepuasan" sublabel="Survei Layanan 2026" />`
- `<StatComparisonCard beforeLabel="Sebelum SSA" beforeValue="28 Menit" afterLabel="Sesudah SSA" afterValue="14 Menit" badge="EFISIENSI 50%" />`
