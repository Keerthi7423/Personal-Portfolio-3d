const Chair = () => {
  return (
    <group position={[0.75, -0.5, 1.05]} rotation={[0, -0.45, 0]}>
      {/* Seat Cushion */}
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.78, 0.1, 0.72]} />
        <meshStandardMaterial color="#141619" roughness={0.55} metalness={0.2} />
      </mesh>
      {/* Red Seat Trim */}
      <mesh position={[0, 0.05, 0.365]}>
        <boxGeometry args={[0.76, 0.03, 0.015]} />
        <meshStandardMaterial color="#D4121A" emissive="#D4121A" emissiveIntensity={0.6} />
      </mesh>

      {/* Backrest */}
      <group position={[0, 0.56, -0.32]} rotation={[-0.12, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.72, 0.96, 0.1]} />
          <meshStandardMaterial color="#141619" roughness={0.5} metalness={0.25} />
        </mesh>
        {/* Red Spine Accent */}
        <mesh position={[0, 0.04, 0.055]}>
          <boxGeometry args={[0.06, 0.78, 0.015]} />
          <meshStandardMaterial color="#D4121A" emissive="#D4121A" emissiveIntensity={0.8} />
        </mesh>
        {/* Headrest Pillow */}
        <mesh position={[0, 0.38, 0.06]} castShadow>
          <boxGeometry args={[0.38, 0.16, 0.06]} />
          <meshStandardMaterial color="#1B1E23" roughness={0.6} />
        </mesh>
      </group>

      {/* Left & Right Armrests */}
      {[-0.42, 0.42].map((x, idx) => (
        <group key={idx} position={[x, 0.22, 0.04]}>
          <mesh position={[0, -0.09, 0]} castShadow>
            <boxGeometry args={[0.05, 0.18, 0.05]} />
            <meshStandardMaterial color="#2B3338" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.02, 0.03]} castShadow>
            <boxGeometry args={[0.09, 0.04, 0.36]} />
            <meshStandardMaterial color="#141619" roughness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Pneumatic Cylinder */}
      <mesh position={[0, -0.25, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.055, 0.52, 16]} />
        <meshStandardMaterial color="#2B3338" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* 5-Star Base */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i * Math.PI * 2) / 5;
        return (
          <group key={i} rotation={[0, angle, 0]} position={[0, -0.52, 0]}>
            <mesh position={[0, 0, 0.24]} rotation={[0.12, 0, 0]} castShadow>
              <boxGeometry args={[0.055, 0.04, 0.46]} />
              <meshStandardMaterial color="#1C2024" metalness={0.8} roughness={0.3} />
            </mesh>
            {/* Caster Wheel */}
            <mesh position={[0, -0.07, 0.44]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.045, 0.045, 0.04, 16]} />
              <meshStandardMaterial color="#0D0F12" roughness={0.4} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export default Chair;
