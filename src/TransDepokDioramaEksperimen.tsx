import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

type CardData = {
  x: number;
  badge: string;
  title: string;
  lines: string[];
  accent: string;
};

const CARDS: CardData[] = [
  {
    x: -8,
    badge: 'MULAI 1 JANUARI 2027',
    title: 'TARIF BARU',
    lines: ['Umum: Rp 6.000', 'Khusus: Rp 2.000', 'Koridor 2 Trans Depok'],
    accent: '#FACC15',
  },
  {
    x: -4,
    badge: 'PENERIMA MANFAAT',
    title: 'TARIF KHUSUS',
    lines: ['Penyandang Difabel', 'Lansia (60+ Tahun)', 'Pelajar & Mahasiswa'],
    accent: '#38BDF8',
  },
  {
    x: 0,
    badge: 'PENDAFTARAN RESMI',
    title: 'LINK & APLIKASI',
    lines: ['daftar.karcisku.id', 'Aplikasi Trans Depok', 'Tersedia di Play/App Store'],
    accent: '#4ADE80',
  },
  {
    x: 4,
    badge: 'SIAPKAN DOKUMEN',
    title: 'SYARAT KATEGORI',
    lines: ['KTP / KIA / KK', 'Kartu Pelajar / NISN', 'Surat Ket. Difabel'],
    accent: '#F472B6',
  },
  {
    x: 8,
    badge: 'BANTUAN & INFO',
    title: 'CARA DAFTAR',
    lines: ['Isi Formulir Online', 'Verifikasi Data', 'Cek Status Registrasi'],
    accent: '#FB923C',
  },
];

// Bikin tekstur papan informasi 2D tajam pakai HTML Canvas (tanpa file gambar tambahan)
const useCardTexture = (card: CardData) => {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;

    // Latar kartu kertas krem/putih
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Bingkai navy
    ctx.strokeStyle = '#0F294A';
    ctx.lineWidth = 18;
    ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);

    // Header badge
    ctx.fillStyle = '#0F294A';
    ctx.fillRect(36, 36, canvas.width - 72, 74);
    ctx.fillStyle = card.accent;
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(card.badge, canvas.width / 2, 83);

    // Judul utama
    ctx.fillStyle = '#0F294A';
    ctx.font = '900 54px sans-serif';
    ctx.fillText(card.title, canvas.width / 2, 188);

    // Garis aksen
    ctx.fillStyle = card.accent;
    ctx.fillRect(canvas.width / 2 - 120, 212, 240, 10);

    // Baris isi
    ctx.fillStyle = '#1E293B';
    ctx.font = 'bold 34px sans-serif';
    card.lines.forEach((line, idx) => {
      ctx.fillText(`• ${line}`, canvas.width / 2, 290 + idx * 62);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [card]);
};

const DioramaBoard: React.FC<{ card: CardData }> = ({ card }) => {
  const texture = useCardTexture(card);

  return (
    <group position={[card.x, 0.13, -0.7]}>
      {/* Tiang penyangga kayu/besi */}
      <mesh position={[-1.1, 0.35, -0.05]} castShadow>
        <boxGeometry args={[0.1, 0.7, 0.1]} />
        <meshStandardMaterial color="#475569" roughness={0.8} />
      </mesh>
      <mesh position={[1.1, 0.35, -0.05]} castShadow>
        <boxGeometry args={[0.1, 0.7, 0.1]} />
        <meshStandardMaterial color="#475569" roughness={0.8} />
      </mesh>

      {/* Papan tebal kertas/karton diorama */}
      <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 2.1, 0.08]} />
        <meshStandardMaterial color="#F8F5EE" roughness={0.95} />
      </mesh>

      {/* Tampilan depan papan */}
      <mesh position={[0, 1.35, 0.045]}>
        <planeGeometry args={[3.05, 2.0]} />
        <meshStandardMaterial map={texture} roughness={0.7} />
      </mesh>
    </group>
  );
};

const CameraRig: React.FC<{ x: number; y: number; z: number; lookX: number }> = ({
  x,
  y,
  z,
  lookX,
}) => {
  const { camera } = useThree();
  camera.position.set(x, y, z);
  camera.lookAt(lookX, 1.1, -0.7);
  return null;
};

const DioramaWorld: React.FC = () => {
  const frame = useCurrentFrame();

  // Kamera meluncur mulus dari Pos 1 (-8) ke Pos 5 (+8) sesuai 5 segmen
  const camX = interpolate(
    frame,
    [0, 380, 450, 830, 900, 1280, 1350, 1730, 1800, 2250],
    [-8, -8, -4, -4, 0, 0, 4, 4, 8, 8],
    { extrapolateRight: 'clamp' }
  );
  const floatY = Math.sin(frame * 0.03) * 0.06;

  return (
    <>
      <color attach="background" args={['#E2E8F0']} />
      <fog attach="fog" args={['#E2E8F0', 10, 24]} />

      {/* Cahaya matahari hangat dari samping agar bayangan papan terbaca */}
      <ambientLight intensity={0.7} color="#FFF7ED" />
      <directionalLight
        position={[6, 8, 6]}
        intensity={2.2}
        color="#FFE4B5"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Alas tanah/rumput memanjang */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[30, 12, 0.04]} />
        <meshStandardMaterial color="#86A789" roughness={1} />
      </mesh>

      {/* Jalan aspal */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0.9]} receiveShadow>
        <boxGeometry args={[30, 2.4, 0.04]} />
        <meshStandardMaterial color="#334155" roughness={0.9} />
      </mesh>

      {/* Marka jalan kuning */}
      {Array.from({ length: 12 }, (_, i) => -11 + i * 2.0).map((x) => (
        <mesh key={x} position={[x, 0.035, 0.9]} receiveShadow>
          <boxGeometry args={[1.0, 0.01, 0.12]} />
          <meshStandardMaterial color="#FACC15" roughness={0.8} />
        </mesh>
      ))}

      {/* Trotoar panjang tempat 5 papan diorama berdiri */}
      <mesh position={[0, 0.06, -0.8]} receiveShadow castShadow>
        <boxGeometry args={[30, 0.14, 2.0]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.95} />
      </mesh>

      {/* 5 Papan Informasi Diorama */}
      {CARDS.map((card) => (
        <DioramaBoard key={card.x} card={card} />
      ))}

      <CameraRig x={camX} y={2.5 + floatY} z={5.4} lookX={camX} />
    </>
  );
};

export const TransDepokDioramaEksperimen: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#E2E8F0' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 38, near: 0.15, far: 60, position: [-8, 2.5, 5.4] }}
      >
        <DioramaWorld />
      </ThreeCanvas>

      {/* Audio VO yang sudah ada di folder public/vo/ */}
      <Sequence from={0} durationInFrames={450}>
        <Audio src={staticFile('vo/vo_01_gita.mp3')} />
      </Sequence>
      <Sequence from={450} durationInFrames={450}>
        <Audio src={staticFile('vo/vo_02_hubi.mp3')} />
      </Sequence>
      <Sequence from={900} durationInFrames={450}>
        <Audio src={staticFile('vo/vo_03_gita.mp3')} />
      </Sequence>
      <Sequence from={1350} durationInFrames={450}>
        <Audio src={staticFile('vo/vo_04_hubi.mp3')} />
      </Sequence>
      <Sequence from={1800} durationInFrames={450}>
        <Audio src={staticFile('vo/vo_05_gita.mp3')} />
      </Sequence>
    </AbsoluteFill>
  );
};
