# Photo + Depth Anything depth map -> the page's point cloud (assets/head-points.js).
# Usage: python tools/bake-depth.py tools/photo assets/head-points.js 120000 [K CX HY FAR]
# Photo 3 (src3.jpg, hair down): ... 120000 0.00253 735 80 <FAR>
# Needs tools/photo/up.jpg (photo, upright), mask.png (rough cut-out), depth.png (from tools/depth.py).
import sys, base64
import numpy as np
from PIL import Image, ImageFilter
D, OUT, N = sys.argv[1], sys.argv[2], int(sys.argv[3])
rgb = np.asarray(Image.open(D+'/up.jpg').convert('RGB')).astype(np.float32)
mask = np.asarray(Image.open(D+'/mask.png').convert('L')).astype(np.float32)
dep = np.asarray(Image.open(D+'/depth.png').convert('L').filter(ImageFilter.GaussianBlur(2.5))).astype(np.float32)
H, W = dep.shape
# optional: K (world units per pixel), CX (face centre x px), HY (top of hair y px), FAR (depth cut-off)
A = sys.argv[4:]
K = float(A[0]) if len(A) > 0 else 0.00267   # head (hair top to chin) about 1.76 units tall
CX = float(A[1]) if len(A) > 1 else 940
HY = float(A[2]) if len(A) > 2 else 0
FAR = float(A[3]) if len(A) > 3 else 168.0
TOP, NEAR = 1.03, 255.0
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
L = (0.299*r+0.587*g+0.114*b)/255
leaves = (g > r+12) & (g > b+8)
subject = (mask > 140) & (dep > FAR) & ~leaves
d = np.clip((dep-FAR)/(NEAR-FAR), 0, 1)
Z = (d**1.25)*1.15 - 0.55                 # world depth, nose forward
# boost fine relief (nose, brow, lips) that a phone photo's depth keeps shallow
sm = np.asarray(Image.open(D+'/depth.png').convert('L').filter(ImageFilter.GaussianBlur(22))).astype(np.float32)
Z = Z + np.clip((dep-sm)/255.0, -0.08, 0.08)*float(A[4] if len(A) > 4 else 0)
# surface normals from the depth slope, for lighting
dzdx = np.zeros_like(Z); dzdy = np.zeros_like(Z)
dzdx[:, 1:-1] = (Z[:, 2:]-Z[:, :-2])/(2*K)
dzdy[1:-1, :] = -(Z[2:, :]-Z[:-2, :])/(2*K)
nx, ny, nz = -dzdx, -dzdy, np.ones_like(Z)
nl = np.sqrt(nx**2+ny**2+nz**2); nx, ny, nz = nx/nl, ny/nl, nz/nl
# brightness: lift the face, keep hair dark
Yw = TOP-(np.arange(H)[:, None]-HY)*K + 0*Z
Lr = np.where(Yw > -0.78, np.maximum(np.clip((L-0.06)/0.55, 0, 1)**0.85, 0.16), L*0.7)
rng = np.random.default_rng(7)
ys, xs = np.nonzero(subject)
pick = rng.random(len(xs)*6)
cand = rng.integers(0, len(xs), len(xs)*6)
keep = pick < 0.45+0.55*(Lr[ys[cand], xs[cand]]**0.85)
cand = cand[keep][:N]
py, px = ys[cand], xs[cand]
jx, jy = rng.random(len(cand))-0.5, rng.random(len(cand))-0.5
X = (px+jx-CX)*K; Y = TOP-(py+jy-HY)*K; Zs = Z[py, px]
pos = np.stack([X, Y, Zs], 1)
nor = np.stack([nx[py, px], ny[py, px], np.maximum(nz[py, px], 0.15)], 1)
lum = Lr[py, px]
order = rng.permutation(len(cand))
pos, nor, lum = pos[order], nor[order], lum[order]
SC = 12000
bp = np.clip(np.round(pos*SC), -32767, 32767).astype('<i2').tobytes()
bn = np.clip(np.round(nor*127), -127, 127).astype('i1').tobytes()
bl = np.clip(lum*255, 0, 255).astype('u1').tobytes()
with open(OUT, 'w') as f:
    f.write('/* Head points from a photo of Gautam Mewada with Depth Anything V2 depth. Int16 positions (/%d), Int8 normals, Uint8 brightness. */\n' % SC)
    f.write('window.HEAD_POINTS={count:%d,photo:true,scale:%d,b64:"%s"};\n' % (len(cand), SC, base64.b64encode(bp+bn+bl).decode()))
print('points', len(cand), 'x', X.min().round(2), X.max().round(2), 'y', Y.min().round(2), Y.max().round(2), 'z', Zs.min().round(2), Zs.max().round(2))
