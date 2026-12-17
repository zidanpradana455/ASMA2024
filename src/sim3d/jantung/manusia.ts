// Model manusia MakeHuman (CC0) yang sudah dirakit menjadi GLB oleh scripts/sim3d/bangun_manusia.py.
// Modul ini memuat model, mengatur pose (duduk, berbaring dengan sandaran, menoleh), dan memetakan
// titik di kulit ke koordinat anatomi kasus.ts (cm dari garis tengah dan dari incisura jugularis).
// Pemetaan memakai posisi istirahat (bind pose) verteks, jadi tetap tepat walau pasien berpose apa pun.
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import type {Titik} from './kasus';

export type Landmark = {jugularis: THREE.Vector3; putingKiri: THREE.Vector3; putingKanan: THREE.Vector3};

export type Manusia = {
  akar: THREE.Group;
  tulang: (nama: string) => THREE.Bone;
  kulit: THREE.SkinnedMesh[];
  mesh: (nama: string) => THREE.Object3D | undefined;
  landmark: Landmark;
  seragam: {ictus: {value: THREE.Vector3}; ictusAmp: {value: number}; jvp: {value: THREE.Vector4}; napas: {value: number}};
  /** Arah lengan bawah (siku → pergelangan) pada pose istirahat, di ruang model. */
  arahLengan: {L: THREE.Vector3; R: THREE.Vector3};
  /** Arah lengan atas (bahu → siku) pada pose istirahat. */
  lenganAtas: {L: THREE.Vector3; R: THREE.Vector3};
  posisiIstirahat: () => void;
  segarkan: () => void;
  buang: () => void;
};

const D = Math.PI / 180;

export async function muatManusia(url: string, nama: string): Promise<Manusia> {
  const gltf = await new GLTFLoader().loadAsync(url);
  const ex = gltf.scene.userData as {landmark?: Record<string, number[]>} & Record<string, unknown>;
  const lm = (ex.landmark || (gltf.scenes[0]?.userData as {landmark?: Record<string, number[]>}).landmark)!;
  const v = (a: number[]) => new THREE.Vector3(a[0], a[1], a[2]);
  const landmark: Landmark = lm ? {jugularis: v(lm.jugularis), putingKiri: v(lm.putingKiri), putingKanan: v(lm.putingKanan)}
    : {jugularis: new THREE.Vector3(0, 0.47, 0.064), putingKiri: new THREE.Vector3(0.095, 0.31, 0.118), putingKanan: new THREE.Vector3(-0.095, 0.31, 0.118)};

  const akar = new THREE.Group(); akar.name = nama;
  akar.add(gltf.scene);
  const tulangMap = new Map<string, THREE.Bone>();
  const kulit: THREE.SkinnedMesh[] = [];
  const seragam = {
    ictus: {value: new THREE.Vector3(9, 0, 0)}, ictusAmp: {value: 0},
    jvp: {value: new THREE.Vector4(-0.029, 0, 0, 0)}, napas: {value: 0},
  };
  gltf.scene.traverse(o => {
    if ((o as THREE.Bone).isBone) tulangMap.set(o.name, o as THREE.Bone);
    const m = o as THREE.SkinnedMesh;
    if (m.isMesh) {
      m.frustumCulled = false;
      m.castShadow = true; m.receiveShadow = true;
      const bahan = m.material as THREE.MeshStandardMaterial;
      if (bahan.map) bahan.map.anisotropy = 4;
      if (/^tubuh/.test(m.name) || /^tubuh/.test(m.parent?.name || '')) {
        kulit.push(m);
        bahan.roughness = 0.62;
        bahan.onBeforeCompile = s => {
          s.uniforms.uIctus = seragam.ictus; s.uniforms.uIctusAmp = seragam.ictusAmp;
          s.uniforms.uJvp = seragam.jvp; s.uniforms.uNapas = seragam.napas;
          s.vertexShader = s.vertexShader
            .replace('#include <common>', '#include <common>\nuniform vec3 uIctus; uniform float uIctusAmp; uniform vec4 uJvp; uniform float uNapas;')
            .replace('#include <begin_vertex>', `#include <begin_vertex>
              {
                float depan = smoothstep(0.05, 0.45, normal.z);
                vec2 di = (position.xy - uIctus.xy) / 0.011;
                transformed += normal * uIctusAmp * exp(-dot(di, di)) * depan;
                float dx = (position.x - uJvp.x) / 0.0075;
                float naik = smoothstep(uJvp.y, uJvp.y + 0.012, position.y) * (1.0 - smoothstep(uJvp.z - 0.01, uJvp.z, position.y));
                transformed += normal * uJvp.w * exp(-dx * dx) * naik * depan;
                float dada = smoothstep(0.12, 0.26, position.y) * (1.0 - smoothstep(0.40, 0.47, position.y)) * step(abs(position.x), 0.17);
                transformed += normal * uNapas * dada * depan;
              }`);
        };
        bahan.customProgramCacheKey = () => 'kulit-denyut';
      }
    }
  });
  const tulang = (n: string) => {
    const b = tulangMap.get(n);
    if (!b) throw new Error(`Tulang ${n} tidak ada`);
    return b;
  };
  gltf.scene.updateMatrixWorld(true);
  const posT = (n: string) => tulang(n).getWorldPosition(new THREE.Vector3());
  const arahLengan = {L: posT('wrist_L').sub(posT('lowerarm01_L')).normalize(), R: posT('wrist_R').sub(posT('lowerarm01_R')).normalize()};
  const lenganAtas = {L: posT('lowerarm01_L').sub(posT('upperarm01_L')).normalize(), R: posT('lowerarm01_R').sub(posT('upperarm01_R')).normalize()};
  const istirahat = new Map<THREE.Bone, THREE.Quaternion>();
  for (const b of tulangMap.values()) istirahat.set(b, b.quaternion.clone());
  const mesh = (n: string) => {
    let hasil: THREE.Object3D | undefined;
    gltf.scene.traverse(o => { if (!hasil && o.name === n) hasil = o; });
    return hasil;
  };
  return {
    akar, tulang, kulit, mesh, landmark, seragam, arahLengan, lenganAtas,
    posisiIstirahat: () => { for (const [b, q] of istirahat) b.quaternion.copy(q); },
    segarkan: () => { akar.updateMatrixWorld(true); for (const m of kulit) (m as unknown as {boundingSphere: THREE.Sphere | null}).boundingSphere = null; },
    buang: () => gltf.scene.traverse(o => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      m.geometry.dispose();
      const b = m.material as THREE.MeshStandardMaterial;
      b.map?.dispose(); b.normalMap?.dispose(); b.dispose();
    }),
  };
}

const putar = (m: Manusia, n: string, x: number, y: number, z: number) => m.tulang(n).rotation.set(x * D, y * D, z * D);

/** Tekuk siku ke depan: sumbu tegak lurus lengan bawah dan arah depan, jadi lengan bawah terangkat lurus ke depan. */
function siku(m: Manusia, sisi: 'L' | 'R', derajat: number) {
  const sumbu = m.arahLengan[sisi].clone().cross(new THREE.Vector3(0, 0, 1)).normalize();
  m.tulang(`lowerarm01_${sisi}`).quaternion.setFromAxisAngle(sumbu, derajat * D);
}

/** Lengan turun di samping badan (dari pose-A bawaan). */
function lenganTurun(m: Manusia, abduksi = 0) {
  putar(m, 'upperarm01_L', 0, 0, -44 + abduksi); putar(m, 'upperarm01_R', 0, 0, 44 - abduksi);
  // pose-A bawaan menekuk lengan bawah ke depan; luruskan dulu, lalu tekuk sedikit
  for (const sisi of ['L', 'R'] as const) {
    const lurus = new THREE.Quaternion().setFromUnitVectors(m.arahLengan[sisi], m.lenganAtas[sisi]);
    const sumbu = m.lenganAtas[sisi].clone().cross(new THREE.Vector3(0, 0, 1)).normalize();
    m.tulang(`lowerarm01_${sisi}`).quaternion.copy(new THREE.Quaternion().setFromAxisAngle(sumbu, 8 * D).multiply(lurus));
  }
}

/** Geser seluruh model supaya titik tulang tertentu jatuh di posisi dunia yang diminta. */
function tempatkan(m: Manusia, namaTulang: string[], target: THREE.Vector3) {
  m.akar.updateMatrixWorld(true);
  const p = new THREE.Vector3(), t = new THREE.Vector3();
  for (const n of namaTulang) p.add(m.tulang(n).getWorldPosition(t));
  p.divideScalar(namaTulang.length);
  m.akar.position.add(target.clone().sub(p));
  m.segarkan();
}

/** Duduk di kursi; yaw 0 = menghadap -z. */
export function poseDuduk(m: Manusia, dudukan: THREE.Vector3, yaw: number, opsi: {tanganDiPaha?: boolean} = {}) {
  m.posisiIstirahat();
  m.akar.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw + Math.PI); // model asli menghadap +z
  putar(m, 'upperleg01_L', -86, 0, 4); putar(m, 'upperleg01_R', -86, 0, -4);
  putar(m, 'lowerleg01_L', 84, 0, 0); putar(m, 'lowerleg01_R', 84, 0, 0);
  putar(m, 'foot_L', 0, 0, 0); putar(m, 'foot_R', 0, 0, 0);
  putar(m, 'spine05', 4, 0, 0);
  lenganTurun(m, 4);
  if (opsi.tanganDiPaha !== false) {
    putar(m, 'upperarm01_L', -6, 0, -40); putar(m, 'upperarm01_R', -6, 0, 40);
    siku(m, 'L', 42); siku(m, 'R', 42);
  }
  m.akar.position.set(0, 0, 0);
  // sendi panggul kira-kira 9 cm di atas dudukan, sedikit ke belakang dari tengah dudukan
  const maju = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  tempatkan(m, ['upperleg01_L', 'upperleg01_R'], dudukan.clone().add(new THREE.Vector3(0, 0.09, 0)).addScaledVector(maju, -0.06));
}

/** Berbaring telentang, kepala ke arah -x, sisi kanan pasien menghadap +z. sudut = sandaran kepala (derajat). */
export function poseBaring(m: Manusia, bed: {xEngsel: number; yKasur: number; z: number}, sudut: number, toleh: number) {
  m.posisiIstirahat();
  // sumbu tubuh: kiri (x) → -z dunia, atas (y) → -x dunia, depan (z) → +y dunia
  m.akar.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 1, 0)));
  lenganTurun(m, 6);
  // sandaran: tekuk di pinggang (fleksi = rotasi +x pada tulang belakang bawah)
  putar(m, 'spine05', sudut * 0.85, 0, 0);
  putar(m, 'spine04', sudut * 0.15, 0, 0);
  putar(m, 'neck01', 6, toleh * 30, 0);
  putar(m, 'head', 4, toleh * 28, 0);
  m.akar.position.set(0, 0, 0);
  tempatkan(m, ['root'], new THREE.Vector3(bed.xEngsel + 0.03, bed.yKasur + 0.085, bed.z));
}

/** Penguji duduk di balik meja dengan tangan di atas meja. */
export function posePenguji(m: Manusia, dudukan: THREE.Vector3, yaw: number) {
  poseDuduk(m, dudukan, yaw, {tanganDiPaha: false});
  putar(m, 'upperarm01_L', -24, 0, -36); putar(m, 'upperarm01_R', -24, 0, 36);
  siku(m, 'L', 50); siku(m, 'R', 50);
  m.segarkan();
}

/** Arah kepala (menoleh ke kiri/kanan, menunduk) untuk penguji dan pasien yang duduk. */
export function tolehKepala(m: Manusia, yawDerajat: number, pitchDerajat = 0) {
  putar(m, 'neck01', pitchDerajat * 0.4, yawDerajat * 0.45, 0);
  putar(m, 'head', pitchDerajat * 0.6, yawDerajat * 0.55, 0);
}

// ---------------------------------------------------------------------------------------------
// Pemetaan kulit ↔ cm

/** Titik kena (hasil raycast) → koordinat cm pada permukaan depan tubuh. null bila di sisi belakang. */
export function keCm(m: Manusia, hit: THREE.Intersection): {p: Titik; istirahat: THREE.Vector3} | null {
  const mesh = hit.object as THREE.SkinnedMesh;
  if (!hit.face || !hit.barycoord || !m.kulit.includes(mesh)) return null;
  const pos = mesh.geometry.attributes.position as THREE.BufferAttribute;
  const nor = mesh.geometry.attributes.normal as THREE.BufferAttribute;
  const {a, b, c} = hit.face, w = hit.barycoord;
  const r = new THREE.Vector3(), n = new THREE.Vector3(), t = new THREE.Vector3();
  for (const [i, k] of [[a, w.x], [b, w.y], [c, w.z]] as const) {
    r.add(t.fromBufferAttribute(pos, i).multiplyScalar(k));
    n.add(t.fromBufferAttribute(nor, i).multiplyScalar(k));
  }
  if (n.z < -0.1) return null;
  return {p: {x: r.x * 100, y: (m.landmark.jugularis.y - r.y) * 100}, istirahat: r};
}

/** Koordinat cm → posisi dunia dan normal dunia di permukaan kulit (verteks depan terdekat). */
export function keDunia(m: Manusia, p: Titik, angkat = 0): {pos: THREE.Vector3; normal: THREE.Vector3} {
  const target = new THREE.Vector3(p.x / 100, m.landmark.jugularis.y - p.y / 100, 0);
  let terbaik = {d: Infinity, mesh: m.kulit[0], i: 0};
  const t = new THREE.Vector3();
  for (const mesh of m.kulit) {
    if (!mesh.visible) continue;
    const pos = mesh.geometry.attributes.position as THREE.BufferAttribute, nor = mesh.geometry.attributes.normal as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      if (nor.getZ(i) < 0.2) continue;
      t.fromBufferAttribute(pos, i);
      const d = (t.x - target.x) ** 2 + (t.y - target.y) ** 2;
      if (d < terbaik.d) terbaik = {d, mesh, i};
    }
  }
  const {mesh, i} = terbaik;
  const posisi = mesh.getVertexPosition(i, new THREE.Vector3());
  mesh.localToWorld(posisi);
  // normal: dari dua tetangga kecil di sekitar titik (beda hingga sepanjang permukaan)
  const nor = mesh.geometry.attributes.normal as THREE.BufferAttribute;
  const n0 = new THREE.Vector3().fromBufferAttribute(nor, i);
  const pos = mesh.geometry.attributes.position as THREE.BufferAttribute;
  // normal dunia: geser titik istirahat 1 cm ke arah normal, kuliti ulang dengan bobot verteks yang sama
  const asal = new THREE.Vector3().fromBufferAttribute(pos, i);
  const geser = asal.clone().addScaledVector(n0, 0.01);
  const kulitTitik = (v: THREE.Vector3) => {
    const sk = mesh.skeleton, si = mesh.geometry.attributes.skinIndex, sw = mesh.geometry.attributes.skinWeight;
    const hasil = new THREE.Vector3(), tmp = new THREE.Vector3(), mtx = new THREE.Matrix4();
    const vb = v.clone().applyMatrix4(mesh.bindMatrix);
    for (let k = 0; k < 4; k++) {
      const bobot = sw.getComponent(i, k); if (!bobot) continue;
      const bi = si.getComponent(i, k);
      mtx.multiplyMatrices(sk.bones[bi].matrixWorld, sk.boneInverses[bi]);
      hasil.addScaledVector(tmp.copy(vb).applyMatrix4(mtx), bobot);
    }
    return hasil.applyMatrix4(mesh.bindMatrixInverse);
  };
  const a1 = kulitTitik(asal), a2 = kulitTitik(geser);
  mesh.localToWorld(a1); mesh.localToWorld(a2);
  const normal = a2.sub(a1).normalize();
  return {pos: posisi.addScaledVector(normal, angkat), normal};
}
