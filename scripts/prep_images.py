"""Convert source images into web-ready WebP files under public/img."""
import sys, os
from PIL import Image
import numpy as np

SRC = '/home/claude/src'
PDF = '/home/claude/work/pdfimg'
PAC = '/home/claude/site-vitrine/src/images'
OUT = '/home/claude/site/public/img'

PAPER2 = np.array([0xD9, 0xDB, 0xD4])
SIGNAL = np.array([0x2E, 0x3B, 0xFF])
INK = np.array([0, 0, 0])

def save(im, dest, maxw=1600, maxh=1600, q=80, keep_alpha=False):
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    if not keep_alpha and im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        bg = Image.new('RGBA', im.size, (0xE6, 0xE7, 0xE2, 255))
        bg.alpha_composite(im)
        im = bg.convert('RGB')
    elif keep_alpha:
        im = im.convert('RGBA')
    else:
        im = im.convert('RGB')
    im.thumbnail((maxw, maxh), Image.LANCZOS)
    im.save(dest, 'WEBP', quality=q, method=6)
    print(dest, im.size, os.path.getsize(dest) // 1024, 'KB')

def recolor_viridis_map(src, dest, crop=None):
    """Re-ink a two-class viridis decision map: yellow -> signal, purple -> paper."""
    im = Image.open(src).convert('RGB')
    if crop:
        im = im.crop(crop)
    a = np.asarray(im).astype(float)
    yellow = np.array([253, 231, 37.])
    purple = np.array([68, 1, 84.])
    dy = np.linalg.norm(a - yellow, axis=2)
    dp = np.linalg.norm(a - purple, axis=2)
    t = np.clip(dp / (dy + dp + 1e-6), 0, 1)[..., None]  # 1 = yellow
    out = PAPER2 * (1 - t) + SIGNAL * t
    # keep axes / text (greys & whites) roughly as they were, mapped to ink/paper
    grey = (np.abs(a[..., 0] - a[..., 1]) < 18) & (np.abs(a[..., 1] - a[..., 2]) < 18)
    lum = a.mean(axis=2, keepdims=True) / 255
    greyc = INK * (1 - lum) + np.array([0xE6, 0xE7, 0xE2]) * lum
    out = np.where(grey[..., None], greyc, out)
    save(Image.fromarray(out.astype('uint8')), dest)

J = os.path.join
# --- Ray tracer
rt = J(SRC, 'slzr23_Ray_Tracer/raytracer')
for n in ['dragon3', 'final', 'tp64', 'tp63', 'tp61-dir', 'tp51-diffuse', 'tp62-2', 'mascene',
          'tp31', 'tp41-point', 'tp51-specular', 'tp55', 'tp45']:
    save(Image.open(J(rt, n + '.png')), J(OUT, 'raytracer', n + '.webp'), maxw=1920, q=85)

# --- Neural networks (report figures)
maps = {'ground-truth': '003-002', 'net-2-3-3-3-1': '004-004', 'net-2-7-7-7-1': '004-006',
        'net-2-15-15-1': '004-008', 'net-2-3-15-15-1': '005-011', 'net-2-15-15-3-1': '005-013',
        'net-2-40-1': '005-015', 'net-2-20-20-1': '006-017', 'net-2-5-4-4-4-4-1': '006-019'}
for name, idx in maps.items():
    p = J(PDF, f'img-{idx}.png')
    if os.path.exists(p):
        recolor_viridis_map(p, J(OUT, 'neural', name + '.webp'))
for name, idx in {'lr-sweep-error': '007-020', 'lr-sweep-accuracy': '007-021', 'width-curves': '009-024',
                  'order-error': '011-027', 'order-accuracy': '011-028', 'four-classes': '015-040',
                  'five-classes': '016-045', 'separation-lines': '017-046', 'six-classes-data': '018-047',
                  'six-classes-prediction': '018-048', 'six-classes-error': '018-049', 'network-diagram': '004-007',
                  'pooling': '019-050', 'cathedral': '022-058', 'filter-blur': '021-053', 'filter-edges-h': '022-060',
                  'filter-edges-v': '023-063', 'filter-5': '023-064'}.items():
    p = J(PDF, f'img-{idx}.png')
    if os.path.exists(p):
        save(Image.open(p), J(OUT, 'neural', name + '.webp'))

# --- PACTE
for n, mh in [('home-page-tel-face.png', 1400), ('mockup-commerce-droite.png', 1400), ('mockup-mairiepage.png', 1400),
              ('fidelisation-clients-carte-digital.png', 1200), ('phone-notif.png', 1400), ('schema-system-pacte.jpeg', 1600),
              ('tel-commerce.png', 1400), ('home-page-tel.png', 1400), ('mockup-commerce-gauche.png', 1400),
              ('promotion-claix-notification.png', 1400), ('main-logo.png', 900)]:
    save(Image.open(J(PAC, n)), J(OUT, 'pacte', os.path.splitext(n)[0] + '.webp'), maxw=1600, maxh=mh, keep_alpha=True)

# --- Second brain
sb = J(SRC, 'slzr23_second-brain/docs/screenshots')
for n in ['sport', 'pensees', 'finance']:
    save(Image.open(J(sb, n + '.png')), J(OUT, 'second-brain', n + '.webp'), q=88)

# --- Bacterix
bx = J(SRC, 'StMa-Info-Tech_BACTERIX/bacterix 2')
save(Image.open(J(bx, 'image/interface.jpeg')), J(OUT, 'bacterix', 'interface.webp'))
save(Image.open(J(bx, '1706205649210.jpeg')), J(OUT, 'bacterix', 'prize.webp'))
save(Image.open(J(bx, 'image/BACTERIX_img.png')), J(OUT, 'bacterix', 'title.webp'))

# --- GreenLedger
gl = J(SRC, 'slzr23_GreenLedger/front/assets')
save(Image.open(J(gl, 'Logo_baniere.png')), J(OUT, 'greenledger', 'banner.webp'), keep_alpha=True)
save(Image.open(J(gl, 'CreditCarbone.png')), J(OUT, 'greenledger', 'credit.webp'), maxw=1000, keep_alpha=True)

# --- Seismograph
sm = J(SRC, 'slzr23_CPP_SISMOGRAPHE')
save(Image.open(J(sm, 'sismo_photo_1.jpg')), J(OUT, 'seismograph', 'rig.webp'))
save(Image.open(J(sm, 'WhatsApp Image 2025-04-22 à 15.11.46_8885d3bb.jpg')), J(OUT, 'seismograph', 'detail.webp'))
save(Image.open(J(sm, 'image (9) (1).png')), J(OUT, 'seismograph', 'wiring.webp'))
for n in ['oscillations_final', 'comparaison', 'BODE32']:
    save(Image.open(J(sm, n + '.png')), J(OUT, 'seismograph', n.lower() + '.webp'))
