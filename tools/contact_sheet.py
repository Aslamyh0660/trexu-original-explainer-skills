# Tile stills (or frames grabbed from a video) into one labelled contact sheet you can LOOK at.
# usage: python tools/contact_sheet.py <folder of s_<sec>.png> out.jpg
#    or: python tools/contact_sheet.py --video out.mp4 out.jpg 24     (grabs 24 evenly spaced frames with ffmpeg)
import sys, glob, os, subprocess
from PIL import Image, ImageDraw
if sys.argv[1] == '--video':
    vid, out, n = sys.argv[2], sys.argv[3], int(sys.argv[4]) if len(sys.argv) > 4 else 24
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', vid], capture_output=True, text=True).stdout)
    os.makedirs('/tmp/cs', exist_ok=True); fs = []
    for i in range(n):
        t = dur * (i + 0.5) / n; f = f'/tmp/cs/s_{t:.1f}.jpg'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', vid, '-frames:v', '1', '-vf', 'scale=480:-1', f]); fs.append(f)
else:
    out = sys.argv[2]; fs = glob.glob(os.path.join(sys.argv[1], 's_*.*'))
fs = sorted(fs, key=lambda p: float(os.path.basename(p)[2:].rsplit('.', 1)[0]))
ims = [Image.open(f).convert('RGB').resize((480, 270)) for f in fs]
cols = 4; rows = (len(ims) + cols - 1) // cols
M = Image.new('RGB', (480 * cols, 270 * rows), 'white')
for i, (f, im) in enumerate(zip(fs, ims)):
    M.paste(im, ((i % cols) * 480, (i // cols) * 270))
    ImageDraw.Draw(M).text(((i % cols) * 480 + 6, (i // cols) * 270 + 6), os.path.basename(f)[2:].rsplit('.', 1)[0] + 's', fill='red')
M.save(out, quality=88); print(out)
