# Generates the 6 film-grain frames used by the Grain layer (public/grain/g0..g5.png). pip install numpy pillow
import numpy as np, os
from PIL import Image
os.makedirs('public/grain', exist_ok=True)
for i in range(6):
    n = np.random.default_rng(i).normal(128, 40, (1080, 1920)).clip(0, 255).astype('uint8')
    Image.fromarray(n, 'L').convert('RGB').save(f'public/grain/g{i}.png', optimize=True)
