// Turn a head-and-shoulders GLB scan into the page's point cloud.
// Usage: node tools/bake-head.mjs my-scan.glb assets/head-points.js 130000
// The scan should face +z with y up. Tune K (scale) and OY (vertical offset) below so the head is about 1.8 units tall, top near y 1.06.
import fs from 'fs';
const [,,src,out,Nstr]=process.argv;const N=+Nstr;
const b=fs.readFileSync(src);const jl=b.readUInt32LE(12);const J=JSON.parse(b.slice(20,20+jl).toString());const bin=b.slice(20+jl+8);
function acc(i){const a=J.accessors[i],v=J.bufferViews[a.bufferView];const off=(v.byteOffset||0)+(a.byteOffset||0);
  const n={SCALAR:1,VEC2:2,VEC3:3}[a.type];const T=a.componentType===5126?Float32Array:a.componentType===5123?Uint16Array:Uint32Array;
  return new T(bin.buffer.slice(bin.byteOffset+off,bin.byteOffset+off+a.count*n*T.BYTES_PER_ELEMENT));}
const pr=J.meshes[0].primitives[0];const P=acc(pr.attributes.POSITION),NR=acc(pr.attributes.NORMAL),I=acc(pr.indices);
let s=12345;const R=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const tris=I.length/3,cum=new Float64Array(tris);let tot=0;
for(let t=0;t<tris;t++){const a=I[t*3]*3,c1=I[t*3+1]*3,c2=I[t*3+2]*3;
 const ux=P[c1]-P[a],uy=P[c1+1]-P[a+1],uz=P[c1+2]-P[a+2],vx=P[c2]-P[a],vy=P[c2+1]-P[a+1],vz=P[c2+2]-P[a+2];
 let ar=Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)/2;
 const cz=(P[a+2]+P[c1+2]+P[c2+2])/3, cy=(P[a+1]+P[c1+1]+P[c2+1])/3;
 if(cz>0.3&&cy>-1.3)ar*=1.45;            // denser face
 tot+=ar;cum[t]=tot;}
const K=0.34,OY=-0.29;
const pos=new Int16Array(N*3),nor=new Int8Array(N*3);
for(let i=0;i<N;i++){
 const r=R()*tot;let lo=0,hi=tris-1;while(lo<hi){const m=(lo+hi)>>1;if(cum[m]<r)lo=m+1;else hi=m;}
 const t=lo,ia=I[t*3],ib=I[t*3+1],ic=I[t*3+2];
 let u=R(),v=R();if(u+v>1){u=1-u;v=1-v}const w=1-u-v;
 for(let k=0;k<3;k++){
  const x=P[ia*3+k]*w+P[ib*3+k]*u+P[ic*3+k]*v;
  const n=NR[ia*3+k]*w+NR[ib*3+k]*u+NR[ic*3+k]*v;
  const val=k===1?x*K+OY:x*K;
  pos[i*3+k]=Math.round(val*16000);
  nor[i*3+k]=Math.max(-127,Math.min(127,Math.round(n*127)));
 }
 const l=Math.hypot(nor[i*3],nor[i*3+1],nor[i*3+2])||1;for(let k=0;k<3;k++)nor[i*3+k]=Math.round(nor[i*3+k]/l*127);
}
const buf=Buffer.concat([Buffer.from(pos.buffer),Buffer.from(nor.buffer)]);
fs.writeFileSync(out,'/* Head points sampled from "Infinite, 3D Head Scan" by Lee Perry-Smith, CC BY 3.0 (triplegangers.com / ir-ltd.net). Int16 positions (/16000) then Int8 normals (/127). */\nwindow.HEAD_POINTS={count:'+N+',b64:"'+buf.toString('base64')+'"};\n');
console.log('wrote',N,'points',(buf.length/1024).toFixed(0)+'KB raw');
