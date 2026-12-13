# Cut-out for tools/photo/src3.jpg (front-on, hair down). Writes up.jpg (cropped), mask.png, prev.jpg.
import sys
from PIL import Image, ImageDraw, ImageFilter
D=sys.argv[1]; OY=450
im=Image.open(D+'/src3.jpg').convert('RGB'); print(im.size)
im=im.crop((0,OY,im.width,1720)); im.save(D+'/up.jpg',quality=90)
pts=[(360,560),(480,500),(700,490),(900,510),(1040,600),(1060,800),(1030,1000),(1010,1150),(1180,1200),(1330,1300),
     (1440,1420),(1440,1720),(0,1720),(0,1450),(90,1330),(230,1220),(470,1140),(400,1000),(370,800)]
m=Image.new('L',im.size,0); ImageDraw.Draw(m).polygon([(x,y-OY) for x,y in pts],fill=255)
m=m.filter(ImageFilter.GaussianBlur(4)); m.save(D+'/mask.png')
Image.composite(im,Image.new('RGB',im.size,(255,0,255)),m).resize((im.width//3,im.height//3)).save(D+'/prev.jpg',quality=80)
