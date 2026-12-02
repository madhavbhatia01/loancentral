from pathlib import Path
import json, textwrap
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = json.loads((ROOT / 'scripts' / 'core-ai-manifest.json').read_text(encoding='utf-8'))
OUT = ROOT / 'public' / 'images' / 'core-ai'
LOGO = Image.open(ROOT / 'public' / 'logo-theme.png').convert('RGBA')
FONT_PATH = 'C:/Windows/Fonts/arialbd.ttf'
FONT_SMALL = 'C:/Windows/Fonts/arial.ttf'

def font(path, size):
    try: return ImageFont.truetype(path, size)
    except OSError: return ImageFont.load_default()

def fit_logo(width=190):
    ratio = width / LOGO.width
    return LOGO.resize((width, max(1, int(LOGO.height * ratio))), Image.Resampling.LANCZOS)

def process(item):
    src = Path(item['source'])
    dst = OUT / f"{item['slug']}.png"
    im = Image.open(src).convert('RGBA').resize((1200, 630), Image.Resampling.LANCZOS)
    overlay = Image.new('RGBA', im.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    # Professional readable headline treatment, baked into the actual image.
    gradient = Image.new('RGBA', im.size, (0, 0, 0, 0))
    gd = ImageDraw.Draw(gradient)
    for y in range(250, 630):
        alpha = int(210 * ((y - 250) / 380))
        gd.line((0, y, 1200, y), fill=(4, 20, 43, alpha))
    overlay.alpha_composite(gradient)
    title_font = font(FONT_PATH, 48 if len(item['title']) < 42 else 39)
    subtitle_font = font(FONT_SMALL, 21)
    title = item['title']
    lines = textwrap.wrap(title, width=31 if len(title) > 42 else 36)
    y = 420 - (len(lines) - 1) * 28
    for line in lines:
        draw.text((54, y), line, font=title_font, fill=(255,255,255,255), stroke_width=1, stroke_fill=(0,0,0,100))
        y += 57
    draw.text((57, min(578, y + 2)), 'LoanCentral • Smart borrowing guides', font=subtitle_font, fill=(220,235,250,245))
    # Transparent logo + brand name, no opaque rectangle behind it.
    mark = fit_logo(180)
    alpha = mark.getchannel('A').filter(ImageFilter.GaussianBlur(1.2))
    shadow = Image.new('RGBA', mark.size, (0,0,0,0)); shadow.putalpha(alpha.point(lambda p: int(p * .35)))
    overlay.alpha_composite(shadow, (50, 32))
    overlay.alpha_composite(mark, (46, 27))
    out = Image.alpha_composite(im, overlay).convert('RGB')
    out.save(dst, quality=94, optimize=True)

for item in MANIFEST:
    process(item)
print(f'Branded {len(MANIFEST)} core AI photos with baked titles and transparent logo.')
