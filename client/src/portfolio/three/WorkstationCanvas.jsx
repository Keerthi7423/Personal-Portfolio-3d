import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, MeshReflectorMaterial, Environment } from '@react-three/drei';

const WorkstationEnvironment = () => {
  return (
    <>
      <color attach="background" args={['#070304']} />
      <fog attach="fog" args={['#070304', 7, 18]} />

      {/* Cinematic Lighting: Warm Gold Key + Deep Red Rim + Cool Fill */}
      <ambientLight intensity={0.25} />
      <spotLight
        position={[0, 6, 4]}
        angle={0.5}
        penumbra={0.7}
        intensity={45}
        color="#FFD699"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-4, 2.2, -2]} intensity={14} color="#D4121A" />
      <pointLight position={[4, 2.2, -2]} intensity={14} color="#D4121A" />
      <pointLight position={[0, 1.4, -3.5]} intensity={10} color="#C9A227" />

      {/* Subtle Studio Reflections */}
      <Environment preset="night" />

      {/* Glossy Black Reflective Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <MeshReflectorMaterial
          blur={[300, 80]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={35}
          roughness={0.25}
          depthScale={1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#09090B"
          metalness={0.8}
          mirror={0.65}
        />
      </mesh>
    </>
  );
};

const WorkstationCanvas = ({ children }) => {
  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 1.8, 6.2], fov: 42 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <WorkstationEnvironment />
          {children}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 3.2}
            maxPolarAngle={Math.PI / 2.15}
            minAzimuthAngle={-Math.PI / 6}
            maxAzimuthAngle={Math.PI / 6}
            target={[0, 0.3, 0]}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default WorkstationCanvas;
