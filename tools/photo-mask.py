import sys
from PIL import Image, ImageDraw, ImageFilter
T=sys.argv[1]
im=Image.open(T+'/src.jpg').convert('RGB').rotate(90,expand=True)  # CCW: head up
print(im.size)
im.save(T+'/up.jpg',quality=85)
W,H=im.size
m=Image.new('L',im.size,0);d=ImageDraw.Draw(m)
# head + hair
d.ellipse([600,-70,1240,650],fill=255)
# beard/neck
d.ellipse([700,420,1140,770],fill=255);d.ellipse([570,300,790,790],fill=255)
# shoulders
d.ellipse([380,700,1700,1320],fill=255)
m=m.filter(ImageFilter.GaussianBlur(6))
m.save(T+'/mask.png')
prev=Image.composite(im,Image.new('RGB',im.size,(255,0,255)),m)
prev.resize((W//2,H//2)).save(T+'/prev.jpg',quality=80)
