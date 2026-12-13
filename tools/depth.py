# Estimate depth for tools/photo/up.jpg with Depth Anything V2 (runs on this PC). Writes tools/photo/depth.png (white = near).
import sys
from PIL import Image
from transformers import pipeline
D = sys.argv[1]
pipe = pipeline('depth-estimation', model='depth-anything/Depth-Anything-V2-Small-hf', device='cpu')
im = Image.open(D+'/up.jpg').convert('RGB')
out = pipe(im)
dep = out['depth'].resize(im.size)
dep.save(D+'/depth.png')
print('depth', dep.size, dep.getextrema())
