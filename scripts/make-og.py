"""Genera public/og.png (tarjeta para compartir) y public/apple-touch-icon.png.

Uso: python scripts/make-og.py  (requiere Pillow; usa la fuente instalada en node_modules).
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter

FONT = 'node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2'
ICONS = ['scriptoria', 'qr-studio', 'phonelog', 'wesh', 'popli', 'mundo-de-los-caidos', 'wave',
         'popspace', 'kivo', 'redpoll', 'oriol', 'cuida', 'hogaria', 'audi-toria']


def font(size, weight, width=88):
    f = ImageFont.truetype(FONT, size)
    f.set_variation_by_axes([min(96, size), weight, width])  # opsz, wght, wdth
    return f


def main():
    W, H = 1200, 630
    bg = Image.new('RGB', (W, H), (31, 59, 51))
    noise = Image.effect_noise((W, H), 18).convert('L')
    bg = Image.composite(Image.new('RGB', (W, H), (36, 66, 57)), bg, noise.point(lambda v: 60 if v > 128 else 0))
    light = Image.new('L', (W, H), 0)
    ImageDraw.Draw(light).ellipse((150, -380, 1050, 260), fill=60)
    bg = Image.composite(Image.new('RGB', (W, H), (70, 90, 70)), bg, light.filter(ImageFilter.GaussianBlur(90)))

    px, py, pw, ph = 70, 62, 900, 200
    brass = Image.open('public/material/laton.webp').convert('RGB').resize((pw, ph * 2)).crop((0, 40, pw, 40 + ph))
    shadow = Image.new('L', (W, H), 0)
    ImageDraw.Draw(shadow).rounded_rectangle((px, py + 14, px + pw, py + ph + 14), 12, fill=150)
    bg = Image.composite(Image.new('RGB', (W, H), (8, 16, 12)), bg, shadow.filter(ImageFilter.GaussianBlur(14)))
    mask = Image.new('L', (pw, ph), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, pw - 1, ph - 1), 10, fill=255)
    bg.paste(brass, (px, py), mask)

    d = ImageDraw.Draw(bg)
    for sx, sy in [(px + 16, py + 16), (px + pw - 16, py + 16), (px + 16, py + ph - 16), (px + pw - 16, py + ph - 16)]:
        d.ellipse((sx - 7, sy - 7, sx + 7, sy + 7), fill=(184, 146, 74), outline=(110, 80, 25))
        d.line((sx - 5, sy + 5, sx + 5, sy - 5), fill=(74, 53, 16), width=2)
    name, role = font(66, 760), font(30, 620, 95)
    for (ox, oy), col in [((0, 2), (255, 244, 214)), ((0, 0), (74, 53, 16))]:
        d.text((px + 52 + ox, py + 42 + oy), 'Michael Steven Velásquez', font=name, fill=col)
        d.text((px + 54 + ox, py + 130 + oy), 'Desarrollador de software · creador de Voran', font=role, fill=col)

    size = 72
    gap = (W - 140 - 7 * size) // 6
    for i, slug in enumerate(ICONS):
        row, col = divmod(i, 7)
        x, y = 70 + col * (size + gap), 330 + row * 136
        icon = Image.open(f'public/apps/{slug}/icon.webp').convert('RGBA').resize((size, size), Image.LANCZOS)
        round_mask = Image.new('L', (size, size), 0)
        ImageDraw.Draw(round_mask).rounded_rectangle((0, 0, size - 1, size - 1), 17, fill=255)
        pool = Image.new('L', (W, H), 0)
        ImageDraw.Draw(pool).ellipse((x + 4, y + size - 2, x + size - 4, y + size + 10), fill=170)
        bg = Image.composite(Image.new('RGB', (W, H), (5, 10, 8)), bg, pool.filter(ImageFilter.GaussianBlur(5)))
        bg.paste(icon, (x, y), Image.composite(icon.getchannel('A'), Image.new('L', (size, size), 0), round_mask))
        d = ImageDraw.Draw(bg)
        d.rectangle((60, y + size + 4, W - 60, y + size + 7), fill=(201, 164, 92))
        d.rectangle((60, y + size + 8, W - 60, y + size + 16), fill=(22, 48, 42))
    d.text((W - 70, H - 46), 'maicolthevlz.github.io', font=font(26, 600, 100), fill=(233, 236, 228), anchor='rs')
    bg.save('public/og.png', optimize=True)

    touch = Image.new('RGB', (180, 180), (31, 59, 51))
    disc = Image.open('public/material/laton.webp').convert('RGB').resize((136, 136))
    disc_mask = Image.new('L', (136, 136), 0)
    ImageDraw.Draw(disc_mask).ellipse((0, 0, 135, 135), fill=255)
    touch.paste(disc, (22, 22), disc_mask)
    ImageDraw.Draw(touch).line([(60, 58), (90, 122), (120, 58)], fill=(74, 53, 16), width=16, joint='curve')
    touch.save('public/apple-touch-icon.png', optimize=True)


if __name__ == '__main__':
    main()
