/* ═══════════════════════════════════════════
   JSosCe — Sirkuit OSCE (three.js)
   Denah blueprint: bilik-bilik stase dari garis di atas grid,
   satu "peserta" (cahaya) berkeliling dari stase ke stase.
   Waktu satu stase dipadatkan: 10 menit → beberapa detik,
   dengan tiga bel (mulai, sisa 3 menit, selesai).
   ═══════════════════════════════════════════ */
import * as THREE from 'three';
import type {CircuitStation} from '../data/curricula';

export type SceneTick = {index: number; total: number; timeLeft: number; bells: number; rest: boolean};
export type SceneHover = {index: number; x: number; y: number} | null;
export type SceneView = {shiftX: number; shiftY: number; radius: number; polar: number; focus: number; opacity: number};
type Options = {
  stations: CircuitStation[];
  reducedMotion: boolean;
  onTick?: (t: SceneTick) => void;
  onBell?: (bell: number, index: number) => void;
  onHover?: (h: SceneHover) => void;
};

const MAX = 14;
const STRAIGHT = 6;
const R0 = 2.8;
const PERIM = 2 * STRAIGHT + 2 * Math.PI * R0;
const SEG_A = STRAIGHT / PERIM;
const SEG_B = (Math.PI * R0) / PERIM;
const BOOTH = {w: 1.15, h: 0.95, d: 1.1, dw: 0.42, dh: 0.68};
const STATION_SECONDS = 600;
const DWELL = 4.2;
const TRAVEL = 1.3;

const wrap = (u: number) => ((u % 1) + 1) % 1;
const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt));
const angleLerp = (a: number, b: number, t: number) => { const d = Math.atan2(Math.sin(b - a), Math.cos(b - a)); return a + d * t; };

/** Titik pada jalur stadion (dua garis lurus + dua busur) dengan jarak r dari sumbunya. */
function pathPoint(u: number, r: number) {
  u = wrap(u);
  let x: number, z: number, nx: number, nz: number;
  if (u < SEG_A) { const t = u / SEG_A; x = -STRAIGHT / 2 + t * STRAIGHT; z = -r; nx = 0; nz = -1; }
  else if (u < SEG_A + SEG_B) { const th = -Math.PI / 2 + ((u - SEG_A) / SEG_B) * Math.PI; nx = Math.cos(th); nz = Math.sin(th); x = STRAIGHT / 2 + r * nx; z = r * nz; }
  else if (u < 2 * SEG_A + SEG_B) { const t = (u - SEG_A - SEG_B) / SEG_A; x = STRAIGHT / 2 - t * STRAIGHT; z = r; nx = 0; nz = 1; }
  else { const th = Math.PI / 2 + ((u - 2 * SEG_A - SEG_B) / SEG_B) * Math.PI; nx = Math.cos(th); nz = Math.sin(th); x = -STRAIGHT / 2 + r * nx; z = r * nz; }
  return {x, z, nx, nz};
}

function boothLines(withBed: boolean) {
  const {w, h, d, dw, dh} = BOOTH;
  const X = w / 2, Z = d / 2, p: number[] = [];
  const seg = (a: number[], b: number[]) => p.push(...a, ...b);
  for (const x of [-X, X]) for (const z of [-Z, Z]) seg([x, 0, z], [x, h, z]);
  seg([-X, h, -Z], [X, h, -Z]); seg([-X, 0, -Z], [X, 0, -Z]);
  seg([-X, h, -Z], [-X, h, Z]); seg([-X, 0, -Z], [-X, 0, Z]);
  seg([X, h, -Z], [X, h, Z]); seg([X, 0, -Z], [X, 0, Z]);
  seg([-X, h, Z], [X, h, Z]);
  seg([-X, 0, Z], [-dw / 2, 0, Z]); seg([dw / 2, 0, Z], [X, 0, Z]);
  seg([-dw / 2, 0, Z], [-dw / 2, dh, Z]); seg([dw / 2, 0, Z], [dw / 2, dh, Z]); seg([-dw / 2, dh, Z], [dw / 2, dh, Z]);
  if (withBed) {
    // bed periksa di sisi belakang bilik
    const bx = 0.38, bz0 = -Z + 0.08, bz1 = -Z + 0.42, by = 0.32;
    for (const x of [-bx, bx]) for (const z of [bz0, bz1]) seg([x, 0, z], [x, by, z]);
    seg([-bx, by, bz0], [bx, by, bz0]); seg([-bx, by, bz1], [bx, by, bz1]);
    seg([-bx, by, bz0], [-bx, by, bz1]); seg([bx, by, bz0], [bx, by, bz1]);
    // meja penguji di sudut depan
    seg([X - 0.32, 0.45, Z - 0.42], [X - 0.08, 0.45, Z - 0.42]); seg([X - 0.32, 0.45, Z - 0.18], [X - 0.08, 0.45, Z - 0.18]);
    seg([X - 0.32, 0.45, Z - 0.42], [X - 0.32, 0.45, Z - 0.18]); seg([X - 0.08, 0.45, Z - 0.42], [X - 0.08, 0.45, Z - 0.18]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  return g;
}

function cssColor(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  try { return new THREE.Color(v || fallback); } catch { return new THREE.Color(fallback); }
}

type Booth = {
  group: THREE.Group;
  solid: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>;
  dashed: THREE.LineSegments<THREE.BufferGeometry, THREE.LineDashedMaterial>;
  glass: THREE.Mesh<THREE.BoxGeometry, THREE.MeshBasicMaterial>;
  plate: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  u: number; uTarget: number; show: number; showTarget: number; rest: number; restTarget: number; glow: number; label: string;
};

export class CircuitScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(34, 1, 0.1, 120);
  private root = new THREE.Group();
  private booths: Booth[] = [];
  private gridMat: THREE.ShaderMaterial;
  private pathLine: THREE.LineLoop<THREE.BufferGeometry, THREE.LineDashedMaterial>;
  private token: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private trail: THREE.Line<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private trailPts: THREE.Vector3[] = [];
  private beam: THREE.Mesh<THREE.CylinderGeometry, THREE.ShaderMaterial>;
  private rings: {mesh: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>; t: number; s: number}[] = [];
  private labels = new Map<string, THREE.CanvasTexture>();
  private raycaster = new THREE.Raycaster();
  private ndc = new THREE.Vector2(9, 9);
  private gridStrength = 1;
  private colors = {line: new THREE.Color(), hi: new THREE.Color(), glass: new THREE.Color(), grid: new THREE.Color(), token: new THREE.Color()};

  private stations: CircuitStation[];
  private opts: Options;
  private frame = 0;
  private last = 0;
  private time = 0;
  private running = false;
  private needsRender = true;
  private slowFrames = 0;
  private dpr = Math.min(devicePixelRatio || 1, 1.75);

  // peserta
  private current = 0;
  private phase: 'dwell' | 'travel' = 'dwell';
  private phaseT = 0;
  private bellsRung = 0;
  private tickAcc = 0;
  private hover = -1;
  private highlight = -1;

  // kamera
  private view: SceneView = {shiftX: 0, shiftY: 0, radius: 16, polar: 0.98, focus: 0, opacity: 1};
  private viewTarget: SceneView = {...this.view};
  private az = 0.55;
  private azVel = 0;
  private dragging = false;
  private dragX = 0;
  private pointer = {x: 0, y: 0, sx: 0, sy: 0};
  private focusAz = 0;

  constructor(canvas: HTMLCanvasElement, opts: Options) {
    this.opts = opts;
    this.stations = opts.stations;
    this.renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true, powerPreference: 'high-performance'});
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setPixelRatio(this.dpr);
    this.scene.add(this.root);

    // grid blueprint
    this.gridMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: {uColor: {value: new THREE.Color()}, uOpacity: {value: 1}},
      vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `uniform vec3 uColor; uniform float uOpacity; varying vec3 vW;
        float grid(vec2 p, float c){ vec2 q = p / c; vec2 g = abs(fract(q - 0.5) - 0.5) / fwidth(q); return 1.0 - min(min(g.x, g.y), 1.0); }
        void main(){ float minor = grid(vW.xz, 0.5) * 0.28; float major = grid(vW.xz, 2.5) * 0.75;
          float fade = 1.0 - smoothstep(5.0, 19.0, length(vW.xz));
          float a = max(minor, major) * fade * uOpacity; if (a < 0.003) discard; gl_FragColor = vec4(uColor, a); }`,
    });
    const grid = new THREE.Mesh(new THREE.PlaneGeometry(52, 52), this.gridMat);
    grid.rotation.x = -Math.PI / 2;
    grid.position.y = -0.002;
    this.root.add(grid);

    // jalur peserta (koridor)
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 160; i++) { const p = pathPoint(i / 160, R0 - 0.38); pts.push(new THREE.Vector3(p.x, 0.005, p.z)); }
    this.pathLine = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({transparent: true, dashSize: 0.09, gapSize: 0.11, depthWrite: false}));
    this.pathLine.computeLineDistances();
    this.root.add(this.pathLine);

    // bilik
    const solidGeo = boothLines(true);
    const restGeo = boothLines(false);
    const glassGeo = new THREE.BoxGeometry(BOOTH.w, BOOTH.h, BOOTH.d);
    glassGeo.translate(0, BOOTH.h / 2, 0);
    const plateGeo = new THREE.PlaneGeometry(0.5, 0.25);
    for (let i = 0; i < MAX; i++) {
      const group = new THREE.Group();
      const solid = new THREE.LineSegments(solidGeo, new THREE.LineBasicMaterial({transparent: true, depthWrite: false}));
      const dashed = new THREE.LineSegments(restGeo, new THREE.LineDashedMaterial({transparent: true, depthWrite: false, dashSize: 0.07, gapSize: 0.06}));
      dashed.computeLineDistances();
      const glass = new THREE.Mesh(glassGeo, new THREE.MeshBasicMaterial({transparent: true, depthWrite: false, side: THREE.DoubleSide}));
      glass.userData.index = i;
      const plate = new THREE.Mesh(plateGeo, new THREE.MeshBasicMaterial({transparent: true, depthWrite: false}));
      plate.rotation.x = -Math.PI / 2;
      plate.position.set(0, 0.004, BOOTH.d / 2 + 0.3);
      group.add(solid, dashed, glass, plate);
      this.root.add(group);
      this.booths.push({group, solid, dashed, glass, plate, u: i / MAX, uTarget: i / MAX, show: 0, showTarget: 0, rest: 0, restTarget: 0, glow: 0, label: ''});
    }

    // peserta + jejak
    const tokenGeo = new THREE.BufferGeometry();
    tokenGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0], 3));
    this.token = new THREE.Points(tokenGeo, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: {uColor: {value: new THREE.Color()}, uSize: {value: 60}, uOpacity: {value: 1}, uPulse: {value: 0}},
      vertexShader: `uniform float uSize; uniform float uPulse; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = uSize * (1.0 + uPulse*0.5) * (6.0 / -mv.z); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform vec3 uColor; uniform float uOpacity; void main(){ float d = length(gl_PointCoord - 0.5); float core = smoothstep(0.16, 0.0, d); float halo = smoothstep(0.5, 0.0, d) * 0.45; float a = (core + halo) * uOpacity; if (a < 0.01) discard; gl_FragColor = vec4(uColor * (1.0 + core), a); }`,
    }));
    this.root.add(this.token);
    const TRAIL = 56;
    for (let i = 0; i < TRAIL; i++) this.trailPts.push(new THREE.Vector3());
    const trailGeo = new THREE.BufferGeometry().setFromPoints(this.trailPts);
    trailGeo.setAttribute('alpha', new THREE.Float32BufferAttribute(Array.from({length: TRAIL}, (_, i) => 1 - i / TRAIL), 1));
    this.trail = new THREE.Line(trailGeo, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: {uColor: {value: new THREE.Color()}, uOpacity: {value: 1}},
      vertexShader: `attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 uColor; uniform float uOpacity; varying float vA; void main(){ gl_FragColor = vec4(uColor, vA*vA*0.9*uOpacity); }`,
    }));
    this.root.add(this.trail);

    // sorot cahaya di bilik aktif
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, BOOTH.h, 40, 1, true), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      uniforms: {uColor: {value: new THREE.Color()}, uTime: {value: 0}, uOpacity: {value: 0}},
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 uColor; uniform float uTime; uniform float uOpacity; varying vec2 vUv;
        void main(){ float base = pow(1.0 - vUv.y, 1.6) * 0.32; float band = smoothstep(0.06, 0.0, abs(fract(uTime*0.45) - vUv.y)) * 0.55;
          gl_FragColor = vec4(uColor, (base + band) * uOpacity); }`,
    }));
    this.beam.position.y = BOOTH.h / 2;
    this.root.add(this.beam);

    // cincin bel
    for (let i = 0; i < 5; i++) {
      const mesh = new THREE.Mesh(new THREE.RingGeometry(0.97, 1, 72), new THREE.MeshBasicMaterial({transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0}));
      mesh.rotation.x = -Math.PI / 2; mesh.position.y = 0.01; mesh.visible = false;
      this.root.add(mesh);
      this.rings.push({mesh, t: 1, s: 1});
    }

    this.setTheme();
    this.setStations(opts.stations, true);
    this.resize();
    addEventListener('resize', this.resize);
    document.addEventListener('visibilitychange', this.onVisibility);
    document.fonts?.ready.then(() => { this.labels.forEach(t => t.dispose()); this.labels.clear(); this.applyLabels(); this.needsRender = true; });
  }

  /* ── API ── */
  setStations(stations: CircuitStation[], instant = false) {
    this.stations = stations;
    const n = stations.length;
    this.booths.forEach((b, i) => {
      if (i < n) { b.uTarget = (i + 0.5) / n; b.showTarget = 1; b.restTarget = stations[i].rest ? 1 : 0; b.label = stations[i].no; }
      else { b.showTarget = 0; b.uTarget = b.u; }
      if (instant) { b.u = b.uTarget; b.show = b.showTarget; b.rest = b.restTarget; }
    });
    this.applyLabels();
    this.current = 0; this.phase = 'dwell'; this.phaseT = 0; this.bellsRung = 0;
    this.placeToken(true);
    this.needsRender = true;
  }

  setView(v: SceneView) { this.viewTarget = v; this.needsRender = true; }
  setHighlight(index: number | null) { this.highlight = index ?? -1; this.needsRender = true; }

  setTheme() {
    this.colors.line = cssColor('--scene-line', '#D9B44A');
    this.colors.hi = cssColor('--scene-hi', '#FFE29A');
    this.colors.glass = cssColor('--scene-glass', '#1E3A70');
    this.colors.grid = cssColor('--scene-grid', '#2A4A8A');
    this.colors.token = cssColor('--scene-token', '#FFD36B');
    this.gridMat.uniforms.uColor.value.copy(this.colors.grid);
    this.gridStrength = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--scene-grid-strength')) || 1;
    this.pathLine.material.color.copy(this.colors.line);
    (this.token.material.uniforms.uColor.value as THREE.Color).copy(this.colors.token);
    (this.trail.material.uniforms.uColor.value as THREE.Color).copy(this.colors.token);
    (this.beam.material.uniforms.uColor.value as THREE.Color).copy(this.colors.token);
    this.rings.forEach(r => r.mesh.material.color.copy(this.colors.token));
    this.labels.forEach(t => t.dispose()); this.labels.clear();
    this.applyLabels();
    this.needsRender = true;
  }

  /** Bunyikan bel di bilik tertentu (atau bilik yang sedang di-hover / aktif). */
  ring(index?: number) {
    const i = index ?? (this.hover >= 0 ? this.hover : this.current);
    const b = this.booths[i];
    if (!b) return;
    const door = pathPoint(b.u, R0);
    this.spawnRing(door.x, door.z, 1.6);
    b.glow = 1;
    this.opts.onBell?.(0, i);
    this.needsRender = true;
  }

  pointerMove(clientX: number, clientY: number, hoverEnabled: boolean) {
    this.pointer.x = (clientX / innerWidth) * 2 - 1;
    this.pointer.y = -(clientY / innerHeight) * 2 + 1;
    if (this.dragging) { this.azVel = (clientX - this.dragX) * -0.004; this.az += this.azVel; this.dragX = clientX; }
    if (hoverEnabled) {
      const rect = this.renderer.domElement.getBoundingClientRect();
      this.ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    } else this.ndc.set(9, 9);
    this.needsRender = true;
  }
  pointerLeave() { this.ndc.set(9, 9); this.setHover(-1); }
  dragStart(clientX: number) { this.dragging = true; this.dragX = clientX; this.azVel = 0; }
  dragEnd() { this.dragging = false; }

  start() { if (this.running) return; this.running = true; this.last = performance.now(); this.frame = requestAnimationFrame(this.loop); }
  stop() { this.running = false; cancelAnimationFrame(this.frame); }

  dispose() {
    this.stop();
    removeEventListener('resize', this.resize);
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.labels.forEach(t => t.dispose());
    this.scene.traverse(o => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach(x => x.dispose());
    });
    this.renderer.dispose();
  }

  /* ── Internal ── */
  private onVisibility = () => { if (document.hidden) this.stop(); else this.start(); };

  private resize = () => {
    const w = innerWidth, h = innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.needsRender = true;
  };

  private label(text: string, rest: boolean) {
    const key = `${text}|${rest}`;
    let tex = this.labels.get(key);
    if (tex) return tex;
    const c = document.createElement('canvas');
    c.width = 256; c.height = 128;
    const x = c.getContext('2d')!;
    const col = '#' + this.colors.line.getHexString();
    x.strokeStyle = col; x.lineWidth = 4;
    if (rest) x.setLineDash([12, 10]);
    x.strokeRect(6, 6, 244, 116);
    x.setLineDash([]);
    x.fillStyle = col;
    x.font = "600 64px 'IBM Plex Mono', ui-monospace, monospace";
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(text, 128, 68);
    tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    this.labels.set(key, tex);
    return tex;
  }

  private applyLabels() {
    this.booths.forEach(b => { if (b.label) { b.plate.material.map = this.label(b.label, b.restTarget > 0.5); b.plate.material.needsUpdate = true; } });
  }

  private placeToken(reset = false) {
    const n = this.stations.length;
    const from = this.booths[this.current % n].u;
    const to = this.booths[(this.current + 1) % n].u;
    let u = from;
    if (this.phase === 'travel') {
      let d = wrap(to - from);
      if (d === 0) d = 1;
      const t = Math.min(1, this.phaseT / TRAVEL);
      u = from + d * (t * t * (3 - 2 * t));
    }
    const p = pathPoint(u, R0 - 0.38);
    const pos = this.token.geometry.attributes.position as THREE.BufferAttribute;
    pos.setXYZ(0, p.x, 0.12, p.z);
    pos.needsUpdate = true;
    if (reset) this.trailPts.forEach(v => v.set(p.x, 0.05, p.z));
  }

  private spawnRing(x: number, z: number, s: number) {
    const r = this.rings.find(q => q.t >= 1) || this.rings[0];
    r.t = 0; r.s = s; r.mesh.position.set(x, 0.01, z); r.mesh.visible = true;
  }

  private setHover(i: number, force = false) {
    if (i === this.hover && !force) return;
    this.hover = i;
    if (i < 0) { this.opts.onHover?.(null); return; }
    const b = this.booths[i];
    const v = new THREE.Vector3(0, BOOTH.h + 0.25, 0).applyMatrix4(b.group.matrixWorld).project(this.camera);
    this.opts.onHover?.({index: i, x: (v.x * 0.5 + 0.5) * innerWidth, y: (-v.y * 0.5 + 0.5) * innerHeight});
  }

  private advance(dt: number) {
    const n = this.stations.length;
    const rest = !!this.stations[this.current % n]?.rest;
    this.phaseT += dt;
    if (this.phase === 'dwell') {
      const left = Math.max(0, STATION_SECONDS * (1 - this.phaseT / DWELL));
      const b = this.booths[this.current % n];
      const door = pathPoint(b.u, R0);
      if (!rest) {
        if (this.bellsRung === 0) { this.bellsRung = 1; this.spawnRing(door.x, door.z, 1.2); this.opts.onBell?.(1, this.current); }
        if (this.bellsRung === 1 && left <= 180) { this.bellsRung = 2; this.spawnRing(door.x, door.z, 1.0); this.opts.onBell?.(2, this.current); }
      }
      if (this.phaseT >= DWELL) {
        if (!rest) { this.bellsRung = 3; this.spawnRing(door.x, door.z, 1.9); this.opts.onBell?.(3, this.current); }
        this.phase = 'travel'; this.phaseT = 0;
      }
    } else if (this.phaseT >= TRAVEL) {
      this.current = (this.current + 1) % n; this.phase = 'dwell'; this.phaseT = 0; this.bellsRung = 0;
    }
    this.placeToken();
  }

  private loop = (now: number) => {
    if (!this.running) return;
    this.frame = requestAnimationFrame(this.loop);
    const dt = Math.max(0, Math.min(0.05, (now - this.last) / 1000));
    this.last = now;
    const rm = this.opts.reducedMotion;

    // performa adaptif
    if (dt > 0.026) this.slowFrames++; else this.slowFrames = Math.max(0, this.slowFrames - 1);
    if (this.slowFrames > 50 && this.dpr > 1) { this.dpr = 1; this.renderer.setPixelRatio(1); this.resize(); this.slowFrames = 0; }

    const V = this.view, T = this.viewTarget, k = rm ? 1e3 : 3.2;
    (Object.keys(V) as (keyof SceneView)[]).forEach(key => { V[key] = damp(V[key], T[key], k, dt); });
    const animating = !rm;
    if (animating) this.time += dt;

    // peserta berhenti ketika kamera masuk ke dalam bilik
    if (animating) this.advance(dt * (1 - Math.min(1, V.focus * 1.4)));

    const n = this.stations.length;
    let moving = false;
    this.booths.forEach((b, i) => {
      const du = Math.atan2(Math.sin((b.uTarget - b.u) * Math.PI * 2), Math.cos((b.uTarget - b.u) * Math.PI * 2)) / (Math.PI * 2);
      if (Math.abs(du) > 1e-4 || Math.abs(b.showTarget - b.show) > 1e-3 || Math.abs(b.restTarget - b.rest) > 1e-3) moving = true;
      b.u = wrap(b.u + du * (rm ? 1 : 1 - Math.exp(-5 * dt)));
      b.show = damp(b.show, b.showTarget, rm ? 1e3 : 5, dt);
      b.rest = damp(b.rest, b.restTarget, rm ? 1e3 : 5, dt);
      b.glow = Math.max(0, b.glow - dt * 1.4);
      const p = pathPoint(b.u, R0 + BOOTH.d / 2 + 0.06);
      b.group.position.set(p.x, 0, p.z);
      b.group.rotation.y = Math.atan2(-p.nx, -p.nz);
      b.group.scale.set(1, Math.max(0.001, b.show), 1);
      const active = i === this.current % n && i < n;
      const lit = Math.max(active ? 1 : 0, b.glow, i === this.hover ? 0.85 : 0, i === this.highlight ? 1 : 0);
      const col = this.colors.line.clone().lerp(this.colors.hi, lit * 0.6);
      const base = (0.55 + lit * 0.45) * b.show * V.opacity;
      b.solid.material.color.copy(col); b.solid.material.opacity = base * (1 - b.rest);
      b.dashed.material.color.copy(col); b.dashed.material.opacity = base * b.rest * 0.85;
      b.glass.material.color.copy(this.colors.glass).lerp(this.colors.hi, lit * 0.25);
      b.glass.material.opacity = (0.07 + lit * 0.1) * b.show * V.opacity;
      b.plate.material.opacity = (0.55 + lit * 0.45) * b.show * V.opacity;
      b.solid.visible = b.rest < 0.99; b.dashed.visible = b.rest > 0.01;
      if (i === this.current % n && i < n && this.phase === 'dwell') {
        this.beam.position.x = b.group.position.x; this.beam.position.z = b.group.position.z;
        this.focusAz = Math.atan2(-p.nx, -p.nz);
      }
    });
    if (moving) this.needsRender = true;

    // jejak peserta
    const tp = this.token.geometry.attributes.position as THREE.BufferAttribute;
    if (animating) {
      for (let i = this.trailPts.length - 1; i > 0; i--) this.trailPts[i].copy(this.trailPts[i - 1]);
      this.trailPts[0].set(tp.getX(0), 0.05, tp.getZ(0));
      const tg = this.trail.geometry.attributes.position as THREE.BufferAttribute;
      this.trailPts.forEach((v, i) => tg.setXYZ(i, v.x, v.y, v.z));
      tg.needsUpdate = true;
    }
    const restNow = !!this.stations[this.current % n]?.rest;
    const pulse = rm ? 0 : Math.max(0, Math.sin(this.time * 7.5)) ** 8;
    this.token.material.uniforms.uPulse.value = this.phase === 'dwell' ? pulse : 0;
    this.token.material.uniforms.uOpacity.value = V.opacity;
    this.trail.material.uniforms.uOpacity.value = V.opacity;
    const beamTarget = this.phase === 'dwell' && !restNow ? 1 : 0;
    const bm = this.beam.material.uniforms;
    bm.uOpacity.value = damp(bm.uOpacity.value, beamTarget * V.opacity, rm ? 1e3 : 6, dt);
    bm.uTime.value = this.time;
    this.gridMat.uniforms.uOpacity.value = V.opacity * this.gridStrength;
    this.pathLine.material.opacity = 0.35 * V.opacity;

    this.rings.forEach(r => {
      if (r.t >= 1) { r.mesh.visible = false; return; }
      r.t = Math.min(1, r.t + dt / 1.5);
      const e = 1 - (1 - r.t) ** 3;
      r.mesh.scale.setScalar(0.15 + e * r.s);
      r.mesh.material.opacity = (1 - r.t) * 0.9 * V.opacity;
      this.needsRender = true;
    });

    // kamera
    if (!this.dragging) { this.azVel *= Math.exp(-3 * dt); this.az += this.azVel; }
    if (animating) this.az += dt * 0.045 * (1 - V.focus);
    this.pointer.sx = damp(this.pointer.sx, this.pointer.x, 2.5, dt);
    this.pointer.sy = damp(this.pointer.sy, this.pointer.y, 2.5, dt);
    const az = angleLerp(this.az + this.pointer.sx * 0.22, this.focusAz, Math.min(1, V.focus));
    const polar = V.polar - this.pointer.sy * 0.06;
    const active = this.booths[this.current % n];
    const target = new THREE.Vector3(active.group.position.x * V.focus, 0.35 * V.focus, active.group.position.z * V.focus);
    // layar portrait butuh kamera lebih jauh agar sirkuit muat secara horizontal
    const aspect = this.camera.aspect;
    const radius = V.radius * (aspect < 1 ? Math.pow(1 / aspect, 0.95 * (1 - V.focus * 0.6)) : 1);
    this.camera.position.set(
      target.x + Math.sin(polar) * Math.sin(az) * radius,
      target.y + Math.cos(polar) * radius,
      target.z + Math.sin(polar) * Math.cos(az) * radius,
    );
    this.camera.lookAt(target);
    const w = innerWidth, h = innerHeight;
    this.camera.setViewOffset(w, h, -V.shiftX * w, -V.shiftY * h, w, h);

    // hover
    this.root.updateMatrixWorld();
    if (this.ndc.x < 2) {
      this.raycaster.setFromCamera(this.ndc, this.camera);
      const hit = this.raycaster.intersectObjects(this.booths.slice(0, n).map(b => b.glass), false)[0];
      this.setHover(hit ? (hit.object.userData.index as number) : -1);
    }

    // laporan HUD (~10x per detik)
    this.tickAcc += dt;
    if (this.tickAcc > (rm ? 0.5 : 0.1)) {
      this.tickAcc = 0;
      if (this.hover >= 0) this.setHover(this.hover, true);
      const left = this.phase === 'dwell' ? Math.max(0, STATION_SECONDS * (1 - this.phaseT / DWELL)) : 0;
      this.opts.onTick?.({index: this.current % n, total: n, timeLeft: rm ? STATION_SECONDS : left, bells: this.bellsRung, rest: restNow});
    }

    if (animating || this.needsRender || this.dragging || Math.abs(this.azVel) > 1e-4) {
      this.renderer.render(this.scene, this.camera);
      this.needsRender = false;
    }
  };
}

export function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}
