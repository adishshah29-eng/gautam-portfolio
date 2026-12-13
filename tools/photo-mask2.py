# Cut-out for tools/photo/src2.png (upright half-body photo). Writes up.jpg, mask.png, prev.jpg into the folder given.
import sys
from PIL import Image, ImageDraw, ImageFilter
D=sys.argv[1]
im=Image.open(D+'/src2.png').convert('RGB')
im=im.crop((0,0,im.width,800)); im.save(D+'/up.jpg',quality=88)
m=Image.new('L',im.size,0); d=ImageDraw.Draw(m)
d.polygon([(420,70),(470,30),(560,10),(680,20),(760,60),(810,130),(835,230),(820,330),(780,400),(760,430),
           (830,440),(900,470),(960,560),(985,700),(990,800),(60,800),(50,700),(85,560),(140,470),(230,445),
           (330,420),(380,400),(360,330),(345,250),(360,160),(400,100)],fill=255)
m=m.filter(ImageFilter.GaussianBlur(4)); m.save(D+'/mask.png')
Image.composite(im,Image.new('RGB',im.size,(255,0,255)),m).resize((im.width//2,im.height//2)).save(D+'/prev.jpg',quality=80)
print(im.size)
