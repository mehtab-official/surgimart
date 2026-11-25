#!/usr/bin/env python3
"""Extract products (name, code(s), description, one cropped image) from the instrument catalogue PDFs.
usage: extract-catalogue.py <pdf-dir> <crops.json>   (PDFs named in CATALOGS; recover with `git show HEAD:public/catalogues/<f>-catalogue.pdf`)
Writes public/catalogue-products/*.webp (one cropped photo per product) + crops.json, merged by scripts/merge-crops.mjs.
Layout rule: bold page header = sub-category, 2nd-largest bold = product title, plain text under it = description,
Code/Description tables = variants. # ponytail: heuristic; implants-trauma catalogue has no such layout and is skipped."""
import re, sys, json, subprocess, tempfile, pathlib, html
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_IMG = ROOT / 'public/catalogue-products'
# file, category, title font size, subtitle font size, header min size
CATALOGS = [  # pdf stem, catalogue slug (public/catalogues/pages/<slug>), title pt, subtitle pt, header min pt
    ('general-surgery', 'general-surgery', 15, 10, 20),
    ('ent-specialty', 'ent', 21, 14, 30),
    ('orthopedic-instruments', 'orthopedic', 21, 14, 30),
    ('master-surgical', 'neurosurgery', 21, 14, 30),
]
CODE = re.compile(r'^[A-Z]{2,}[A-Z0-9]*[-/][A-Za-z0-9][A-Za-z0-9\-/.]*$')
SCALE = 1.6  # render px per xml unit

def slug(s): return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

def parse(xml):
    pages = []
    fonts = {m.group(1): int(m.group(2)) for m in re.finditer(r'<fontspec id="(\d+)" size="(\d+)"', xml)}
    for pm in re.finditer(r'<page number="(\d+)"[^>]*height="(\d+)" width="(\d+)">(.*?)</page>', xml, re.S):
        body = pm.group(4)
        texts = []
        for m in re.finditer(r'<text top="(-?\d+)" left="(-?\d+)" width="(\d+)" height="(\d+)" font="(\d+)">(.*?)</text>', body):
            raw = m.group(6)
            t = html.unescape(re.sub(r'<[^>]+>', '', raw)).strip()
            if t: texts.append(dict(top=int(m.group(1)), left=int(m.group(2)), w=int(m.group(3)), h=int(m.group(4)),
                                    size=fonts[m.group(5)], bold='<b>' in raw, t=t))
        imgs = [dict(top=int(a), left=int(b), w=int(c), h=int(d)) for a, b, c, d in
                re.findall(r'<image top="(-?\d+)" left="(-?\d+)" width="(\d+)" height="(\d+)"', body)]
        pages.append(dict(n=int(pm.group(1)), H=int(pm.group(2)), W=int(pm.group(3)), texts=texts, imgs=imgs))
    return pages

def strip_rules(crop):
    """Drop blue table-header rules and trim white margins; returns None if nothing photo-like is left."""
    px, (w, h) = crop.load(), crop.size
    blue = lambda y: sum(1 for x in range(w) if px[x, y][2] > 140 and px[x, y][0] < 90) > w * 0.25
    ys = [y for y in range(h) if not blue(y)]
    if not ys: return None
    crop = crop.crop((0, min(ys), w, max(ys) + 1))
    bb = Image.eval(crop.convert('L'), lambda v: 255 if v < 235 else 0).getbbox()
    return crop.crop(bb) if bb else None

def merge_lines(lines):
    lines = sorted(lines, key=lambda x: x['top']); out = []
    for l in lines:
        if out and abs(l['left'] - out[-1][-1]['left']) < 40 and 0 < l['top'] - out[-1][-1]['top'] < l['size'] * 1.8: out[-1].append(l)
        else: out.append([l])
    return out

def run(pdf, cat, TS, SS, HS, products, seen):
    key = cat
    tmp = pathlib.Path(tempfile.mkdtemp())
    # no -i: image tags (positions) are needed; pdftohtml dumps the image files into cwd=tmp
    xml = subprocess.run(['pdftohtml', '-xml', '-stdout', str(pdf)], capture_output=True, text=True, cwd=tmp).stdout
    pages = parse(xml)
    W = int(pages[0]['W'] * SCALE)
    subprocess.run(['pdftoppm', '-r', '110', '-scale-to-x', str(W), '-scale-to-y', '-1', '-png', str(pdf), str(tmp / 'p')], check=True)
    sub = ''
    for pg in pages:
        H, texts = pg['H'], [t for t in pg['texts'] if t['top'] < pg['H'] * 0.94]
        hdr = [t for t in texts if t['bold'] and t['size'] >= HS and t['top'] < H * 0.2]
        if hdr: sub = ' '.join(t['t'] for t in sorted(hdr, key=lambda x: x['top'])).strip().title() if hdr else sub
        titles = merge_lines([t for t in texts if t['bold'] and t['size'] == TS])
        if not titles: continue
        png = sorted(tmp.glob('p-*.png'))[pg['n'] - 1]
        im = Image.open(png).convert('RGB')
        for i, tl in enumerate(titles):
            L = tl[0]['left']; top = tl[0]['top']
            same = [o for o in titles if abs(o[0]['left'] - L) < pg['W'] * 0.25]
            below = [o[0]['top'] for o in same if o[0]['top'] > top + 5]
            bot = min(below) if below else H * 0.94
            right = min([o[0]['left'] for o in titles if o[0]['left'] > L + 40] or [pg['W']])
            name = ' '.join(re.sub(r'\s+', ' ', x['t']) for x in tl).strip()
            inreg = lambda x: top <= x['top'] < bot and L - 15 <= x['left'] < right - 5
            reg = [t for t in texts if inreg(t) and t not in tl]
            subt = ' '.join(t['t'] for t in sorted(reg, key=lambda x: x['top'])
                            if not t['bold'] and t['size'] == SS and t['top'] < top + tl[-1]['size'] * 4 + (SS * 3)).strip()
            codes = []
            for c in [t for t in reg if CODE.match(t['t'])]:
                d = ' '.join(t['t'] for t in sorted(reg, key=lambda x: x['left'])
                             if abs(t['top'] - c['top']) <= 3 and t['left'] > c['left'] + c['w'] - 1 and t['left'] < c['left'] + 60 + c['w'] and not CODE.match(t['t']))
                codes.append(dict(code=c['t'], desc=d.strip()))
            # photo sits above its Code/Description table; page-sized background images are not photos
            code_top = min([t['top'] for t in reg if t['t'] == 'Code' and t['bold']] or [bot])
            def pick(limit, strict):
                return [m for m in pg['imgs'] if m['h'] > H * 0.02 and m['w'] > pg['W'] * 0.05
                        and not (m['w'] > pg['W'] * 0.7 and m['h'] > H * 0.3)
                        and not (strict is False and m['h'] < H * 0.012)
                        and top <= m['top'] + m['h'] / 2 < limit and L - 25 <= m['left'] + m['w'] / 2 < right]
            ims = pick(code_top, True)
            if not ims:  # fallback: only the single biggest image in the cell, so table strips are not pulled in
                c = pick(bot, False)
                ims = [max(c, key=lambda m: m['w'] * m['h'])] if c else []
            if ims:
                x0, y0 = min(m['left'] for m in ims), min(m['top'] for m in ims)
                x1, y1 = max(m['left'] + m['w'] for m in ims), max(m['top'] + m['h'] for m in ims)
            else:  # photos are baked into a page-sized background: cut the band between the heading text and the table
                ys = [t['top'] + t['h'] for t in tl] + [t['top'] + t['h'] for t in reg if not t['bold'] and t['size'] == SS and t['top'] < top + 120]
                x0, y0, x1, y1 = L - 10, max(ys) + 3, right - 10, code_top - 3
                if y1 - y0 < 25: continue
            box = tuple(int(v * SCALE) for v in (max(x0 - 3, 0), max(y0 - 3, 0), x1 + 3, y1 + 3))
            crop = im.crop(box)
            if not ims:  # trim white margins; skip empty bands
                crop = strip_rules(crop)
            if crop is None or crop.width < 40 or crop.height < 40: continue
            crop.thumbnail((640, 640))
            base = slug(name)
            sku = codes[0]['code'] if codes else None
            pid = f'{slug(sku or "x")}-{base}'[:80]
            seen[pid] = seen.get(pid, 0) + 1
            if seen[pid] > 1: pid += f'-{seen[pid]}'
            OUT_IMG.mkdir(parents=True, exist_ok=True)
            crop.save(OUT_IMG / f'{pid}.webp', quality=82)
            products.append(dict(name=name, sku=sku, image=f'/catalogue-products/{pid}.webp', catalogue=key, page=pg['n']))

if __name__ == '__main__':
    d = pathlib.Path(sys.argv[1]); products = []; seen = {}
    for f, cat, ts, ss, hs in CATALOGS:
        run(d / f'{f}.pdf', cat, ts, ss, hs, products, seen)
        print(f, len(products), file=sys.stderr)
    (pathlib.Path(sys.argv[2])).write_text(json.dumps(products, indent=1, ensure_ascii=False))
