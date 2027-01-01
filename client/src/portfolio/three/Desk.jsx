const Desk = () => {
  return (
    <group position={[0, -0.2, 0]}>
      {/* Main Black Metallic Tabletop */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.4, 0.1, 1.9]} />
        <meshStandardMaterial color="#111316" metalness={0.75} roughness={0.3} />
      </mesh>

      {/* Red LED Front Edge Strip */}
      <mesh position={[0, 0, 0.96]}>
        <boxGeometry args={[4.38, 0.03, 0.025]} />
        <meshStandardMaterial
          color="#FF1E2D"
          emissive="#FF1E2D"
          emissiveIntensity={2.8}
          toneMapped={false}
        />
      </mesh>

      {/* Red LED Side Edge Strips */}
      <mesh position={[-2.21, 0, 0]}>
        <boxGeometry args={[0.025, 0.03, 1.9]} />
        <meshStandardMaterial
          color="#FF1E2D"
          emissive="#FF1E2D"
          emissiveIntensity={2.4}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[2.21, 0, 0]}>
        <boxGeometry args={[0.025, 0.03, 1.9]} />
        <meshStandardMaterial
          color="#FF1E2D"
          emissive="#FF1E2D"
          emissiveIntensity={2.4}
          toneMapped={false}
        />
      </mesh>

      {/* Desk Mat */}
      <mesh position={[0, 0.055, 0.25]} receiveShadow>
        <boxGeometry args={[2.1, 0.012, 0.9]} />
        <meshStandardMaterial color="#15181C" roughness={0.85} metalness={0.1} />
      </mesh>

      {/* Left Angled Sci-Fi Leg */}
      <group position={[-1.95, -0.52, 0]}>
        <mesh rotation={[0, 0, -0.15]} castShadow receiveShadow>
          <boxGeometry args={[0.14, 1.02, 1.5]} />
          <meshStandardMaterial color="#0D0F12" metalness={0.8} roughness={0.35} />
        </mesh>
        <mesh position={[0.08, 0, 0.72]} rotation={[0, 0, -0.15]}>
          <boxGeometry args={[0.02, 0.92, 0.025]} />
          <meshStandardMaterial
            color="#FF1E2D"
            emissive="#FF1E2D"
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Right Angled Sci-Fi Leg */}
      <group position={[1.95, -0.52, 0]}>
        <mesh rotation={[0, 0, 0.15]} castShadow receiveShadow>
          <boxGeometry args={[0.14, 1.02, 1.5]} />
          <meshStandardMaterial color="#0D0F12" metalness={0.8} roughness={0.35} />
        </mesh>
        <mesh position={[-0.08, 0, 0.72]} rotation={[0, 0, 0.15]}>
          <boxGeometry args={[0.02, 0.92, 0.025]} />
          <meshStandardMaterial
            color="#FF1E2D"
            emissive="#FF1E2D"
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
};

export default Desk;
