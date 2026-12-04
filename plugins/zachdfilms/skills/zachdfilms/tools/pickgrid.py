#!/usr/bin/env python3
"""Draw a page of 20 styles as one numbered picture, so the user picks by number in chat.

    python3 pickgrid.py                      # styles 1-20  -> pick-page1.jpg
    python3 pickgrid.py --page 2             # styles 21-40
    python3 pickgrid.py --for "coffee shop"  # best fits for a business first, then the rest
    python3 pickgrid.py --search neon        # styles whose name, look or uses mention "neon"
    python3 pickgrid.py --only 97,18,12      # exactly these, in this order

Writes pick-page<N>.jpg in the current folder (or --out) and prints the numbers shown. Needs Pillow (pip install pillow).
"""
import argparse, colorsys, json, re, sys
from pathlib import Path

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    sys.exit('needs Pillow: pip install pillow')

STYLES = Path(__file__).resolve().parent.parent / 'styles'
TW, TH, GAP, COLS, PAGE = 270, 480, 14, 5, 20
FONTS = ['/usr/share/fonts/opentype/inter/Inter-Bold.otf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
         '/System/Library/Fonts/Supplemental/Arial Bold.ttf', '/Library/Fonts/Arial Bold.ttf', 'C:/Windows/Fonts/arialbd.ttf']
SYN = {'restaurant': 'restaurants food', 'cafe': 'cafés food', 'coffee': 'cafés', 'bakery': 'bakeries food',
       'bar': 'bars nightlife', 'pub': 'bars nightlife', 'nightclub': 'nightlife bars', 'club': 'nightlife',
       'dentist': 'clinics health', 'doctor': 'clinics health', 'spa': 'wellness beauty', 'salon': 'beauty',
       'barber': 'barbershops', 'gym': 'gyms fitness sport', 'yoga': 'wellness fitness', 'lawyer': 'law',
       'accountant': 'finance', 'bank': 'banks finance', 'estate': 'real estate', 'property': 'real estate',
       'builder': 'construction', 'plumber': 'hardware construction', 'school': 'schools education',
       'tutor': 'tutoring education', 'coach': 'coaching', 'app': 'apps saas', 'software': 'saas tech',
       'boutique': 'boutiques fashion', 'clothing': 'fashion', 'hotel': 'boutique hotels travel',
       'car': 'automotive cars', 'garage': 'automotive cars', 'wedding': 'weddings', 'florist': 'florists',
       'toy': 'toy shops kids', 'brewery': 'breweries', 'game': 'gaming games', 'podcast': 'podcasts'}
STOP = {'shop', 'store', 'business', 'agency', 'company', 'firm', 'studio', 'service', 'the', 'and', 'local', 'small'}


def stem(w):
    w = w.lower().replace('é', 'e')
    return re.sub(r'(es|s)$', '', re.sub(r'ies$', 'y', w))


def words_of(text):
    return [w for w in re.split(r'[^a-zé0-9]+', text.lower()) if w]


def rank_for(styles, biz):
    ws = [w for w in words_of(biz) if len(w) > 2]
    ws = [stem(x) for w in ws for x in [w, *SYN.get(stem(w), SYN.get(w, '')).split()] if x]
    ws = [w for w in ws if w not in STOP]

    def score(s):
        suits = {stem(w) for w in words_of(s['suits'])}
        look = {stem(w) for w in words_of(s['look'])}
        return sum(3 if w in suits else 1 if w in look else 0 for w in ws)
    scored = sorted(((score(s), s['made'] == 'ai', s['n'], s) for s in styles), key=lambda t: (-t[0], t[1], t[2]))
    best = [s for sc, _, _, s in scored if sc >= 3]
    return best + [s for s in styles if s not in best], [s['n'] for s in best[:3]]


def font(size):
    for f in FONTS:
        if Path(f).exists():
            return ImageFont.truetype(f, size)
    return ImageFont.load_default(size=size)


def wrap(draw, text, f, width):
    lines, line = [], ''
    for w in text.split():
        t = (line + ' ' + w).strip()
        if draw.textlength(t, font=f) <= width:
            line = t
        else:
            lines.append(line)
            line = w
    return lines + [line]


def tile(s):
    im = Image.new('RGB', (TW, TH), '#171921')
    if s.get('thumb') and (STYLES / s['thumb']).exists():
        src = Image.open(STYLES / s['thumb']).convert('RGB')
        r = max(TW / src.width, TH / src.height)
        src = src.resize((round(src.width * r), round(src.height * r)), Image.LANCZOS)
        im.paste(src, ((TW - src.width) // 2, (TH - src.height) // 2))
    else:
        h = sum(map(ord, s['name'])) % 360 / 360
        top, bot = colorsys.hls_to_rgb(h, .38, .5), colorsys.hls_to_rgb((h + .16) % 1, .14, .45)
        d = ImageDraw.Draw(im)
        for y in range(TH):
            k = y / TH
            d.line([(0, y), (TW, y)], fill=tuple(int(255 * (a * (1 - k) + b * k)) for a, b in zip(top, bot)))
        f = font(26)
        lines = wrap(d, s['name'], f, TW - 36)
        y = TH // 2 - len(lines) * 17
        for ln in lines:
            d.text(((TW - d.textlength(ln, font=f)) / 2, y), ln, font=f, fill='white')
            y += 34
    d = ImageDraw.Draw(im, 'RGBA')
    for i in range(140):
        d.line([(0, TH - 140 + i), (TW, TH - 140 + i)], fill=(0, 0, 0, int(225 * i / 140)))
    f, small = font(20), font(15)
    y = TH - 16 - 19 * 2
    for ln in wrap(d, s['name'], f, TW - 24)[:2][::-1]:
        y -= 24
        d.text((12, y + 2), ln, font=f, fill='white')
    d.text((12, TH - 30), ('engine' if s['made'] != 'ai' else 'AI') + (' sketch' if s.get('preview') == 'drawn' else '') + ' · ' + s['suits'][:26], font=small, fill=(205, 210, 222))
    label, nf = str(s['n']), font(24)
    w = max(46, d.textlength(label, font=nf) + 22)
    d.rounded_rectangle([10, 10, 10 + w, 56], radius=23, fill='#ffcf3f')
    d.text((10 + (w - d.textlength(label, font=nf)) / 2, 18), label, font=nf, fill='#111')
    return im


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--page', type=int, default=1)
    ap.add_argument('--for', dest='biz')
    ap.add_argument('--search')
    ap.add_argument('--only')
    ap.add_argument('--out')
    a = ap.parse_args()
    styles = json.loads((STYLES / 'styles.json').read_text())
    title, rec = 'Pick by number', []
    if a.only:
        by = {s['n']: s for s in styles}
        view = [by[int(n)] for n in a.only.replace('+', ',').split(',') if n.strip() and int(n) in by]
    elif a.biz:
        view, rec = rank_for(styles, a.biz)
        title = f'Best fits for "{a.biz}" first'
    elif a.search:
        q = a.search.lower()
        view = [s for s in styles if q in (s['name'] + ' ' + s['look'] + ' ' + s['suits']).lower()]
        title = f'Styles matching "{a.search}"'
    else:
        view = styles
    pages = max(1, -(-len(view) // PAGE))
    page = view[(a.page - 1) * PAGE:a.page * PAGE]
    if not page:
        sys.exit(f'nothing on page {a.page} (there are {pages} page(s))')
    rows = -(-len(page) // COLS)
    W, top = COLS * TW + (COLS + 1) * GAP, 92
    sheet = Image.new('RGB', (W, top + rows * (TH + GAP) + GAP), '#0e0f13')
    d = ImageDraw.Draw(sheet)
    d.text((GAP + 4, 18), f'{title}  ·  page {a.page} of {pages}', font=font(30), fill='white')
    hint = 'Reply with numbers, e.g. "1 + 4 + 8", or "more" for the next 20.'
    if rec:
        hint = 'Suggested: ' + ' + '.join(map(str, rec)) + '.  ' + hint
    d.text((GAP + 4, 56), hint, font=font(18), fill=(154, 161, 178))
    for i, s in enumerate(page):
        sheet.paste(tile(s), (GAP + (i % COLS) * (TW + GAP), top + (i // COLS) * (TH + GAP)))
    out = Path(a.out or f'pick-page{a.page}.jpg')
    sheet.save(out, quality=84)
    print(f'{out}  shows: {", ".join(str(s["n"]) for s in page)}' + (f'  suggested: {"+".join(map(str, rec))}' if rec else ''))


if __name__ == '__main__':
    main()
