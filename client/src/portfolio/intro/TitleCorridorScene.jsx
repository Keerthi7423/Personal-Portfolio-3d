import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// Pictures shown on the letter walls, in order. Put your face picture first.
// Add as many as you like (6 to 8 is a good range).
export const CORRIDOR_IMAGES = [
  '/intro/comic-me.png',
  '/intro/Person_eyes_looking_forward_0a436e89_2K.png',
  '/intro/Person_adjusting_headphone_8e898d2c_2K.png',
  '/intro/Hands_typing_on_laptop_f5a315db_2K.png',
  '/intro/Hand_slamming_coffee_cup_9e944503_2K.png',
  '/intro/Fists_slamming_cable_plugs_together_f7ba9b48_2K.png',
];

const RED = '#D4121A';
const DURATION = 11000; // camera flight, ms
const HOLD = 2200; // time the finished title stays before onComplete, ms
const { smoothstep, lerp } = THREE.MathUtils;

/* Letter outlines for K V P O R T F L I (Poppins Bold, SIL Open Font License).
   Each contour is [isHole, [x, y, x, y, ...]] in 1000 units per em. */
const CAP = 705;
const GLYPHS = {"K":{"w":697,"c":[[0,[469,0,233,310,233,0,62,0,62,702,233,702,233,394,467,702,668,702,396,358,678,0]]]},"V":{"w":730,"c":[[0,[721,702,472,0,258,0,9,702,191,702,365,172,540,702]]]},"P":{"w":624,"c":[[0,[339,252,233,252,233,0,62,0,62,702,339,702,360,702,379,700,398,698,416,695,434,691,450,686,466,680,481,673,495,665,508,657,520,648,532,638,542,628,552,617,560,605,568,593,575,580,581,567,586,553,590,538,593,523,595,508,597,492,597,476,597,461,595,446,593,432,590,418,586,404,581,390,576,377,569,364,562,352,553,340,544,329,534,319,522,309,510,300,497,291,483,283,468,276,452,269,436,264,418,260,400,256,380,254,360,252]],[1,[423,476,423,486,422,496,420,505,417,513,414,521,410,528,405,535,399,541,393,546,385,551,377,555,369,558,359,561,349,563,338,564,326,564,233,564,233,388,326,388,338,388,349,389,359,391,369,394,377,397,385,401,393,406,399,411,405,417,410,424,414,431,417,439,420,447,422,456,423,466]]]},"O":{"w":786,"c":[[0,[33,353,34,378,36,403,40,427,45,451,52,474,60,496,70,517,82,538,94,558,108,577,123,594,138,611,155,626,173,641,192,654,212,666,233,677,255,686,277,694,299,700,322,706,346,709,370,711,394,712,418,711,442,709,466,706,489,700,511,694,533,686,555,677,576,666,596,654,615,641,632,626,649,611,665,594,680,577,693,558,706,538,717,517,726,496,734,474,741,451,746,427,750,403,752,378,753,353,752,328,750,303,746,279,741,255,734,232,726,210,716,188,705,168,692,147,679,129,664,111,648,94,632,79,614,64,595,51,575,39,554,28,533,19,511,11,489,4,466,-1,442,-4,418,-6,394,-7,370,-6,346,-4,322,-1,299,4,277,11,255,19,233,28,212,39,192,51,173,64,155,79,138,94,123,111,108,129,94,147,82,168,70,188,60,210,52,232,45,255,40,279,36,303,34,328]],[1,[579,353,578,376,576,397,572,417,566,437,559,455,551,471,540,487,528,502,515,515,501,526,486,535,470,543,452,549,434,554,414,556,394,557,373,556,354,554,335,549,318,543,301,536,286,526,272,515,258,502,247,488,236,472,228,455,221,437,215,418,211,398,209,376,208,353,209,330,211,309,215,289,221,269,228,251,236,235,247,219,258,204,272,191,286,180,301,171,318,163,335,157,354,152,373,150,394,149,414,150,434,152,452,157,470,163,486,171,501,180,515,192,528,205,540,220,551,235,559,252,566,270,572,289,576,309,578,331]]]},"R":{"w":652,"c":[[0,[420,0,274,265,233,265,233,0,62,0,62,702,349,702,369,702,389,700,408,698,426,695,443,691,460,686,475,680,490,673,505,665,518,657,530,648,542,639,552,628,562,617,570,606,578,594,585,581,591,568,596,554,600,540,603,526,605,511,607,496,607,481,606,464,605,447,601,431,597,415,592,399,585,384,577,370,568,356,557,343,545,330,533,319,519,309,503,300,487,292,470,284,451,278,613,0]],[1,[233,386,339,386,350,386,361,387,371,389,380,392,389,395,396,399,403,404,410,409,415,415,420,422,424,429,427,437,430,445,432,454,433,464,433,474,433,484,432,493,430,502,427,510,424,517,420,524,415,531,410,537,403,542,396,547,389,551,380,554,371,557,361,559,350,560,339,560,233,560]]]},"T":{"w":591,"c":[[0,[567,702,567,565,381,565,381,0,210,0,210,565,24,565,24,702]]]},"F":{"w":547,"c":[[0,[519,702,519,565,233,565,233,417,447,417,447,284,233,284,233,0,62,0,62,702]]]},"L":{"w":477,"c":[[0,[233,132,457,132,457,0,62,0,62,702,233,702]]]},"I":{"w":295,"c":[[0,[233,702,233,0,62,0,62,702]]]}};

/* ---------- geometry helpers ---------- */

function layoutText(text, capH, { sx = 1, gap = 0.1 } = {}) {
  const s = capH / CAP;
  let cursor = 0;
  const letters = [];
  for (const ch of text) {
    const g = GLYPHS[ch];
    const outers = [];
    const holes = [];
    for (const [isHole, flat] of g.c) {
      const pts = [];
      for (let i = 0; i < flat.length; i += 2) {
        pts.push(new THREE.Vector2(cursor + flat[i] * s * sx, flat[i + 1] * s));
      }
      (isHole ? holes : outers).push(pts);
    }
    letters.push({ outers, holes });
    cursor += g.w * s * sx + gap * capH;
  }
  return letters;
}

function boundsOf(lists) {
  const b = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity };
  lists.flat().forEach((p) => {
    b.minX = Math.min(b.minX, p.x);
    b.maxX = Math.max(b.maxX, p.x);
    b.minY = Math.min(b.minY, p.y);
    b.maxY = Math.max(b.maxY, p.y);
  });
  return b;
}

const shiftPts = (pts, dx, dy) => pts.map((p) => new THREE.Vector2(p.x + dx, p.y + dy));

// x positions where a horizontal line at height y crosses the outline, sorted
function crossings(pts, y) {
  const xs = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    if (a.y <= y !== b.y <= y) xs.push(a.x + ((y - a.y) / (b.y - a.y)) * (b.x - a.x));
  }
  return xs.sort((m, n) => m - n);
}

// A vertical wall that follows an outline from z = 0 up to z = depth.
// u runs along the outline so a picture tile keeps its proportions.
function wallStrip(pts, depth, tile, u0 = 0) {
  const pos = [];
  const uv = [];
  const idx = [];
  let run = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const len = a.distanceTo(b);
    const base = pos.length / 3;
    pos.push(a.x, a.y, 0, b.x, b.y, 0, b.x, b.y, depth, a.x, a.y, depth);
    const ua = u0 + run / tile;
    const ub = u0 + (run + len) / tile;
    uv.push(ua, 0, ub, 0, ub, 1, ua, 1);
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    run += len;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/* Everything is built flat (x, y, with height along z). The scene later lays
   it down so z becomes "up". Returns the pieces plus the numbers the camera needs. */
export function buildTitleGeometry({ capH = 8, sx = 1.35, depth = 5, imageCount = 6, aspect = 16 / 9 } = {}) {
  // KKV: chunky letters, centred on the origin
  const kkv = layoutText('KKV', capH, { sx, gap: 0.16 });
  const kb = boundsOf(kkv.map((l) => l.outers[0]));
  const dx = -(kb.minX + kb.maxX) / 2;
  const dy = -(kb.minY + kb.maxY) / 2;
  const letters = kkv.map((l) => shiftPts(l.outers[0], dx, dy));
  const letterH = kb.maxY - kb.minY;

  // metal plate with the letters cut through it
  const m = capH * 0.32;
  const W = kb.maxX - kb.minX + 2 * m;
  const H = letterH + 2 * m;
  const rect = [
    new THREE.Vector2(-W / 2, -H / 2),
    new THREE.Vector2(W / 2, -H / 2),
    new THREE.Vector2(W / 2, H / 2),
    new THREE.Vector2(-W / 2, H / 2),
  ];
  const plate = new THREE.Shape(rect);
  letters.forEach((p) => plate.holes.push(new THREE.Path(p)));
  const capGeo = new THREE.ShapeGeometry(plate, 1);
  capGeo.translate(0, 0, depth);
  const floorGeo = new THREE.ShapeGeometry(letters.map((p) => new THREE.Shape(p)), 1);

  // walls inside each letter: pictures run along the outline
  const tile = depth * aspect * imageCount;
  const holeWalls = letters.map((p, i) => wallStrip(p, depth, tile, (i * 2) / imageCount));
  const outerWall = wallStrip(rect, depth, 20);

  // PORTFOLIO in solid letters under the plate, as wide as the plate
  const unit = boundsOf(layoutText('PORTFOLIO', 1, { gap: 0.1 }).map((l) => l.outers[0]));
  const subH = W / (unit.maxX - unit.minX);
  const sub = layoutText('PORTFOLIO', subH, { gap: 0.1 });
  const sb = boundsOf(sub.map((l) => l.outers[0]));
  const gapY = capH * 0.28;
  const sdx = -(sb.minX + sb.maxX) / 2;
  const sdy = -H / 2 - gapY - sb.maxY;
  const subShapes = sub.map((l) => {
    const shape = new THREE.Shape(shiftPts(l.outers[0], sdx, sdy));
    l.holes.forEach((h) => shape.holes.push(new THREE.Path(shiftPts(h, sdx, sdy))));
    return shape;
  });
  const subGeo = new THREE.ExtrudeGeometry(subShapes, {
    depth: depth * 0.4,
    curveSegments: 1,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelSegments: 2,
  });

  // the stem of the first K is the corridor the camera flies down
  const first = letters[0];
  const fb = boundsOf([first]);
  const cuts = crossings(first, fb.minY + (fb.maxY - fb.minY) * 0.28);
  const stem = { x0: cuts[0], x1: cuts[1], topY: fb.maxY, botY: fb.minY };

  const minY = sdy + sb.minY;
  const maxY = H / 2;
  return {
    capGeo, floorGeo, holeWalls, outerWall, subGeo, stem, depth,
    compW: W, compH: maxY - minY, centerY: (minY + maxY) / 2,
  };
}

/* ---------- canvas textures ---------- */

function loadImage(src) {
  return new Promise((resolve) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = src;
  });
}

async function buildAtlas(srcs, tileW, tileH) {
  const imgs = await Promise.all(srcs.map(loadImage));
  const canvas = document.createElement('canvas');
  canvas.width = tileW * imgs.length;
  canvas.height = tileH;
  const ctx = canvas.getContext('2d');
  imgs.forEach((im, i) => {
    if (!im) {
      ctx.fillStyle = '#2a0a0c';
      ctx.fillRect(i * tileW, 0, tileW, tileH);
      return;
    }
    const r = Math.max(tileW / im.width, tileH / im.height);
    const w = im.width * r;
    const h = im.height * r;
    ctx.drawImage(im, i * tileW + (tileW - w) / 2, (tileH - h) / 2, w, h);
  });
  return canvas;
}

function brushedBump() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) {
    const v = 90 + Math.random() * 90;
    ctx.fillStyle = `rgba(${v},${v},${v},${0.15 + Math.random() * 0.35})`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 40 + Math.random() * 300, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(0.12, 0.12); // ShapeGeometry uv = world units, so this is one tile per ~8 units
  return t;
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,244,214,1)');
  g.addColorStop(0.35, 'rgba(255,196,84,0.85)');
  g.addColorStop(1, 'rgba(255,150,40,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

// velocity ramps up over the first 10 %, holds, then eases to rest over the last 25 %
function flightProgress(x, a = 0.1, b = 0.25) {
  const v = 1 / (1 - a / 2 - b / 2);
  if (x < a) return (v * x * x) / (2 * a);
  if (x < 1 - b) return v * (a / 2 + (x - a));
  const y = 1 - x;
  return 1 - (v * y * y) / (2 * b);
}

/* ---------- component ---------- */

const TitleCorridorScene = ({ onComplete, images = CORRIDOR_IMAGES }) => {
  const mountRef = useRef(null);
  const topBarRef = useRef(null);
  const bottomBarRef = useRef(null);
  const captionRef = useRef(null);
  const doneRef = useRef(onComplete);
  doneRef.current = onComplete;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;
    let disposed = false;
    let rafId = 0;
    const cleanups = [];

    (async () => {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      container.appendChild(renderer.domElement);
      cleanups.push(() => {
        renderer.dispose();
        renderer.domElement.remove();
      });

      const BLACK = new THREE.Color('#050506');
      const REDC = new THREE.Color(RED);
      const scene = new THREE.Scene();
      scene.background = BLACK.clone();
      scene.fog = new THREE.FogExp2('#050506', 0.05);
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environmentIntensity = 0.55;

      // pictures: one long strip, loaded and uploaded before the first frame
      const tileW = Math.min(768, Math.floor(renderer.capabilities.maxTextureSize / images.length));
      const tileH = Math.round((tileW * 9) / 16);
      const atlasCanvas = await buildAtlas(images, tileW, tileH);
      if (disposed) return;
      const atlas = new THREE.CanvasTexture(atlasCanvas);
      atlas.colorSpace = THREE.SRGBColorSpace;
      atlas.wrapS = THREE.RepeatWrapping;
      atlas.anisotropy = renderer.capabilities.getMaxAnisotropy();

      const T = buildTitleGeometry({ imageCount: images.length, aspect: tileW / tileH });
      const bump = brushedBump();
      const metal = new THREE.MeshStandardMaterial({
        color: 0xb9c1c7, metalness: 1, roughness: 0.34, bumpMap: bump, bumpScale: 0.8, side: THREE.DoubleSide,
      });
      const wallMat = new THREE.MeshBasicMaterial({ map: atlas, side: THREE.DoubleSide });
      const floorMat = new THREE.MeshStandardMaterial({ color: 0x0c0d10, metalness: 0.9, roughness: 0.2 });

      // lay the flat title down: its z becomes world "up", its y becomes world -z
      const group = new THREE.Group();
      group.rotation.x = -Math.PI / 2;
      scene.add(group);
      group.add(new THREE.Mesh(T.capGeo, metal));
      group.add(new THREE.Mesh(T.outerWall, metal));
      group.add(new THREE.Mesh(T.subGeo, metal));
      const floor = new THREE.Mesh(T.floorGeo, floorMat);
      floor.position.z = 0.002;
      group.add(floor);
      T.holeWalls.forEach((g) => group.add(new THREE.Mesh(g, wallMat)));

      // key points of the flight, in world space
      const xs = (T.stem.x0 + T.stem.x1) / 2;
      const zEnd = -T.stem.topY; // far end of the corridor
      const zStart = -(T.stem.botY + 1.1);
      const cz = -T.centerY;

      const glow = new THREE.Mesh(
        new THREE.PlaneGeometry(T.stem.x1 - T.stem.x0 + 0.8, T.depth),
        new THREE.MeshBasicMaterial({
          map: glowTexture(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
        }),
      );
      glow.position.set(xs, T.depth / 2, zEnd + 0.05);
      scene.add(glow);

      const key = new THREE.DirectionalLight(0xffffff, 1.4);
      key.position.set(-12, 30, 20);
      scene.add(key);
      const sweep = new THREE.PointLight(0xfff0d8, 0, 0, 2);
      sweep.position.set(0, 8, cz);
      scene.add(sweep);
      const glowLight = new THREE.PointLight(0xffc457, 80, 14, 2);
      glowLight.position.set(xs, T.depth * 0.5, zEnd + 1.5);
      scene.add(glowLight);

      const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 400);

      // final framing: the whole title from above, tilted back, pulled out until
      // every corner (near and far, perspective included) sits inside the screen
      const elev = THREE.MathUtils.degToRad(62);
      const centerPt = new THREE.Vector3(0, 0, cz);
      const dir = new THREE.Vector3(0, Math.sin(elev), Math.cos(elev));
      const probe = camera.clone();
      const corners = [];
      [-1, 1].forEach((sxn) => {
        corners.push(new THREE.Vector3((sxn * T.compW) / 2, T.depth, cz - T.compH / 2));
        corners.push(new THREE.Vector3((sxn * T.compW) / 2, 0, cz + T.compH / 2));
      });
      let dist = 10;
      for (let i = 0; i < 120; i++) {
        probe.position.copy(centerPt).addScaledVector(dir, dist);
        probe.lookAt(centerPt);
        probe.updateMatrixWorld();
        const worst = Math.max(...corners.map((c) => {
          const v = c.clone().project(probe);
          return Math.max(Math.abs(v.x), Math.abs(v.y));
        }));
        if (worst < 0.86) break;
        dist *= 1.03;
      }
      const center = centerPt.clone();
      const E = centerPt.clone().addScaledVector(dir, dist);
      const A = new THREE.Vector3(xs, 1.1, zStart);
      const B = new THREE.Vector3(xs, 1.3, zEnd + 3.2);
      const C = new THREE.Vector3(xs, T.depth + 0.7, zEnd + 1.2);
      const D = C.clone().lerp(E, 0.5);

      // ONE smooth spline for position and one for where it looks
      const camCurve = new THREE.CatmullRomCurve3([A, B, C, D, E]);
      const lookCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(xs, 1.3, zEnd - 6),
        new THREE.Vector3(xs, 1.8, zEnd - 3),
        new THREE.Vector3(xs, 0, zEnd - 3),
        center.clone(),
        center.clone(),
      ]);

      // where along the flight the camera reaches each key point
      const samples = camCurve.getSpacedPoints(400);
      const uOf = (v) => {
        let best = 0;
        let bd = Infinity;
        samples.forEach((p, i) => {
          const d = p.distanceToSquared(v);
          if (d < bd) { bd = d; best = i; }
        });
        return best / 400;
      };
      const uB = uOf(B);
      const uC = uOf(C);
      const uD = uOf(D);

      let mouseX = 0;
      const onMove = (e) => { mouseX = (e.clientX / window.innerWidth) * 2 - 1; };
      const onResize = () => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (!w || !h) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('resize', onResize);
      cleanups.push(() => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('resize', onResize);
      });

      const frame = (raw) => {
        const u = flightProgress(raw);
        camera.position.copy(camCurve.getPointAt(u));
        camera.lookAt(lookCurve.getPointAt(u));

        // walls start in shadow and light up as the camera rises
        wallMat.color.setScalar(lerp(0.42, 1, smoothstep(u, uB, uD)));
        // black turns to red behind the title
        const reveal = smoothstep(u, uC, uD);
        scene.background.lerpColors(BLACK, REDC, reveal);
        scene.fog.color.copy(scene.background);
        scene.fog.density = lerp(0.05, 0.008, reveal);
        // the far end glows gold, then fades as the picture takes over
        const glowAmt = smoothstep(camera.position.z - glow.position.z, 1.5, 6.5) * (1 - smoothstep(u, uB, uC));
        glow.material.opacity = glowAmt;
        glowLight.intensity = 80 * glowAmt;
        // light sweeps across the metal, then follows the mouse
        sweep.intensity = 700 * smoothstep(u, uC, uD);
        const span = T.compW * 0.55;
        sweep.position.x = raw < 1
          ? lerp(-span, span, smoothstep(u, uC, 1))
          : lerp(sweep.position.x, mouseX * span, 0.06);

        const open = smoothstep(raw, 0.82, 1);
        if (topBarRef.current) topBarRef.current.style.transform = `translateY(${-100 * open}%)`;
        if (bottomBarRef.current) bottomBarRef.current.style.transform = `translateY(${100 * open}%)`;
        if (captionRef.current) captionRef.current.style.opacity = String(smoothstep(raw, 0.94, 1));
        renderer.render(scene, camera);
      };

      frame(0); // compile shaders and upload textures before the clock starts

      let t0 = null;
      const tick = (now) => {
        if (disposed) return;
        if (t0 === null) t0 = now;
        const el = now - t0;
        frame(Math.min(el / DURATION, 1));
        if (el < DURATION + HOLD) rafId = requestAnimationFrame(tick);
        else if (doneRef.current) doneRef.current();
      };
      rafId = requestAnimationFrame(tick);
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      cleanups.forEach((fn) => fn());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const bar = { position: 'absolute', left: 0, right: 0, height: '11%', background: '#000', pointerEvents: 'none' };
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: '#050506', overflow: 'hidden' }}>
      <div ref={mountRef} style={{ position: 'absolute', inset: 0 }} />
      <div
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)',
        }}
      />
      <div ref={topBarRef} style={{ ...bar, top: 0 }} />
      <div ref={bottomBarRef} style={{ ...bar, bottom: 0 }} />
      <div
        ref={captionRef}
        style={{
          position: 'absolute', left: 0, right: 0, bottom: '6%', textAlign: 'center', opacity: 0,
          color: '#f2ece4', fontSize: 15, letterSpacing: '0.5em', pointerEvents: 'none',
        }}
      >
        KEERTHI KUMAR V
      </div>
    </div>
  );
};

export default TitleCorridorScene;