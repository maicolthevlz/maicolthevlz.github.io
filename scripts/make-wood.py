"""Genera public/material/madera.webp: nogal oscuro con veta, para el letrero y los estantes.

Uso: python scripts/make-wood.py  (requiere Pillow y numpy). Es procedural y reproducible (semilla fija).
"""
import numpy as np
from PIL import Image, ImageFilter

W, H = 1600, 520
rng = np.random.default_rng(7)


def smooth_noise(w, h, scale, stretch=1):
    small = rng.random((max(2, h // scale), max(2, w // (scale * stretch))))
    img = Image.fromarray((small * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
    return np.asarray(img, dtype=np.float32) / 255.0


def main():
    y = np.linspace(0, 1, H, dtype=np.float32)[:, None]
    x = np.linspace(0, 1, W, dtype=np.float32)[None, :]
    warp = smooth_noise(W, H, 60, 6) * 0.8 + smooth_noise(W, H, 20, 8) * 0.2
    # Vetas largas en horizontal, deformadas por el ruido.
    rings = np.sin((y * 13 + warp * 2.2) * np.pi * 2)
    rings = (rings + 1) / 2
    fine = smooth_noise(W, H, 2, 40) * 0.6 + smooth_noise(W, H, 1, 90) * 0.4
    streak = smooth_noise(W, H, 8, 30)

    t = 0.45 * rings ** 3 + 0.3 * fine + 0.25 * streak
    dark = np.array([44, 27, 16], dtype=np.float32)
    mid = np.array([86, 55, 33], dtype=np.float32)
    light = np.array([120, 80, 48], dtype=np.float32)
    t3 = t[..., None]
    col = np.where(t3 < 0.5, dark + (mid - dark) * (t3 / 0.5), mid + (light - mid) * ((t3 - 0.5) / 0.5))
    # Poros: puntitos oscuros alineados con la veta.
    pores = (rng.random((H, W)) > 0.985).astype(np.float32)
    pores = np.asarray(Image.fromarray((pores * 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(1)), dtype=np.float32) / 255
    col *= (1 - 0.35 * pores[..., None])
    img = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8), 'RGB')
    img = img.filter(ImageFilter.GaussianBlur(0.6))
    img.save('public/material/madera.webp', quality=82, method=6)
    print('public/material/madera.webp', img.size)


if __name__ == '__main__':
    main()
