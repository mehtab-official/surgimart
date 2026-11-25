#!/usr/bin/env python3
"""Point each catalogue product at its own cropped photo (from extract-catalogue.py) instead of the whole catalogue page.
usage: merge-crops.py <crops.json>   -- matches per (catalogue, page) by SKU, then fuzzy name; updates src/data/catalogue-products.json."""
import json, re, sys, difflib, pathlib, collections
F = pathlib.Path(__file__).resolve().parent.parent / 'src/data/catalogue-products.json'
prods = json.loads(F.read_text()); crops = json.load(open(sys.argv[1]))
n = lambda s: re.sub(r'[^a-z0-9 ]', '', (s or '').lower()).strip()
by = collections.defaultdict(list)
for c in crops: by[(c['catalogue'], c['page'])].append(c)
hit = tot = 0
for p in prods:
    m = re.match(r'([\w-]+) catalogue, page (\d+)', next(s['value'] for s in p['specifications'] if s['key'] == 'Catalogue'))
    cand = by.get((m.group(1), int(m.group(2))))
    if not cand: continue
    tot += 1
    def score(c):
        r = difflib.SequenceMatcher(None, n(p['name']), n(c['name'])).ratio()
        if p.get('sku') and c.get('sku') and p['sku'].split('-P')[0] == c['sku']: r += 0.4
        return r - (0.15 if c.get('used') else 0)
    best = max(cand, key=score)
    if score(best) >= 0.55:
        best['used'] = True; p['images'] = [best['image']]; hit += 1
F.write_text(json.dumps(prods))
print(f'{hit}/{tot} products now have their own cropped image')
