const Accessories = () => {
  return (
    <group position={[0, -0.14, 0]}>
      {/* 1. Mechanical RGB Keyboard */}
      <group position={[-0.1, 0.02, 0.28]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.88, 0.03, 0.32]} />
          <meshStandardMaterial color="#121519" metalness={0.7} roughness={0.35} />
        </mesh>
        {/* Red RGB Underglow */}
        <mesh position={[0, -0.01, 0]}>
          <boxGeometry args={[0.9, 0.012, 0.34]} />
          <meshStandardMaterial
            color="#FF1E2D"
            emissive="#FF1E2D"
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>
        {/* Keycap Rows */}
        {[-0.09, -0.03, 0.03, 0.09].map((z, idx) => (
          <mesh key={idx} position={[0, 0.022, z]} castShadow>
            <boxGeometry args={[0.8, 0.018, 0.045]} />
            <meshStandardMaterial color="#1E232A" roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* 2. Gaming Mouse */}
      <group position={[0.62, 0.025, 0.28]}>
        <mesh castShadow>
          <boxGeometry args={[0.14, 0.045, 0.24]} />
          <meshStandardMaterial color="#121519" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.025, -0.05]}>
          <boxGeometry args={[0.02, 0.01, 0.05]} />
          <meshStandardMaterial
            color="#FF1E2D"
            emissive="#FF1E2D"
            emissiveIntensity={2.5}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* 3. Premium Headphones */}
      <group position={[-0.85, 0.06, 0.22]} rotation={[Math.PI / 2, 0, 0.4]}>
        {/* Headband */}
        <mesh>
          <torusGeometry args={[0.18, 0.022, 12, 32, Math.PI]} />
          <meshStandardMaterial color="#181B20" roughness={0.4} metalness={0.5} />
        </mesh>
        {/* Left & Right Earcups */}
        {[-0.18, 0.18].map((x, idx) => (
          <group key={idx} position={[x, -0.02, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.08, 0.08, 0.05, 20]} />
              <meshStandardMaterial color="#101216" roughness={0.5} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]} position={[x > 0 ? 0.026 : -0.026, 0, 0]}>
              <torusGeometry args={[0.065, 0.008, 8, 24]} />
              <meshStandardMaterial color="#D4121A" emissive="#D4121A" emissiveIntensity={1.5} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 4. Warm Gold Desk Lamp */}
      <group position={[-1.65, 0, -0.25]}>
        {/* Base */}
        <mesh position={[0, 0.02, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.16, 0.04, 24]} />
          <meshStandardMaterial color="#C9A227" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Stem */}
        <mesh position={[0, 0.28, 0]} rotation={[0.15, 0, -0.15]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.54, 12]} />
          <meshStandardMaterial color="#C9A227" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Shade */}
        <mesh position={[0.1, 0.5, 0.08]} rotation={[0.4, 0, -0.5]} castShadow>
          <coneGeometry args={[0.14, 0.2, 24, 1, true]} />
          <meshStandardMaterial color="#C9A227" metalness={0.85} roughness={0.25} side={2} />
        </mesh>
        {/* Warm Lamp Light */}
        <pointLight position={[0.15, 0.42, 0.14]} intensity={5} distance={2.5} color="#FFD27D" />
      </group>

      {/* 5. Coffee Mug */}
      <group position={[-1.32, 0.08, 0.18]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.07, 0.065, 0.16, 20]} />
          <meshStandardMaterial color="#181B20" roughness={0.4} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.072, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.062, 20]} />
          <meshStandardMaterial color="#3B2314" roughness={0.2} />
        </mesh>
        <mesh position={[0.075, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.04, 0.01, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#181B20" roughness={0.4} />
        </mesh>
      </group>

      {/* 6. Notebook & Gold Pen */}
      <group position={[-1.08, 0.015, 0.52]} rotation={[0, 0.18, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.32, 0.03, 0.42]} />
          <meshStandardMaterial color="#181A1E" roughness={0.7} />
        </mesh>
        <mesh position={[0.02, 0.022, 0]} rotation={[0, 0.25, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.008, 0.008, 0.26, 8]} />
          <meshStandardMaterial color="#C9A227" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
};

export default Accessories;
