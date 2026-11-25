#!/usr/bin/env python3
"""Per-product photos for the catalogues that only exist as page images (implants-trauma, veterinary).
Photos are found as large blobs (thin text is eroded away). implants: blobs in reading order -> products on that page.
veterinary: each blob's printed code (OCR) is matched to the product SKU. Products it cannot place keep the page image.
usage: crop-pages.py   # rewrites src/data/catalogue-products.json, writes public/catalogue-products/*.webp
ponytail: foot-ankle pages are free-form layouts, skipped."""
import json, re, difflib, pathlib, subprocess, collections, tempfile
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ROOT = pathlib.Path(__file__).resolve().parent.parent
F = ROOT / 'src/data/catalogue-products.json'
OUT = ROOT / 'public/catalogue-products'

def blobs(im, want_min=0.02):
    g = np.asarray(im.convert('RGB')).astype(int)
    H, W, _ = g.shape
    ink = (g.min(axis=2) < 215) | ((g.max(axis=2) - g.min(axis=2)) > 40)
    ink[:int(H * .07)] = False; ink[int(H * .92):] = False; ink[:, :int(W * .04)] = False; ink[:, int(W * .96):] = False
    core = ndi.binary_erosion(ink, iterations=2)          # strips text strokes and rules
    core = ndi.binary_closing(ndi.binary_dilation(core, iterations=3), iterations=6)
    lab, n = ndi.label(core)
    out = []
    for i, sl in enumerate(ndi.find_objects(lab), 1):
        h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
        if h * w >= W * H * want_min and max(h, w) > 0.12 * max(W, H):
            out.append((sl[1].start, sl[0].start, sl[1].stop, sl[0].stop))
    return out

def save(im, box, pid):
    pad = 6
    x0, y0, x1, y1 = box
    c = im.crop((max(x0 - pad, 0), max(y0 - pad, 0), min(x1 + pad, im.width), min(y1 + pad, im.height))).convert('RGB')
    c.thumbnail((640, 640)); OUT.mkdir(parents=True, exist_ok=True)
    c.save(OUT / f'{pid}.webp', quality=82); return f'/catalogue-products/{pid}.webp'

def ocr(im):
    with tempfile.NamedTemporaryFile(suffix='.png') as t:
        im.save(t.name)
        return subprocess.run(['tesseract', t.name, '-', '--psm', '6'], capture_output=True, text=True).stdout

prods = json.loads(F.read_text())
todo = collections.defaultdict(list)
for p in prods:
    spec = next(s['value'] for s in p['specifications'] if s['key'] == 'Catalogue')
    m = re.match(r'([\w-]+) catalogue, page (\d+)', spec)
    if m.group(1) in ('implants-trauma', 'veterinary') and not p['images'][0].startswith('/catalogue-products'):
        todo[(m.group(1), int(m.group(2)))].append(p)

done = 0
for (cat, pg), ps in sorted(todo.items()):
    im = Image.open(ROOT / f'public/catalogues/pages/{cat}/{pg:03d}.webp').convert('RGB')
    bl = blobs(im)
    if not bl: continue
    if cat == 'implants-trauma':
        n = len(ps)
        if len(bl) < n: continue
        bl = sorted(sorted(bl, key=lambda b: -(b[2] - b[0]) * (b[3] - b[1]))[:n], key=lambda b: ((b[1] + b[3]) // 2 // (im.height * .2), b[0]))
        for p, b in zip(ps, bl):
            p['images'] = [save(im, b, f'{p["slug"]}-crop')]; done += 1
    else:
        # caption under each photo is a code or a name: score every (blob, product) pair, assign best-first
        norm = lambda t: re.sub(r'[^a-z0-9 ]', '', t.lower()).strip()
        cap = []
        for b in bl:
            band = im.crop((max(b[0] - 40, 0), b[3], min(b[2] + 40, im.width), min(b[3] + 90, im.height)))
            cap.append(ocr(band.resize((band.width * 3, band.height * 3), Image.LANCZOS)))
        pairs = []
        for i, txt in enumerate(cap):
            codes = set(re.findall(r'\d{2}-\d{3}-\d{2}', txt)); t = norm(txt)
            for p in ps:
                sc = 1.0 if p.get('sku') and p['sku'].split('-P')[0] in codes else \
                    difflib.SequenceMatcher(None, t, norm(p['name'])[:len(t) + 4]).ratio() if len(t) > 5 else 0
                if sc >= 0.55: pairs.append((sc, i, p))
        usedb, usedp = set(), set()
        for sc, i, p in sorted(pairs, key=lambda x: -x[0]):
            if i in usedb or id(p) in usedp: continue
            usedb.add(i); usedp.add(id(p))
            p['images'] = [save(im, bl[i], f'{p["slug"]}-crop')]; done += 1
F.write_text(json.dumps(prods))
print(f'{done} products now have their own cropped image')
