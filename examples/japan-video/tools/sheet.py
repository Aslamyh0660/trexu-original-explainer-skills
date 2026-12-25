import sys, glob, os
from PIL import Image, ImageDraw, ImageFont
d = sys.argv[1]; out = sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 3
fs = sorted(glob.glob(d + '/*.jpg'), key=lambda p: float(os.path.basename(p)[2:-4]))
ims = [Image.open(f) for f in fs]
w, h = ims[0].size
tw = 640; th = int(h * tw / w)
rows = (len(ims) + cols - 1) // cols
S = Image.new('RGB', (cols * (tw + 8) + 8, rows * (th + 8) + 8), (60, 60, 60))
dr = ImageDraw.Draw(S)
for i, (f, im) in enumerate(zip(fs, ims)):
    x = 8 + (i % cols) * (tw + 8); y = 8 + (i // cols) * (th + 8)
    S.paste(im.resize((tw, th)), (x, y))
    dr.rectangle([x, y, x + 70, y + 22], fill=(255, 255, 0))
    dr.text((x + 4, y + 4), os.path.basename(f)[2:-4], fill=(0, 0, 0))
S.save(out)
print(out, S.size)
