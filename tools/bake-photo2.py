import sys, math, random, base64, struct
from PIL import Image
T, OUT, N = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(T+'/up.jpg').convert('RGB'); m = Image.open(T+'/mask.png').convert('L')
W, H = im.size; px = im.load(); mk = m.load()
K = 0.0045; CX = 590; TOP = 1.03; OY = 20
random.seed(7)
pos = []; nor = []; lum = []
def dome(x, y, cx, cy, rx, ry, dz):
    u = ((x-cx)/rx)**2 + ((y-cy)/ry)**2
    if u >= 1: return None
    z = dz*math.sqrt(1-u)
    n = ((x-cx)/rx**2, (y-cy)/ry**2, z/dz**2 if z > 0 else 0.01)
    return z, n
tries = 0
while len(lum) < N and tries < N*40:
    tries += 1
    nx = random.random()*W; ny = random.random()*H
    if mk[int(nx), int(ny)] < 140: continue
    r, g, b = px[int(nx), int(ny)]
    if g > r+12 and g > b+8: continue            # leaves behind the hair
    L = (0.299*r+0.587*g+0.114*b)/255
    x = (nx-CX)*K; y = TOP-(ny-OY)*K
    if y > -0.78: L = min(1.0, max(0.0, (L-0.12)/0.62))**0.9   # lift the face, keep the hair dark
    else: L *= 0.5                                # tone the bright shirt down
    def edge(v, a, b, f=0.07):
        return max(0.0, min(1.0, (v-a)/f, (b-v)/f))
    pw = edge(x, -0.17, 0.47)*edge(y, -1.5, -0.25)       # phone and hand, feathered
    L = L*(1-pw) + (0.28+0.32*L)*pw
    if random.random() > 0.3+0.7*(L**0.85): continue    # dither: brighter = denser
    h = dome(x, y, 0.0, 0.12, 1.05, 1.05, 0.75)
    bd = dome(x, y, 0.0, -2.3, 2.3, 1.5, 0.6)
    best = None
    for c in (h, bd):
        if c and (best is None or c[0] > best[0]): best = c
    if best is None: z, n = 0.0, (0, 0, 1)
    else: z, n = best
    z += 0.26*pw                                  # phone and hand sit in front of the face
    d2 = (x-0.135)**2+(y+0.095)**2
    z += 0.16*math.exp(-d2/(2*0.07**2))           # nose
    z += (L-0.5)*0.04
    if z < 0.02: z = 0.02
    l = math.sqrt(n[0]**2+n[1]**2+n[2]**2) or 1
    pos += [x, y, z]; nor += [n[0]/l, n[1]/l, max(n[2]/l, 0.2)]; lum.append(L)
c = len(lum)
order = list(range(c)); random.shuffle(order)
bp = b''.join(struct.pack('<3h', *[int(round(pos[i*3+k]*12000)) for k in range(3)]) for i in order)
bn = b''.join(struct.pack('<3b', *[max(-127, min(127, int(round(nor[i*3+k]*127)))) for k in range(3)]) for i in order)
bl = bytes(int(min(255, lum[i]*255)) for i in order)
with open(OUT, 'w') as f:
    f.write('/* Head points made from a photo of Gautam Mewada (tools/photo/src2.png). Int16 positions (/12000), Int8 normals (/127), Uint8 brightness. */\n')
    f.write('window.HEAD_POINTS={count:%d,photo:true,scale:12000,b64:"%s"};\n' % (c, base64.b64encode(bp+bn+bl).decode()))
print('points', c, 'tries', tries)
