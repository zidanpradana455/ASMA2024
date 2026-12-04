/* JSosCe: taman sirkuit OSCE (three.js).
   Tiap stase adalah rumah kaca kecil berisi tanaman (foto asli).
   Disentuh kursor: atap terbuka dan bunganya melompat keluar. */
import * as THREE from 'three';
import anggrek from '../assets/bunga/taman-anggrek.webp';
import eukaliptus from '../assets/bunga/taman-eukaliptus.webp';
import hortensia from '../assets/bunga/taman-hortensia.webp';
import kosmos from '../assets/bunga/taman-kosmos.webp';
import kosmos2 from '../assets/bunga/taman-kosmos2.webp';
import lavender from '../assets/bunga/taman-lavender.webp';
import matahari from '../assets/bunga/taman-matahari.webp';
import monstera from '../assets/bunga/taman-monstera.webp';
import pakis from '../assets/bunga/taman-pakis.webp';
import palem from '../assets/bunga/taman-palem.webp';
import poppy from '../assets/bunga/taman-poppy.webp';
import tulip from '../assets/bunga/taman-tulip.webp';

export type TamanHover = {index: number; x: number; y: number} | null;
type Options = {plants: ImageBitmap[]; reducedMotion: boolean; onHover?: (h: TamanHover) => void; onPick?: (index: number) => void};

const MAX = 14, W = 0.98, D = 0.98, H = 0.62, RIDGE = 0.96, SLAB = 0.07;
// Tinggi tiap jenis tanaman di dalam rumah kaca
const jenis = {
  tulip: [tulip, 1.62], kosmos: [kosmos, 1.22], poppy: [poppy, 1.62], lavender: [lavender, 1.22], kosmos2: [kosmos2, 1.62], palem: [palem, 1.62],
  hortensia: [hortensia, 1.42], eukaliptus: [eukaliptus, 1.62], anggrek: [anggrek, 1.3], matahari: [matahari, 1.4], monstera: [monstera, 1.12], pakis: [pakis, 1.25],
} as const;
type Jenis = keyof typeof jenis;
const namaJenis = Object.keys(jenis) as Jenis[];
/** Isi tiap rumah kaca: [utama, pendamping, semak]. Yang bersebelahan dibuat berbeda. */
const isiRumah: [Jenis, Jenis, Jenis][] = [
  ['tulip', 'poppy', 'pakis'], ['matahari', 'lavender', 'monstera'], ['anggrek', 'eukaliptus', 'pakis'], ['kosmos', 'hortensia', 'lavender'],
  ['palem', 'anggrek', 'monstera'], ['poppy', 'kosmos2', 'pakis'], ['hortensia', 'eukaliptus', 'lavender'], ['matahari', 'kosmos', 'pakis'],
  ['eukaliptus', 'tulip', 'monstera'], ['kosmos2', 'lavender', 'pakis'], ['anggrek', 'palem', 'kosmos'], ['tulip', 'hortensia', 'monstera'],
  ['poppy', 'matahari', 'lavender'], ['hortensia', 'palem', 'kosmos'],
];
const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt));
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Rangka rumah: balok tipis yang digabung jadi satu geometri. */
function frame(lines: [number[], number[]][], t: number) {
  const pos: number[] = [], nor: number[] = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  for (const [a, b] of lines) {
    const A = new THREE.Vector3(...(a as [number, number, number])), B = new THREE.Vector3(...(b as [number, number, number]));
    const dir = B.clone().sub(A), len = dir.length();
    const g = new THREE.BoxGeometry(t, len + t, t).toNonIndexed();
    q.setFromUnitVectors(up, dir.normalize());
    m.compose(A.add(B).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1));
    g.applyMatrix4(m);
    pos.push(...(g.attributes.position.array as Float32Array)); nor.push(...(g.attributes.normal.array as Float32Array));
    g.dispose();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return g;
}
function quads(list: number[][][]) {
  const pos: number[] = [], uv: number[] = [];
  for (const q of list) {
    const U = [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (const i of [0, 1, 2, 0, 2, 3]) { const k = Math.min(i, q.length - 1); pos.push(...q[k]); uv.push(...U[i]); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}

const PREMUL = {transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation} as const;

const glassMat = (a: number, side: THREE.Side) => new THREE.ShaderMaterial({
  ...PREMUL, side, uniforms: {uA: {value: a}, uShow: {value: 1}, uGlow: {value: 0}},
  vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform float uA,uShow,uGlow; varying vec2 vUv; varying vec3 vN,vV;
    void main(){ float f=pow(1.-abs(dot(normalize(vN),vV)),2.); float s=vUv.x*.7+vUv.y; float shine=smoothstep(.62,.7,s)*smoothstep(.98,.86,s);
      vec3 c=mix(vec3(.84,.915,.875),vec3(1.),shine*.85+.25*vUv.y); float a=clamp(uA*(.75+.7*f)+shine*.22-.06*uGlow,0.,1.)*uShow; gl_FragColor=vec4(c*a,a); }`,
});
const solidMat = (c: string, hi = '#1C5B41') => new THREE.ShaderMaterial({
  ...PREMUL, uniforms: {uC: {value: new THREE.Color().setStyle(c, THREE.LinearSRGBColorSpace)}, uHi: {value: new THREE.Color().setStyle(hi, THREE.LinearSRGBColorSpace)}, uShow: {value: 1}, uGlow: {value: 0}},
  vertexShader: `varying vec3 vN; void main(){ vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 uC,uHi; uniform float uShow,uGlow; varying vec3 vN; void main(){ float l=.9+.14*dot(normalize(vN),normalize(vec3(.4,.8,.45))); vec3 c=mix(uC*l,uHi,uGlow*.75); gl_FragColor=vec4(min(c,1.)*uShow,uShow); }`,
});
const plantMat = () => new THREE.ShaderMaterial({
  ...PREMUL, side: THREE.DoubleSide,
  uniforms: {map: {value: null}, uAspect: {value: 1}, uShow: {value: 1}, uWall: {value: H}, uSoft: {value: 1}, uSway: {value: 0}},
  vertexShader: `uniform float uSway; varying vec2 vUv; varying float vY; void main(){ vUv=uv; vec3 p=position; p.x+=uSway*uv.y*uv.y; vec4 w=modelMatrix*vec4(p,1.); vY=w.y; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `uniform sampler2D map; uniform float uAspect,uShow,uWall,uSoft; varying vec2 vUv; varying float vY;
    vec4 blur(float r){ float h=float(textureSize(map,0).y); float lod=max(0.,log2(max(r*h,1.))-.6); vec4 c=textureLod(map,vUv,lod)*.2;
      for(int i=0;i<8;i++){ float a=float(i)*.7854; c+=textureLod(map,vUv+vec2(cos(a)/uAspect,sin(a))*r,lod)*.1; } return c; }
    void main(){ float inside=smoothstep(uWall+.03,uWall-.03,vY); float r=mix(.007*uSoft,.019,inside); vec4 c=r<.002?texture2D(map,vUv):blur(r);
      c.rgb=mix(c.rgb,vec3(c.a),.05*inside); c*=mix(1.,.92,inside)*uShow*smoothstep(0.,.1,vUv.y); gl_FragColor=c; }`,
});

type House = {
  g: THREE.Group; back: THREE.Mesh; front: THREE.Mesh; bars: THREE.Mesh; slab: THREE.Mesh; moss: THREE.Mesh; shade: THREE.Mesh; roofs: THREE.Group[]; hit: THREE.Mesh;
  plants: {m: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>; s: number; x: number; delay: number; b: number; v: number}[];
  ang: number; angT: number; show: number; showT: number; open: number; openV: number; glow: number; until: number; from: number; mats: THREE.ShaderMaterial[];
};

/** Memuat foto tanaman untuk adegan. */
export const loadPlants = () => Promise.all(namaJenis.map(async n =>
  createImageBitmap(await (await fetch(jenis[n][0])).blob(), {imageOrientation: 'flipY', premultiplyAlpha: 'premultiply'})));

export class TamanScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private cam = new THREE.PerspectiveCamera(26, 1, 0.1, 80);
  private houses: House[] = [];
  private textures: THREE.Texture[];
  private ray = new THREE.Raycaster();
  private ndc = new THREE.Vector2(9, 9);
  private count = 14; private R = 3.35; private RT = 3.35; private S = 1.27; private ST = 1.27;
  private az = 0.35; private vel = 0; private px = 0; private py = 0; private sx = 0; private sy = 0;
  private drag = false; private moved = 0; private lastX = 0; private hover = -1; private pre = -1; private inside = false;
  private t = 0; private next = 4.2; private turn = 0; private last = 0; private raf = 0; private onScreen = true;
  private io: IntersectionObserver; private ro: ResizeObserver;

  constructor(private canvas: HTMLCanvasElement, private o: Options) {
    this.renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true});
    this.renderer.setClearColor(0, 0);
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.textures = o.plants.map(b => {
      const t = new THREE.Texture(b as unknown as HTMLImageElement);
      t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true;
      return t;
    });
    this.build();
    this.setCount(14, true);
    canvas.addEventListener('pointermove', this.move); canvas.addEventListener('pointerdown', this.down);
    canvas.addEventListener('pointerleave', this.leave); addEventListener('pointerup', this.up); addEventListener('pointercancel', this.cancel);
    document.addEventListener('visibilitychange', this.wake);
    this.io = new IntersectionObserver(e => { this.onScreen = e[0].isIntersecting; this.wake(); }); this.io.observe(canvas);
    this.ro = new ResizeObserver(() => { this.resize(); this.draw(0); }); this.ro.observe(canvas);
    this.resize(); this.wake();
  }

  private build() {
    const x = W / 2, z = D / 2, y = H, r = RIDGE;
    const walls = [[[-x, 0, z], [x, 0, z], [x, y, z], [-x, y, z]], [[x, 0, z], [x, 0, -z], [x, y, -z], [x, y, z]], [[x, 0, -z], [-x, 0, -z], [-x, y, -z], [x, y, -z]], [[-x, 0, -z], [-x, 0, z], [-x, y, z], [-x, y, -z]], [[-x, y, z], [x, y, z], [0, r, z]], [[x, y, -z], [-x, y, -z], [0, r, -z]]];
    const wallG = quads(walls);
    const L: [number[], number[]][] = [];
    for (const a of [-x, x]) { for (const b of [-z, z]) L.push([[a, 0, b], [a, y, b]]); L.push([[a, y, -z], [a, y, z]]); }
    for (const b of [-z, z]) L.push([[-x, y, b], [0, r, b]], [[x, y, b], [0, r, b]], [[-x, y, b], [x, y, b]], [[0, 0, b], [0, y, b]]);
    const barG = frame(L, 0.022);
    const slabG = new THREE.BoxGeometry(W + 0.12, SLAB, D + 0.12); slabG.translate(0, -SLAB / 2, 0);
    const mossG = new THREE.BoxGeometry(W - 0.1, 0.07, D - 0.1, 14, 1, 14); mossG.translate(0, 0.035, 0);
    const mossM = new THREE.ShaderMaterial({...PREMUL, uniforms: {uShow: {value: 1}}, vertexShader: `varying vec3 vP; void main(){ vP=position; vec3 p=position; if(p.y>.04) p.y+=.025*sin(p.x*17.+p.z*9.)*cos(p.z*15.-p.x*5.); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`, fragmentShader: `uniform float uShow; varying vec3 vP; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} void main(){ float n=h(floor(vP.xz*46.))*.5+h(floor(vP.xz*21.))*.5; vec3 c=mix(vec3(.47,.64,.5),vec3(.69,.81,.66),n*.7+.3*smoothstep(0.,.09,vP.y)); gl_FragColor=vec4(c*uShow,uShow); }`});
    const len = Math.hypot(x, r - y);
    const roofG = quads([[[0, 0, z], [0, 0, -z], [len, 0, -z], [len, 0, z]]]);
    const roofB = frame([[[0, 0, -z], [len, 0, -z]], [[0, 0, z], [len, 0, z]], [[len, 0, -z], [len, 0, z]], [[0, 0, 0], [len, 0, 0]]], 0.018);
    const shadeG = new THREE.PlaneGeometry(2.3, 2.3); shadeG.rotateX(-Math.PI / 2);
    const hitG = new THREE.BoxGeometry(W + 0.2, 1.35, D + 0.2); hitG.translate(0, 0.6, 0);
    const plane = new THREE.PlaneGeometry(1, 1); plane.translate(0, 0.5, 0);
    for (let i = 0; i < MAX; i++) {
      const g = new THREE.Group();
      const mb = glassMat(0.3, THREE.BackSide), mf = glassMat(0.12, THREE.FrontSide), bar = solidMat('#8DB29F'), sl = solidMat('#F1F6F3', '#C9DFD2'), rg = glassMat(0.17, THREE.DoubleSide);
      const shadeM = new THREE.ShaderMaterial({...PREMUL, uniforms: {uShow: {value: 1}}, vertexShader: `varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `uniform float uShow; varying vec2 vUv; void main(){ vec2 p=abs(vUv-.5)*2.; float d=length(max(p-.36,0.)); float a=smoothstep(.55,0.,d); a=a*a*.2*uShow; gl_FragColor=vec4(vec3(.12,.3,.21)*a,a);} `});
      const back = new THREE.Mesh(wallG, mb), front = new THREE.Mesh(wallG, mf), bars = new THREE.Mesh(barG, bar), slab = new THREE.Mesh(slabG, sl), shade = new THREE.Mesh(shadeG, shadeM), moss = new THREE.Mesh(mossG, mossM.clone());
      shade.position.y = -SLAB - 0.002;
      const hit = new THREE.Mesh(hitG, new THREE.MeshBasicMaterial()); hit.layers.set(1); hit.userData.i = i;
      const roofs = [-1, 1].map(s => {
        const p = new THREE.Group(); p.position.set(s * x, y, 0); p.add(new THREE.Mesh(roofG, rg), new THREE.Mesh(roofB, bar)); g.add(p); return p;
      });
      g.add(shade, slab, moss, back, bars, front, hit);
      this.scene.add(g);
      const sisi = i % 2 ? 1 : -1;
      const plants = isiRumah[i].map((n, k) => {
        const tex = this.textures[namaJenis.indexOf(n)], img = tex.image as {width: number; height: number}, m = new THREE.Mesh(plane, plantMat());
        m.material.uniforms.map.value = tex; m.material.uniforms.uAspect.value = img.width / img.height;
        this.scene.add(m);
        return {m, s: jenis[n][1] * [1, 0.74, 0.56][k], x: sisi * [-0.06, 0.27, -0.3][k], delay: k * 0.09, b: 0, v: 0};
      });
      this.houses.push({g, back, front, bars, slab, moss, shade, roofs, hit, plants, ang: 0, angT: 0, show: 0, showT: 0, open: 0, openV: 0, glow: 0, until: 0, from: 0, mats: [mb, mf, bar, sl, rg, shadeM, moss.material as THREE.ShaderMaterial]});
    }
    this.ray.layers.set(1);
  }

  /** Ganti jumlah rumah kaca sesuai OSCE yang dipilih, lalu mekarkan bergiliran. */
  setCount(n: number, instant = false) {
    if (n === this.count && !instant) return;
    this.count = n;
    this.RT = n > 10 ? 3.35 : n > 5 ? 2.75 : 2.3; this.ST = n > 10 ? 1.27 : n > 5 ? 1.5 : 1.75;
    this.houses.forEach((h, i) => { h.showT = i < n ? 1 : 0; h.angT = (Math.min(i, n) / n) * Math.PI * 2; if (instant) { h.show = h.showT; h.ang = h.angT; } });
    if (instant) { this.R = this.RT; this.S = this.ST; }
    this.wave();
  }
  wave() {
    if (this.o.reducedMotion) return;
    this.houses.forEach((h, i) => { if (i < this.count) { h.from = this.t + 0.25 + i * (1.1 / this.count); h.until = h.from + 1.7; } });
    this.wake();
  }
  dispose() {
    cancelAnimationFrame(this.raf); this.io.disconnect(); this.ro.disconnect();
    removeEventListener('pointerup', this.up); removeEventListener('pointercancel', this.cancel); document.removeEventListener('visibilitychange', this.wake);
    const c = this.canvas;
    c.removeEventListener('pointermove', this.move); c.removeEventListener('pointerdown', this.down); c.removeEventListener('pointerleave', this.leave);
    this.textures.forEach(t => t.dispose()); this.renderer.dispose();
  }

  private at(e: PointerEvent) { const r = this.canvas.getBoundingClientRect(); this.px = ((e.clientX - r.left) / r.width) * 2 - 1; this.py = 1 - ((e.clientY - r.top) / r.height) * 2; this.ndc.set(this.px, this.py); }
  private move = (e: PointerEvent) => {
    this.inside = true; this.at(e);
    if (this.drag) { const d = e.clientX - this.lastX; this.lastX = e.clientX; this.moved += Math.abs(d); this.az -= d * 0.006; this.vel = -d * 0.2; }
  };
  private down = (e: PointerEvent) => { this.drag = true; this.moved = 0; this.pre = this.hover; this.lastX = e.clientX; this.inside = true; this.at(e); };
  private up = () => { if (this.drag && this.moved < 6 && this.hover >= 0 && this.pre === this.hover) this.o.onPick?.(this.hover); this.drag = false; };
  private cancel = () => { this.drag = false; this.inside = false; };
  private leave = (e: PointerEvent) => { if (e.pointerType === 'touch') return; this.inside = false; this.ndc.set(9, 9); this.px = this.py = 0; };
  private wake = () => { cancelAnimationFrame(this.raf); if (this.onScreen && !document.hidden) { this.last = 0; this.raf = requestAnimationFrame(this.loop); } };
  private resize() {
    const w = this.canvas.clientWidth || 1, h = this.canvas.clientHeight || 1;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); this.renderer.setSize(w, h, false);
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
  }
  private loop = (now: number) => { const dt = this.last ? Math.min((now - this.last) / 1000, 0.05) : 0.016; this.last = now; this.draw(dt); this.raf = requestAnimationFrame(this.loop); };

  private draw(dt: number) {
    this.t += dt;
    const still = this.o.reducedMotion;
    if (!this.drag) { this.az += this.vel * dt; this.vel = damp(this.vel, 0, 3, dt); if (!still && this.hover < 0) this.az += 0.045 * dt; }
    this.sx = damp(this.sx, this.px, 4, dt); this.sy = damp(this.sy, this.py, 4, dt);
    this.R = damp(this.R, this.RT, 5, dt); this.S = damp(this.S, this.ST, 5, dt);
    // kamera: jarak menyesuaikan supaya seluruh lingkaran muat
    const az = this.az + (still ? 0 : this.sx * 0.1), el = 0.42 - (still ? 0 : this.sy * 0.05);
    const tan = Math.tan((this.cam.fov * Math.PI) / 360), need = this.R + 0.85 * this.S;
    const dist = Math.max((need + 0.1) / (tan * this.cam.aspect), (need * Math.sin(el) + 1.15 * this.S) / tan) + need * 0.2;
    this.cam.position.set(Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist + 0.4, Math.cos(az) * Math.cos(el) * dist);
    this.cam.lookAt(0, 0.48 * this.S, 0); this.cam.updateMatrixWorld();

    // rumah yang disentuh
    let hit = -1;
    if (this.inside && !(this.drag && this.moved > 6)) {
      this.ray.setFromCamera(this.ndc, this.cam);
      const r = this.ray.intersectObjects(this.houses.filter(h => h.showT).map(h => h.hit), false)[0];
      hit = r ? (r.object.userData.i as number) : -1;
    }
    const changed = hit !== this.hover; this.hover = hit; this.canvas.style.cursor = hit >= 0 ? 'pointer' : this.drag ? 'grabbing' : 'grab';

    if (hit >= 0) this.next = this.t + 1.2;
    else if (!still && this.t > this.next) {
      const near = this.houses.filter((h, i) => i < this.count && h.until < this.t - 1 && Math.cos(h.ang - az) > 0.1);
      if (near.length) { this.turn += 3; const h = near[this.turn % near.length]; h.from = this.t; h.until = this.t + 2.6; }
      this.next = this.t + 1.3;
    }
    const v = new THREE.Vector3();
    this.houses.forEach((h, i) => {
      h.show = damp(h.show, h.showT, 7, dt); h.ang = damp(h.ang, h.angT, 5, dt);
      const on = i === hit || (hit < 0 && this.t > h.from && this.t < h.until) ? 1 : 0;
      h.openV += ((on - h.open) * 130 - h.openV * 15) * dt; h.open += h.openV * dt; h.glow = damp(h.glow, i === hit ? 1 : 0, 10, dt);
      const vis = h.show > 0.01; h.g.visible = vis;
      const s = this.S * (0.5 + 0.5 * h.show) * (1 + 0.07 * h.glow);
      h.g.position.set(Math.sin(h.ang) * this.R, 0, Math.cos(h.ang) * this.R); h.g.rotation.y = h.ang; h.g.scale.setScalar(s);
      const a0 = Math.atan2(RIDGE - H, W / 2), a = a0 + clamp(h.open, 0, 1.2) * 1.75;
      h.roofs[0].rotation.set(0, 0, a); h.roofs[1].rotation.set(0, Math.PI, 0); h.roofs[1].rotateZ(a);
      for (const m of h.mats) { m.uniforms.uShow.value = h.show; if (m.uniforms.uGlow) m.uniforms.uGlow.value = h.glow; }
      // urutan gambar dari belakang ke depan
      const order = -Math.round(v.copy(h.g.position).distanceTo(this.cam.position) * 100) * 10;
      h.shade.renderOrder = -1e6; h.slab.renderOrder = order; h.back.renderOrder = order + 1; h.moss.renderOrder = order + 2; h.bars.renderOrder = order + 5; h.front.renderOrder = order + 6;
      h.roofs.forEach(r => r.children.forEach(c => { c.renderOrder = order + (Math.cos(h.ang + (r === h.roofs[0] ? -1 : 1) * 1.57 - az) > 0 ? 7 : 2); }));
      h.plants.forEach((p, k) => {
        const tgt = on;
        p.v += ((tgt - p.b) * (k ? 95 : 130) - p.v * (k ? 10 : 11.5)) * dt; p.b += p.v * dt;
        const g = (0.6 + 0.72 * Math.max(p.b, -0.2)) * p.s * s * h.show, as = p.m.material.uniforms.uAspect.value as number;
        p.m.visible = vis; p.m.scale.set(g * as, g, 1); p.m.rotation.y = az;
        p.m.position.set(h.g.position.x + Math.cos(az) * p.x * s, 0.06 * s, h.g.position.z - Math.sin(az) * p.x * s);
        const u = p.m.material.uniforms; u.uShow.value = h.show; u.uWall.value = H * s; u.uSoft.value = clamp(1 - p.b, 0, 1); u.uSway.value = still ? 0 : Math.sin(this.t * 1.3 + i * 1.7 + k) * 0.035;
        p.m.renderOrder = order + [4, 3, 4.5][k];
      });
    });
    if (hit >= 0 && this.o.onHover) {
      const h = this.houses[hit]; v.set(h.g.position.x, -0.1, h.g.position.z).project(this.cam);
      if (changed) this.o.onHover({index: hit, x: (v.x + 1) / 2, y: (1 - v.y) / 2});
    } else if (changed) this.o.onHover?.(null);
    this.renderer.render(this.scene, this.cam);
  }
}
