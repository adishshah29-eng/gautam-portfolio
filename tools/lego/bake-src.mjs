// Bake the minifigure (figure.js) into the site's dot head: node tools/lego/bake.cjs assets/head-points.js 130000
import * as THREE from 'three';
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import fs from 'fs'; import path from 'path'; import vm from 'vm';
const here = path.dirname(fs.realpathSync(process.argv[1]));
vm.runInThisContext(fs.readFileSync(path.join(here, 'figure.js'), 'utf8'));
const fig = globalThis.buildLegoGautam(THREE); fig.updateMatrixWorld(true);
const out = process.argv[2], N = +(process.argv[3] || 130000);
const S = 2.25, EYE = 0.03, LIFT = 0.2;                    // figure units -> site units (eyes near y 0.2)
const boost = { glasses: 7, pendant: 3, head: 1.7, neck: 1, hair: 1, torso: 0.9, arm: 0.8, hand: 0.8 };
const tri = new THREE.Triangle(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
function area(g) {
  const p = g.attributes.position, idx = g.index; let s = 0;
  const n = idx ? idx.count / 3 : p.count / 3;
  for (let i = 0; i < n; i++) {
    const i0 = idx ? idx.getX(i * 3) : i * 3, i1 = idx ? idx.getX(i * 3 + 1) : i * 3 + 1, i2 = idx ? idx.getX(i * 3 + 2) : i * 3 + 2;
    a.fromBufferAttribute(p, i0); b.fromBufferAttribute(p, i1); c.fromBufferAttribute(p, i2); tri.set(a, b, c); s += tri.getArea();
  }
  return s;
}
const parts = fig.children.map(m => { const g = m.geometry.clone().applyMatrix4(m.matrixWorld); return { m, g, w: area(g) * (boost[m.name] || 1) }; });
const tot = parts.reduce((s, q) => s + q.w, 0);
const pos = [], nor = [], lum = []; const P = new THREE.Vector3(), Nn = new THREE.Vector3();
for (const q of parts) {
  const k = Math.round(N * q.w / tot), smp = new MeshSurfaceSampler(new THREE.Mesh(q.g)).build();
  for (let i = 0; i < k; i++) {
    smp.sample(P, Nn);
    const col = q.m.userData.colorAt(P), L = 0.299 * col[0] + 0.587 * col[1] + 0.114 * col[2];
    pos.push(P.x * S, (P.y - EYE) * S + LIFT, P.z * S); nor.push(Nn.x, Nn.y, Nn.z);
    lum.push(Math.min(1, Math.pow(L * 1.3, 0.85)));
  }
}
const n = lum.length, order = [...Array(n).keys()];
for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
const SC = 12000, bp = new Int16Array(n * 3), bn = new Int8Array(n * 3), bl = new Uint8Array(n);
order.forEach((o, i) => { for (let k = 0; k < 3; k++) { bp[i * 3 + k] = Math.round(pos[o * 3 + k] * SC); bn[i * 3 + k] = Math.round(nor[o * 3 + k] * 127); } bl[i] = Math.round(lum[o] * 255); });
const buf = Buffer.concat([Buffer.from(bp.buffer), Buffer.from(bn.buffer), Buffer.from(bl.buffer)]);
fs.writeFileSync(out, `/* Head points from the LEGO-style minifigure of Gautam Mewada (tools/lego/figure.js). Int16 positions (/${SC}), Int8 normals, Uint8 brightness. */\nwindow.HEAD_POINTS={count:${n},photo:true,full3d:true,scale:${SC},b64:"${buf.toString('base64')}"};\n`);
console.log('points', n);
