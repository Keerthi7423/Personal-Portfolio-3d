import { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';

const MARKERS = [
  { id: 'about', label: 'ABOUT', position: [0, -0.05, 0.72] },
  { id: 'skills', label: 'SKILLS', position: [-1.46, 1.05, -0.2] },
  { id: 'projects', label: 'PROJECTS', position: [0, 1.05, -0.42] },
  { id: 'experience', label: 'EXPERIENCE', position: [1.46, 1.05, -0.2] },
  { id: 'contact', label: 'CONTACT', position: [0.75, 0.15, 1.08] },
];

const Marker = ({ id, label, position, onSelect }) => {
  const [hovered, setHovered] = useState(false);
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 1.2;
    }
  });

  return (
    <group
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.(id);
      }}
    >
      {/* Inner Gold Dot */}
      <mesh>
        <sphereGeometry args={[0.032, 16, 16]} />
        <meshStandardMaterial
          color="#FFD699"
          emissive="#C9A227"
          emissiveIntensity={hovered ? 4 : 2.5}
          toneMapped={false}
        />
      </mesh>

      {/* Rotating Outer Gold Ring */}
      <mesh ref={ringRef} scale={hovered ? 1.25 : 1}>
        <torusGeometry args={[0.085, 0.01, 12, 32]} />
        <meshStandardMaterial
          color="#C9A227"
          emissive="#C9A227"
          emissiveIntensity={hovered ? 3.5 : 2}
          toneMapped={false}
        />
      </mesh>

      {/* Hover Label */}
      {hovered && (
        <Html center distanceFactor={6} position={[0, 0.18, 0]}>
          <div className="px-3 py-1 rounded bg-bg-primary/95 border border-gold/70 text-[11px] font-semibold tracking-widest text-gold whitespace-nowrap pointer-events-none shadow-lg">
            {label}
          </div>
        </Html>
      )}
    </group>
  );
};

const GoldMarkers = ({ onSelect }) => {
  return (
    <group>
      {MARKERS.map((m) => (
        <Marker key={m.id} {...m} onSelect={onSelect} />
      ))}
    </group>
  );
};

export default GoldMarkers;
