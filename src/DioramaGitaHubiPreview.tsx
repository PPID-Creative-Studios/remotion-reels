import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const PaperCutout: React.FC<{
  src: string;
  position: [number, number, number];
  height?: number;
  phase?: number;
}> = ({ src, position, height = 2.0, phase = 0 }) => {
  const frame = useCurrentFrame();
  const texture = useTexture(src);

  const aspect = useMemo(() => {
    const img = texture.image as HTMLImageElement | undefined;
    if (img && img.width && img.height) return img.width / img.height;
    return 0.65;
  }, [texture]);

  const width = height * aspect;
  // Gerakan idle lembut supaya karakter tidak pernah terlihat beku
  const sway = Math.sin(frame * 0.08 + phase) * 0.025;
  const bob = Math.abs(Math.sin(frame * 0.06 + phase)) * 0.03;

  return (
    <group position={[position[0], position[1] + bob, position[2]]} rotation={[0, 0, sway]}>
            {/* Lapisan tepi kertas mengikuti siluet asli karakter */}
      <mesh position={[0, height / 2, -0.02]} scale={[1.05, 1.04, 1]} castShadow>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          map={texture}
          color="#F8F5EE"
          transparent
          alphaTest={0.2}
          roughness={0.95}
          metalness={0}
        />
      </mesh>

      {/* Gambar karakter 2D */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          map={texture}
          transparent
          alphaTest={0.2}
          roughness={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
};

const DepokMiniWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Gerakan kamera maket pelan dari atas ke sedikit lebih dekat
  const camZ = interpolate(frame, [0, durationInFrames], [6.2, 5.1], {
    extrapolateRight: 'clamp',
  });
  const camX = interpolate(frame, [0, durationInFrames], [-0.9, 0.7], {
    extrapolateRight: 'clamp',
  });

  return (
    <>
      <color attach="background" args={['#E8EEF5']} />
      <fog attach="fog" args={['#E8EEF5', 9, 20]} />

      {/* Pencahayaan warm late sun dari samping agar bayangan cutout terbaca */}
      <ambientLight intensity={0.65} color="#FFF7ED" />
      <directionalLight
        position={[5, 6, 4]}
        intensity={2.4}
        color="#FFE4B5"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Alas maket tanah/rumput */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[14, 10, 0.04]} />
        <meshStandardMaterial color="#86A789" roughness={1} />
      </mesh>

      {/* Jalan aspal mini */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0.6]} receiveShadow>
        <boxGeometry args={[14, 2.4, 0.04]} />
        <meshStandardMaterial color="#334155" roughness={0.9} />
      </mesh>

      {/* Marka jalan putus-putus */}
      {[-4.5, -2.2, 0.1, 2.4, 4.7].map((x) => (
        <mesh key={x} position={[x, 0.035, 0.6]} receiveShadow>
          <boxGeometry args={[1.1, 0.01, 0.12]} />
          <meshStandardMaterial color="#FACC15" roughness={0.8} />
        </mesh>
      ))}

      {/* Trotoar belakang tempat Gita & Hubi berdiri */}
      <mesh position={[0, 0.06, -1.1]} receiveShadow castShadow>
        <boxGeometry args={[14, 0.14, 1.8]} />
        <meshStandardMaterial color="#CBD5E1" roughness={0.95} />
      </mesh>

      {/* Karakter Gita & Hubi sebagai Paper Cutout */}
      <PaperCutout src={staticFile('gita.png')} position={[-1.0, 0.13, -0.9]} height={2.2} phase={0} />
      <PaperCutout src={staticFile('hubi.png')} position={[1.0, 0.13, -1.0]} height={2.2} phase={1.8} />

      {/* Posisi kamera manual lewat transform group karena ThreeCanvas mengatur camera default */}
      <primitive
        object={new THREE.Object3D()}
        ref={() => {
          // Placeholder ringan
        }}
      />
      <CameraRig x={camX} y={2.8} z={camZ} />
    </>
  );
};

import { useThree } from '@react-three/fiber';
const CameraRig: React.FC<{ x: number; y: number; z: number }> = ({ x, y, z }) => {
  const { camera } = useThree();
  camera.position.set(x, y, z);
  camera.lookAt(0, 0.9, -0.5);
  return null;
};

export const DioramaGitaHubiPreview: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#E8EEF5' }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 35, near: 0.15, far: 50, position: [0, 2.8, 6.2] }}
      >
        <DepokMiniWorld />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
