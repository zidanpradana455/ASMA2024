#!/usr/bin/env python3
"""Bangun model manusia (GLB) untuk simulasi 3D dari aset MakeHuman.

Aset MakeHuman (mesh dasar, target bentuk, rangka, proxy rambut/pakaian,
tekstur kulit) dirilis MakeHuman dengan pengecualian CC0. Skrip ini tidak
ikut di-bundle ke situs; hasilnya (public/sim3d/jantung/*.glb) yang dipakai.

Sumber yang dibutuhkan (unduh sekali):
  MHD  : isi paket npm makehuman-data@0.0.2 (folder `package`)
  TEX  : tekstur 2048 px dari github.com/dmaugis/makehuman-py3-assets (LFS)

Pemakaian:
  python3 -I scripts/sim3d/bangun_manusia.py MHD TEX OUT_DIR
"""
import io
import json
import struct
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance

MHD = Path(sys.argv[1])
TEX = Path(sys.argv[2])
OUT = Path(sys.argv[3])
DATA = MHD / 'public' / 'data'

# ---------------------------------------------------------------- muat data

dasar = json.loads((DATA / 'models' / 'human_full_size.json').read_text())
V0 = np.array(dasar['vertices'], dtype=np.float64).reshape(-1, 3)  # desimeter
NV = len(V0)
rig = json.loads((MHD / 'src' / 'json' / 'rigs' / 'default.json').read_text())
daftar_target = json.loads((MHD / 'src' / 'json' / 'targets' / 'target-list.json').read_text())['targets']


def jalur_pendek(p):
    p = p.lower()
    p = p[p.index('targets/') + len('targets/'):] if 'targets/' in p else p
    return p[:-len('.target')] if p.endswith('.target') else p


JALUR = sorted(jalur_pendek(p) for p in daftar_target)
INDEKS = {p: i for i, p in enumerate(JALUR)}
TARGET = np.memmap(DATA / 'targets' / 'targets.bin', dtype=np.int16, mode='r').reshape(len(JALUR), NV * 3)
assert int(TARGET[3].astype(np.int64).sum()) == 2952, 'urutan target tidak cocok'


def bobot_makro(gender, umur, otot, berat, tinggi, ras):
    g = {'male': gender, 'female': 1 - gender}
    if umur >= 0.5:
        old = umur * 2 - 1
        a = {'young': 1 - old, 'old': old}
    else:
        young = max(0, (umur - 0.1875) * 3.2)
        a = {'young': young, 'child': max(0, min(1, 5.333 * umur) - young), 'baby': max(0, 1 - umur * 5.333)}
    def tiga(v, nama):
        mx, mn = max(0, v * 2 - 1), max(0, 1 - v * 2)
        return {'max' + nama: mx, 'min' + nama: mn, 'average' + nama: 1 - mx - mn}
    m = tiga(otot, 'muscle')
    w = tiga(berat, 'weight')
    h = {'maxheight': max(0, tinggi * 2 - 1), 'minheight': max(0, 1 - tinggi * 2)}
    bobot = {}
    for gk, gv in g.items():
        for ak, av in a.items():
            for rk, rv in ras.items():
                bobot[f'macrodetails/{rk}-{gk}-{ak}'] = gv * av * rv
            for mk, mv in m.items():
                for wk, wv in w.items():
                    bobot[f'macrodetails/universal-{gk}-{ak}-{mk}-{wk}'] = gv * av * mv * wv
                    for hk, hv in h.items():
                        bobot[f'macrodetails/height/{gk}-{ak}-{mk}-{wk}-{hk}'] = gv * av * mv * wv * hv
    return {k: v for k, v in bobot.items() if v > 1e-6}


def bentuk(bobot):
    d = np.zeros(NV * 3, dtype=np.float64)
    for jalur, b in bobot.items():
        if jalur not in INDEKS:
            continue
        d += TARGET[INDEKS[jalur]].astype(np.float64) * b
    return V0 + d.reshape(-1, 3) * 1e-3


# ---------------------------------------------------------------- wajah three.js v3

def urai_wajah(js):
    f = js['faces']
    lapis = len(js['uvs'])
    hasil = []  # (verts, uvs, mat)
    i = 0
    while i < len(f):
        t = f[i]; i += 1
        n = 4 if t & 1 else 3
        vs = f[i:i + n]; i += n
        mat = 0
        if t & 2:
            mat = f[i]; i += 1
        if t & 4:
            i += lapis
        uvs = None
        if t & 8:
            uvs = f[i:i + n]; i += n * lapis
        if t & 16:
            i += 1
        if t & 32:
            i += n
        if t & 64:
            i += 1
        if t & 128:
            i += n
        hasil.append((vs, uvs, mat))
    return hasil


# ---------------------------------------------------------------- rangka

TULANG = list(rig['bones'].keys())
# urutkan agar induk selalu lebih dulu
urut, sudah = [], set()
def tambah(n):
    if n in sudah:
        return
    p = rig['bones'][n]['parent']
    if p:
        tambah(p)
    urut.append(n); sudah.add(n)
for n in TULANG:
    tambah(n)
TULANG = urut
IDX_TULANG = {n: i for i, n in enumerate(TULANG)}


def nama_tulang_json(nama):
    return nama.split('____')[0]


def posisi_sendi(V):
    return {j: V[idx].mean(axis=0) for j, idx in rig['joints'].items()}


def kulit(js, nvert):
    per = js['influencesPerVertex']
    si = np.array(js['skinIndices']).reshape(-1, per)
    sw = np.array(js['skinWeights'], dtype=np.float64).reshape(-1, per)
    nama = [nama_tulang_json(b['name']) for b in js['bones']]
    J = np.zeros((nvert, 4), dtype=np.uint16)
    W = np.zeros((nvert, 4), dtype=np.float64)
    for v in range(nvert):
        acc = {}
        for k in range(per):
            if sw[v, k] > 0:
                b = IDX_TULANG.get(nama[si[v, k]], 0)
                acc[b] = acc.get(b, 0) + sw[v, k]
        top = sorted(acc.items(), key=lambda x: -x[1])[:4] or [(0, 1.0)]
        s = sum(w for _, w in top)
        for k, (b, w) in enumerate(top):
            J[v, k] = b; W[v, k] = w / s
    return J, W


# ---------------------------------------------------------------- mesh → primitif

def buat_primitif(V, faces, uvs_flat, J, W, saring=None, balik_v=True, saring_normal=None):
    """Pecah vertex per pasangan (posisi, uv); hitung normal per posisi.
    saring_normal: wajah yang ikut menghitung normal (bawaan = saring). Dipakai supaya dua potongan
    kulit yang bersambung punya normal sama di tepi sambungan (tanpa garis terang/gelap)."""
    UV = np.array(uvs_flat, dtype=np.float64).reshape(-1, 2)
    nrm = np.zeros_like(V)
    tri = []
    saring_normal = saring_normal or saring
    for vs, uvi, mat in faces:
        ikut = not saring or saring(vs, uvi, mat)
        normal = not saring_normal or saring_normal(vs, uvi, mat)
        if not ikut and not normal:
            continue
        idx = [0, 1, 2] if len(vs) == 3 else [0, 1, 2, 0, 2, 3]
        for a in range(0, len(idx), 3):
            t = [(vs[idx[a + k]], uvi[idx[a + k]] if uvi else 0) for k in range(3)]
            if ikut:
                tri.append(t)
            if normal:
                p = [V[x[0]] for x in t]
                n = np.cross(p[1] - p[0], p[2] - p[0])
                for x in t:
                    nrm[x[0]] += n
    nrm /= np.maximum(np.linalg.norm(nrm, axis=1, keepdims=True), 1e-12)
    peta, pos, nor, uv, jo, we, ind = {}, [], [], [], [], [], []
    for t in tri:
        for key in t:
            if key not in peta:
                peta[key] = len(pos)
                v, u = key
                pos.append(V[v] * 0.1)  # dm → m
                nor.append(nrm[v])
                uu = UV[u] if len(UV) else (0, 0)
                uv.append((uu[0], 1 - uu[1] if balik_v else uu[1]))
                jo.append(J[v]); we.append(W[v])
            ind.append(peta[key])
    return {
        'POSITION': np.array(pos, np.float32), 'NORMAL': np.array(nor, np.float32),
        'TEXCOORD_0': np.array(uv, np.float32), 'JOINTS_0': np.array(jo, np.uint16),
        'WEIGHTS_0': np.array(we, np.float32), 'indices': np.array(ind, np.uint32),
    }


def normal_verteks(P, faces):
    n = np.zeros_like(P)
    for vs, _, _ in faces:
        a, b, c = P[vs[0]], P[vs[1]], P[vs[2]]
        f = np.cross(b - a, c - a)
        for v in vs:
            n[v] += f
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)


def proxy(nama_berkas, V_dasar, V_baru):
    js = json.loads((DATA / 'proxies' / nama_berkas).read_text())
    # Posisi proxy dihitung ulang dari verteks acuan tubuh (seperti MakeHuman):
    # kolom 'vertices' di berkas JSON tidak selalu berada di ruang yang sama.
    ref = np.array(js['ref_vIdxs']); w = np.array(js['weights']); off = np.array(js['offsets'])
    P = (V_baru[ref] * w[..., None]).sum(axis=1) + off
    J, W = kulit(js, len(P))
    return js, P, J, W


# ---------------------------------------------------------------- tekstur

def gambar(nama, ukuran, format_='JPEG', ubah=None):
    im = Image.open(TEX / nama)
    im = im.convert('RGBA' if format_ == 'PNG' else 'RGB')
    if ubah:
        im = ubah(im)
    if ukuran and im.size[0] != ukuran:
        im = im.resize((ukuran, ukuran), Image.LANCZOS)
    b = io.BytesIO()
    if format_ == 'JPEG':
        im.save(b, 'JPEG', quality=84, optimize=True, progressive=False)
        return b.getvalue(), 'image/jpeg'
    if im.size[0] > 256:
        im = im.quantize(256, method=Image.Quantize.FASTOCTREE)  # palet 8-bit, alpha tetap
    im.save(b, 'PNG', optimize=True)
    return b.getvalue(), 'image/png'


def gelapkan_kulit(faktor):
    def f(im):
        a = np.asarray(im).astype(np.float32)
        a *= np.array(faktor, np.float32)
        return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    return f


# ---------------------------------------------------------------- GLB

class GLB:
    def __init__(self):
        self.bin = bytearray()
        self.g = {'asset': {'version': '2.0', 'generator': 'JoSCe bangun_manusia.py (aset MakeHuman CC0)'},
                  'scene': 0, 'scenes': [{'nodes': []}], 'nodes': [], 'meshes': [], 'materials': [],
                  'textures': [], 'images': [], 'samplers': [{'magFilter': 9729, 'minFilter': 9987}],
                  'accessors': [], 'bufferViews': [], 'buffers': [], 'skins': []}

    def view(self, data, target=None):
        while len(self.bin) % 4:
            self.bin.append(0)
        off = len(self.bin)
        self.bin += data
        bv = {'buffer': 0, 'byteOffset': off, 'byteLength': len(data)}
        if target:
            bv['target'] = target
        self.g['bufferViews'].append(bv)
        return len(self.g['bufferViews']) - 1

    def akses(self, arr, tipe, target=None, minmax=False, norm=False):
        ct = {np.float32: 5126, np.uint16: 5123, np.uint32: 5125, np.uint8: 5121}[arr.dtype.type]
        bv = self.view(arr.tobytes(), target)
        a = {'bufferView': bv, 'componentType': ct, 'count': len(arr), 'type': tipe}
        if norm:
            a['normalized'] = True
        if minmax:
            a['min'] = arr.min(axis=0).tolist(); a['max'] = arr.max(axis=0).tolist()
        self.g['accessors'].append(a)
        return len(self.g['accessors']) - 1

    def tekstur(self, data_mime):
        data, mime = data_mime
        bv = self.view(data)
        self.g['images'].append({'bufferView': bv, 'mimeType': mime})
        self.g['textures'].append({'sampler': 0, 'source': len(self.g['images']) - 1})
        return len(self.g['textures']) - 1

    def material(self, nama, tex=None, warna=(1, 1, 1, 1), kasar=0.7, alpha=None, normal=None, dua_sisi=False):
        m = {'name': nama, 'pbrMetallicRoughness': {'baseColorFactor': list(warna), 'metallicFactor': 0, 'roughnessFactor': kasar}}
        if tex is not None:
            m['pbrMetallicRoughness']['baseColorTexture'] = {'index': tex}
        if normal is not None:
            m['normalTexture'] = {'index': normal}
        if alpha:
            m['alphaMode'] = alpha
            if alpha == 'MASK':
                m['alphaCutoff'] = 0.4
        if dua_sisi:
            m['doubleSided'] = True
        self.g['materials'].append(m)
        return len(self.g['materials']) - 1

    def mesh(self, nama, prim, mat, skin):
        if len(prim['indices']) == 0:
            print('  (lewati mesh kosong)', nama)
            return
        at = {
            'POSITION': self.akses(prim['POSITION'], 'VEC3', 34962, True),
            'NORMAL': self.akses(prim['NORMAL'], 'VEC3', 34962),
            'TEXCOORD_0': self.akses(prim['TEXCOORD_0'], 'VEC2', 34962),
            'JOINTS_0': self.akses(prim['JOINTS_0'], 'VEC4', 34962),
            'WEIGHTS_0': self.akses(prim['WEIGHTS_0'], 'VEC4', 34962),
        }
        ind = self.akses(prim['indices'], 'SCALAR', 34963)
        self.g['meshes'].append({'name': nama, 'primitives': [{'attributes': at, 'indices': ind, 'material': mat}]})
        self.g['nodes'].append({'name': nama, 'mesh': len(self.g['meshes']) - 1, 'skin': skin})
        self.g['scenes'][0]['nodes'].append(len(self.g['nodes']) - 1)

    def rangka(self, sendi, nama_akar):
        awal = len(self.g['nodes'])
        kepala = {}
        for n in TULANG:
            kepala[n] = sendi[rig['bones'][n]['head']] * 0.1
        for n in TULANG:
            p = rig['bones'][n]['parent']
            t = kepala[n] - (kepala[p] if p else 0)
            self.g['nodes'].append({'name': n.replace('.', '_'), 'translation': [float(x) for x in t]})
        for i, n in enumerate(TULANG):
            anak = [awal + j for j, m in enumerate(TULANG) if rig['bones'][m]['parent'] == n]
            if anak:
                self.g['nodes'][awal + i]['children'] = anak
        akar = awal + TULANG.index('root')
        grup = {'name': nama_akar, 'children': [akar]}
        self.g['nodes'].append(grup)
        self.g['scenes'][0]['nodes'].append(len(self.g['nodes']) - 1)
        ibm = np.zeros((len(TULANG), 16), np.float32)
        for i, n in enumerate(TULANG):
            m = np.eye(4, dtype=np.float32); m[:3, 3] = -kepala[n]
            ibm[i] = m.T.reshape(-1)  # kolom-mayor
        self.g['skins'].append({'joints': list(range(awal, awal + len(TULANG))), 'skeleton': akar,
                                'inverseBindMatrices': self.akses(ibm, 'MAT4')})
        return len(self.g['skins']) - 1, kepala

    def tulis(self, path, ekstra):
        self.g['buffers'] = [{'byteLength': len(self.bin)}]
        self.g['scenes'][0]['extras'] = ekstra
        j = json.dumps(self.g, separators=(',', ':')).encode()
        j += b' ' * ((4 - len(j) % 4) % 4)
        while len(self.bin) % 4:
            self.bin.append(0)
        total = 12 + 8 + len(j) + 8 + len(self.bin)
        with open(path, 'wb') as f:
            f.write(struct.pack('<III', 0x46546C67, 2, total))
            f.write(struct.pack('<II', len(j), 0x4E4F534A)); f.write(j)
            f.write(struct.pack('<II', len(self.bin), 0x004E4942)); f.write(self.bin)
        print(path, round(total / 1e6, 2), 'MB')


# ---------------------------------------------------------------- bangun satu orang

WAJAH_DASAR = urai_wajah(dasar)
MAT_BODY = [m['DbgName'] for m in dasar['materials']].index('body')
J_DASAR, W_DASAR = kulit(dasar, NV)


def wilayah_baju(u, v):
    """Kelompokkan wajah setelan casualsuit menurut tata letak UV-nya."""
    if 0.34 < u < 0.73:
        return 'celana'
    if u < 0.33 and v < 0.3:
        return 'sepatu'
    if u > 0.72 and v < 0.2:
        return 'sepatu'
    return 'baju'


def bangun(nama, makro, kulit_tex, kulit_ubah, rambut, rambut_tex, setelan, setelan_tex, setelan_normal,
           landmark=False, warna_celana=None):
    V = bentuk(makro)
    sendi = posisi_sendi(V)
    glb = GLB()
    skin, kepala = glb.rangka(sendi, nama)

    t_kulit = glb.tekstur(gambar(kulit_tex, 2048, 'JPEG', kulit_ubah))
    m_kulit = glb.material('kulit', t_kulit, kasar=0.62)
    # Kulit di bawah pakaian disembunyikan agar tidak menembus kain. Bagian di bawah
    # pinggang celana dibuang; bagian yang tertutup baju dipisah ('tubuh_tertutup')
    # supaya tampak saat pasien membuka baju.
    js_setelan = json.loads((DATA / 'proxies' / setelan).read_text())
    tertutup = np.array(js_setelan['metadata'].get('deleteVerts') or [0] * NV, dtype=bool)
    if not tertutup.any():
        tertutup[np.unique(np.array(js_setelan['ref_vIdxs']))] = True
    y_pinggang = sendi['root____head'][1] + 0.8
    def kelompok(vs):
        if not tertutup[vs].all():
            return 'tubuh'
        return 'buang' if V[vs, 1].mean() < y_pinggang else 'tubuh_tertutup'
    for nm in ('tubuh', 'tubuh_tertutup'):
        prim = buat_primitif(V, WAJAH_DASAR, dasar['uvs'][0], J_DASAR, W_DASAR,
                             saring=lambda vs, u, m, nm=nm: m == MAT_BODY and kelompok(vs) == nm,
                             saring_normal=lambda vs, u, m: m == MAT_BODY)
        glb.mesh(nm, prim, m_kulit, skin)

    def pasang(berkas, mat, saring=None, nama_mesh=None, balik_v=True, dorong=0.0):
        js, P, J, W = proxy(berkas, V0, V)
        if dorong:
            P = P + normal_verteks(P, urai_wajah(js)) * dorong
        pr = buat_primitif(P, urai_wajah(js), js['uvs'][0], J, W, saring=saring, balik_v=balik_v)
        glb.mesh(nama_mesh or Path(berkas).stem, pr, mat, skin)
        return js

    t_mata = glb.tekstur(gambar('brownlight_eye.png', 256, 'PNG'))
    pasang('eyes/HighPolyEyes/HighPolyEyes.json', glb.material('mata', t_mata, kasar=0.15, alpha='MASK'), nama_mesh='mata')
    t_alis = glb.tekstur(gambar('eyebrow001.png', 512, 'PNG'))
    pasang('eyebrows/eyebrow001/eyebrow001.json', glb.material('alis', t_alis, alpha='BLEND', dua_sisi=True), nama_mesh='alis')
    t_bulu = glb.tekstur(gambar('eyelashes01.png', 512, 'PNG'))
    pasang('eyelashes/Eyelashes01/Eyelashes01.json', glb.material('bulumata', t_bulu, alpha='BLEND', dua_sisi=True), nama_mesh='bulumata')
    t_rambut = glb.tekstur(gambar(rambut_tex, 1024, 'PNG'))
    pasang(rambut, glb.material('rambut', t_rambut, kasar=0.55, alpha='MASK', dua_sisi=True), nama_mesh='rambut')

    t_setelan = glb.tekstur(gambar(setelan_tex, 2048, 'JPEG'))
    n_setelan = glb.tekstur(gambar(setelan_normal, 1024, 'JPEG')) if setelan_normal else None
    m_setelan = glb.material('setelan', t_setelan, kasar=0.85, normal=n_setelan, dua_sisi=True)
    js = json.loads((DATA / 'proxies' / setelan).read_text())
    UVs = np.array(js['uvs'][0]).reshape(-1, 2)
    _, P_setelan, _, _ = proxy(setelan, V0, V)
    def wilayah(vs, u):
        w = wilayah_baju(*(UVs[u].mean(axis=0) * [1, -1] + [0, 1]))
        if w == 'celana' and P_setelan[vs, 1].mean() > y_pinggang + 0.6:
            w = 'baju'
        return w
    def bagian(nm):
        return lambda vs, u, m: wilayah(vs, u) == nm
    for nm in ('baju', 'celana', 'sepatu'):
        pasang(setelan, m_setelan, bagian(nm), nm, dorong=0.05)

    ekstra = {'sumber': 'MakeHuman 1.1 (aset CC0), dirakit oleh scripts/sim3d/bangun_manusia.py'}
    if landmark:
        ekstra['landmark'] = hitung_landmark(V, sendi)
    ekstra['tulang'] = {n.replace('.', '_'): [float(x) for x in kepala[n]] for n in ('root', 'spine05', 'spine01', 'neck01', 'head', 'upperleg01.L', 'lowerleg01.L', 'foot.L', 'upperarm01.L', 'lowerarm01.L')}
    glb.tulis(OUT / f'{nama}.glb', ekstra)


def hitung_landmark(V, sendi):
    """Titik acuan dada pada pose istirahat, dalam meter (ruang model)."""
    m = V * 0.1
    y_leher = sendi['neck01____head'][1] * 0.1
    tengah = m[np.abs(m[:, 0]) < 0.004]
    depan = tengah[tengah[:, 2] > 0]
    # incisura jugularis: titik tengah depan paling cekung di bawah pangkal leher
    leher = depan[(depan[:, 1] > y_leher - 0.09) & (depan[:, 1] < y_leher - 0.01)]
    jug = leher[np.argmin(leher[:, 2])]
    # puting: verteks di tengah areola pada tekstur kulit (dicari sekali dari warna tekstur)
    def puting(tanda):
        return m[8465 if tanda > 0 else 1788]
    return {'jugularis': jug.tolist(), 'putingKiri': puting(1).tolist(), 'putingKanan': puting(-1).tolist()}


OUT.mkdir(parents=True, exist_ok=True)

# Pasien: laki-laki Asia ±50 tahun, sedikit gemuk, tinggi sedang-pendek.
bangun('pasien',
       bobot_makro(gender=1.0, umur=0.69, otot=0.5, berat=0.62, tinggi=0.42, ras={'asian': 0.85, 'caucasian': 0.15}),
       'middleage_lightskinned_male_diffuse2.png', gelapkan_kulit((0.86, 0.74, 0.62)),
       'hair/short02/short02.json', 'short02_diffuse_off_black_20_grey.png',
       'clothes/male_casualsuit01/male_casualsuit01.json', 'male_casualsuit01_diffuse.png', 'male_casualsuit01_normal.png',
       landmark=True)

# Penguji: perempuan Asia ±35 tahun.
bangun('penguji',
       bobot_makro(gender=0.0, umur=0.58, otot=0.5, berat=0.55, tinggi=0.45, ras={'asian': 0.9, 'caucasian': 0.1}),
       'young_lightskinned_female_diffuse3.png', gelapkan_kulit((0.9, 0.8, 0.7)),
       'hair/ponytail01/ponytail01.json', 'ponytail01_diffuse.png',
       'clothes/female_elegantsuit01/female_elegantsuit01.json', 'female_elegantsuit01_diffuse.png', 'female_elegantsuit01_normal.png')
