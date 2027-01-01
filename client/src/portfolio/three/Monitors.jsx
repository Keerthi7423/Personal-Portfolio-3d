import { useMemo } from 'react';
import * as THREE from 'three';
import { Html } from '@react-three/drei';

const createScreenTexture = (type) => {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext('2d');

  // Dark UI base
  ctx.fillStyle = '#0D1014';
  ctx.fillRect(0, 0, 1024, 576);

  // Top window bar
  ctx.fillStyle = '#151920';
  ctx.fillRect(0, 0, 1024, 36);
  ['#FF5F56', '#FFBD2E', '#27C93F'].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(24 + i * 22, 18, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  if (type === 'left') {
    // VS Code Sidebar
    ctx.fillStyle = '#11151B';
    ctx.fillRect(0, 36, 180, 540);
    ctx.fillStyle = '#8B949E';
    ctx.font = '18px monospace';
    ['src/', '  components/', '  three/', '  Hero.jsx', '  Desk.jsx', 'App.jsx'].forEach((t, i) => {
      ctx.fillText(t, 16, 76 + i * 28);
    });

    // Code lines
    const lines = [
      { text: 'export default function Hero() {', color: '#FF6B6B' },
      { text: '  return (', color: '#E6EAEA' },
      { text: '    <section className="hero">', color: '#C9A227' },
      { text: '      <h1>Keerthi Kumar V</h1>', color: '#2EFF8B' },
      { text: '      <p>Frontend Developer</p>', color: '#AAB4BA' },
      { text: '    </section>', color: '#C9A227' },
      { text: '  );', color: '#E6EAEA' },
      { text: '}', color: '#FF6B6B' },
    ];
    ctx.font = '22px monospace';
    lines.forEach((l, i) => {
      ctx.fillStyle = l.color;
      ctx.fillText(l.text, 210, 95 + i * 38);
    });

    // Terminal bottom
    ctx.fillStyle = '#090B0E';
    ctx.fillRect(180, 420, 844, 156);
    ctx.fillStyle = '#2EFF8B';
    ctx.font = '18px monospace';
    ctx.fillText('$ npm run dev  ->  VITE ready in 240ms', 205, 465);
    ctx.fillStyle = '#C9A227';
    ctx.fillText('> Three.js WebGL2 active (60 FPS)', 205, 505);
  }

  if (type === 'center') {
    // KKV Header
    ctx.fillStyle = '#C9A227';
    ctx.font = 'bold 34px serif';
    ctx.fillText('KKV', 44, 92);

    ctx.fillStyle = '#E6EAEA';
    ctx.font = 'bold 42px serif';
    ctx.fillText('KEERTHI KUMAR V', 44, 148);
    ctx.fillStyle = '#FF4D58';
    ctx.font = '600 22px sans-serif';
    ctx.fillText('FRONTEND DEVELOPER • PROJECTS OVERVIEW', 44, 185);

    // 4 Stat Cards
    const cards = [
      { val: '12', label: 'Projects' },
      { val: '4', label: 'In Progress' },
      { val: '7', label: 'Completed' },
      { val: '98%', label: 'Uptime' },
    ];
    cards.forEach((c, i) => {
      const x = 44 + i * 238;
      ctx.fillStyle = '#151B22';
      ctx.fillRect(x, 220, 216, 110);
      ctx.strokeStyle = '#D4121A';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, 220, 216, 110);

      ctx.fillStyle = '#E6EAEA';
      ctx.font = 'bold 38px sans-serif';
      ctx.fillText(c.val, x + 22, 275);
      ctx.fillStyle = '#AAB4BA';
      ctx.font = '18px sans-serif';
      ctx.fillText(c.label, x + 22, 308);
    });

    // Red/Gold Wave Chart
    ctx.strokeStyle = '#FF1E2D';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(44, 490);
    ctx.bezierCurveTo(260, 410, 460, 520, 680, 400);
    ctx.bezierCurveTo(820, 350, 910, 430, 980, 370);
    ctx.stroke();
  }

  if (type === 'right') {
    ctx.fillStyle = '#E6EAEA';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('Modern Web Experiences', 44, 110);
    ctx.fillStyle = '#AAB4BA';
    ctx.font = '20px sans-serif';
    ctx.fillText('UI • Performance • Scalable', 44, 148);

    // 4 Interest / Capability Tiles (Code, Music, Gaming, Web)
    const tiles = [
      { icon: '</>', title: 'Programming' },
      { icon: '♪', title: 'Music' },
      { icon: '◈', title: 'Gaming' },
      { icon: '◎', title: 'Web Dev' },
    ];
    tiles.forEach((t, i) => {
      const x = 44 + (i % 2) * 470;
      const y = 200 + Math.floor(i / 2) * 160;
      ctx.fillStyle = '#151B22';
      ctx.fillRect(x, y, 440, 130);
      ctx.strokeStyle = '#C9A227';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, 440, 130);

      ctx.fillStyle = '#C9A227';
      ctx.font = 'bold 42px monospace';
      ctx.fillText(t.icon, x + 28, y + 78);
      ctx.fillStyle = '#E6EAEA';
      ctx.font = '600 26px sans-serif';
      ctx.fillText(t.title, x + 120, y + 74);
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
};

const MonitorUnit = ({ position, rotation = [0, 0, 0], texture }) => (
  <group position={position} rotation={rotation}>
    {/* Bezel */}
    <mesh castShadow receiveShadow>
      <boxGeometry args={[1.48, 0.86, 0.05]} />
      <meshStandardMaterial color="#0D0F12" metalness={0.8} roughness={0.25} />
    </mesh>
    {/* Glowing Screen */}
    <mesh position={[0, 0, 0.028]}>
      <planeGeometry args={[1.4, 0.78]} />
      <meshBasicMaterial map={texture} />
    </mesh>
    {/* Stand Arm */}
    <mesh position={[0, -0.52, -0.05]} castShadow>
      <boxGeometry args={[0.1, 0.36, 0.08]} />
      <meshStandardMaterial color="#1D2227" metalness={0.85} roughness={0.3} />
    </mesh>
  </group>
);

const Monitors = ({ isPlaying = false, onToggleMusic }) => {
  const leftTex = useMemo(() => createScreenTexture('left'), []);
  const centerTex = useMemo(() => createScreenTexture('center'), []);
  const rightTex = useMemo(() => createScreenTexture('right'), []);

  return (
    <group position={[0, 0.56, -0.45]}>
      <MonitorUnit position={[-1.46, 0, 0.22]} rotation={[0, 0.32, 0]} texture={leftTex} />
      <MonitorUnit position={[0, 0, 0]} rotation={[0, 0, 0]} texture={centerTex} />
      <group
        onClick={(e) => {
          e.stopPropagation();
          onToggleMusic?.();
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        <MonitorUnit position={[1.46, 0, 0.22]} rotation={[0, -0.32, 0]} texture={rightTex} />
        <Html
          position={[1.46, -0.28, 0.28]}
          rotation={[0, -0.32, 0]}
          center
          distanceFactor={4.5}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMusic?.();
            }}
            className="px-3 py-1 rounded-full bg-bg-primary/90 border border-gold/70 text-[10px] font-semibold tracking-wider text-gold hover:bg-gold hover:text-bg-primary transition-colors whitespace-nowrap cursor-pointer shadow-lg"
          >
            {isPlaying ? '⏸ PAUSE MUSIC' : '▶ PLAY MUSIC'}
          </button>
        </Html>
      </group>
    </group>
  );
};

export default Monitors;
