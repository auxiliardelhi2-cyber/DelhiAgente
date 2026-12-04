import sys, subprocess
from PIL import Image, ImageFilter, ImageDraw
# uso: make_reels.py saida.mp4 tela1.png:seg tela2.png:seg ...
out=sys.argv[1]; items=[(a.rsplit(':',1)[0], float(a.rsplit(':',1)[1])) for a in sys.argv[2:]]
W,H,FPS=1080,1920,30; AW,AH=1080,1350; TOP=200; FADE=8; ZOOM=0.05
def bg_of(im):
    s=max(W/im.width,H/im.height); b=im.resize((int(im.width*s)+1,int(im.height*s)+1),Image.LANCZOS)
    x=(b.width-W)//2; y=(b.height-H)//2; b=b.crop((x,y,x+W,y+H)).filter(ImageFilter.GaussianBlur(40))
    return Image.blend(b,Image.new('RGB',(W,H),(40,25,15)),0.25)
shadow=Image.new('L',(W,H),0); d=ImageDraw.Draw(shadow); d.rectangle((20,TOP+30,W-20,TOP+AH+40),fill=150); shadow=shadow.filter(ImageFilter.GaussianBlur(30))
slides=[]
for p,sec in items:
    im=Image.open(p).convert('RGB').resize((AW,AH),Image.LANCZOS); slides.append((im,bg_of(im),int(sec*FPS)))
def frame(k,i):
    im,bg,n=slides[k]; t=i/max(n-1,1); s=1+ZOOM*t
    cw,ch=AW/s,AH/s; x0=(AW-cw)/2; y0=(AH-ch)/2
    fg=im.resize((AW,AH),Image.LANCZOS,box=(x0,y0,x0+cw,y0+ch))
    f=bg.copy(); f.paste(Image.new('RGB',(W,H),(20,12,6)),(0,0),shadow); f.paste(fg,(0,TOP)); return f
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE)
for k,(im,bg,n) in enumerate(slides):
    for i in range(n):
        f=frame(k,i)
        if k+1<len(slides) and i>=n-FADE:
            a=(i-(n-FADE)+1)/(FADE+1); f=Image.blend(f,frame(k+1,0),a)
        p.stdin.write(f.tobytes())
p.stdin.close(); p.wait()
