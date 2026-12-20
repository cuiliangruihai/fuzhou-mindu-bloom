#!/usr/bin/env node
/**
 * 4K / High-Craft Asset Processing Pipeline for 《闽都窨韵 · MINDU & BLOOM》
 *
 * Subcommands:
 *   generate-linens <outDir>              Generate seamless 512x512 orthogonal ramie-linen weave WebPs
 *   export-hero     <src> <out>           Export 2560x1440 hero-scene.webp & audit left copy pocket WCAG
 *   key-blue        <src> <out>           Chroma-blue matte + smart despill + bleed -> hero-near.webp
 *   key-white       <src> <out> [warm|dark]  White-studio un-premultiply matte -> corner-sprig.webp
 *   build-pedestal  <out>                 3D-shaded sunlit carved travertine pedestal -> stone-pedestal.webp
 *   build-atelier   <heroNear> <sprig> <out> Composite 9:16 right-border branch -> atelier-near.webp
 *   inspect         <assetsDir> <sheetOut>  Verify dimensions, alpha bounds, and render QA sheets
 */

import { execFileSync } from 'node:child_process';

const PY_SCRIPT = String.raw`
import sys, os, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
from scipy import ndimage

def save_webp_rgba(arr_u8, out_path, quality=92, lossless=False):
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    img = Image.fromarray(arr_u8, mode='RGBA')
    img.save(out_path, format='WEBP', quality=quality, lossless=lossless, exact=True, method=6)
    size_kb = os.path.getsize(out_path) / 1024.0
    print(f"Saved RGBA WebP -> {out_path} ({img.width}x{img.height}, {size_kb:.1f} KB)")

def save_webp_rgb(arr_u8, out_path, quality=92):
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    img = Image.fromarray(arr_u8, mode='RGB')
    img.save(out_path, format='WEBP', quality=quality, method=6)
    size_kb = os.path.getsize(out_path) / 1024.0
    print(f"Saved RGB WebP -> {out_path} ({img.width}x{img.height}, {size_kb:.1f} KB)")

def wcag_luma(rgb):
    c = np.clip(rgb, 0.0, 255.0) / 255.0
    lin = np.where(c <= 0.03928, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * lin[..., 0] + 0.7152 * lin[..., 1] + 0.0722 * lin[..., 2]

def wcag_ratio(l1, l2):
    return (max(l1, l2) + 0.05) / (min(l1, l2) + 0.05)

def dilate_rgb_into_transparent(rgba, solid_thresh=200, bg_blend_rgb=None, bg_blend_strength=0.0):
    alpha = rgba[:, :, 3]
    solid = alpha >= solid_thresh
    if not np.any(solid):
        return rgba
    _, indices = ndimage.distance_transform_edt(~solid, return_indices=True)
    nearest_rgb = rgba[indices[0], indices[1], :3].astype(np.float32)

    out = rgba.copy()
    zero_mask = alpha == 0
    if bg_blend_rgb is not None and bg_blend_strength > 0:
        bcol = np.array(bg_blend_rgb, dtype=np.float32).reshape(1, 1, 3)
        fill_rgb = nearest_rgb * (1.0 - bg_blend_strength) + bcol * bg_blend_strength
    else:
        fill_rgb = nearest_rgb
    out[zero_mask, :3] = np.clip(np.round(fill_rgb[zero_mask]), 0, 255).astype(np.uint8)
    return out

def inspect_alpha_array(rgba, label):
    h, w, _ = rgba.shape
    a = rgba[:, :, 3]
    total = h * w
    trans_pct = 100.0 * np.sum(a == 0) / total
    vis_x = np.mean(a > 20, axis=0)
    vis_y = np.mean(a > 20, axis=1)
    xs = np.where(vis_x > 0.01)[0]
    ys = np.where(vis_y > 0.01)[0]
    x_span = f"{xs[0]/w*100:.1f}%..{xs[-1]/w*100:.1f}%" if len(xs) else "empty"
    y_span = f"{ys[0]/h*100:.1f}%..{ys[-1]/h*100:.1f}%" if len(ys) else "empty"

    anchors = []
    if np.mean(a[:, :4] > 180) > 0.03: anchors.append("left")
    if np.mean(a[:, -4:] > 180) > 0.03: anchors.append("right")
    if np.mean(a[:4, :] > 180) > 0.03: anchors.append("top")
    if np.mean(a[-4:, :] > 180) > 0.03: anchors.append("bottom")
    print(f"  [ALPHA] {label}: {w}x{h}, transparent={trans_pct:.1f}%, anchors={anchors or ['none']}, X={x_span}, Y={y_span}")

def make_periodic_noise_1d(n, sigma, seed):
    rng = np.random.default_rng(seed)
    v = rng.standard_normal(n)
    return ndimage.gaussian_filter1d(v, sigma=sigma, mode='wrap')

def make_periodic_noise_2d(h, w, sigma, seed):
    rng = np.random.default_rng(seed)
    v = rng.standard_normal((h, w))
    return ndimage.gaussian_filter(v, sigma=sigma, mode='wrap')

def synth_orthogonal_linen(size=512, pitch=4, base_rgb=(241, 235, 223), contrast=1.0, seed=42):
    """True orthogonal Aida / hand-loomed ramie cloth weave (zero diagonal twill stripes)."""
    assert size % pitch == 0
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32)

    # Distance from each yarn centerline within each 4px cell [0..pitch)
    fx = (xx % pitch) / pitch  # 0..1
    fy = (yy % pitch) / pitch  # 0..1

    # Yarn profiles: crisp rounded linen fibers centered inside each cell, grooves at cell borders (0)
    warp_prof = np.power(np.sin(np.pi * fx), 0.55)   # vertical warp thread
    weft_prof = np.power(np.sin(np.pi * fy), 0.55)   # horizontal weft thread

    # Pinhole pore right at the corner intersection (fx near 0 and fy near 0) — iconic cross-stitch linen feel!
    dx = np.minimum(fx, 1.0 - fx) * 2.0
    dy = np.minimum(fy, 1.0 - fy) * 2.0
    pore = np.exp(-((dx ** 2 + dy ** 2) / 0.14))

    # Crisp orthogonal grid lines (fine woven groove along vertical and horizontal thread seams)
    grid_v = np.exp(-(dx ** 2) / 0.10)
    grid_h = np.exp(-(dy ** 2) / 0.10)

    # Subtle per-thread slub (hand-spun ramie thickness variation — ultra-subtle so tiling has ZERO plaid bands!)
    n_t = size // pitch
    warp_slub = np.repeat(make_periodic_noise_1d(n_t, 0.5, seed + 1), pitch)[None, :]
    weft_slub = np.repeat(make_periodic_noise_1d(n_t, 0.5, seed + 2), pitch)[:, None]

    # Along-thread natural organic ramie fiber twist/thickness modulation
    warp_along = np.repeat(make_periodic_noise_2d(size, n_t, (9.0, 0.3), seed + 3), pitch, axis=1)
    weft_along = np.repeat(make_periodic_noise_2d(n_t, size, (0.3, 9.0), seed + 4), pitch, axis=0)

    # Subtle highlight at thread crown + subtle shadow in grooves and pinholes
    crown = (warp_prof + weft_prof) * 0.5
    weave_val = (
        (crown - np.mean(crown)) * 11.5
        - (grid_v + grid_h) * 4.4
        - pore * 9.0
        + warp_slub * warp_prof * 0.95
        + weft_slub * weft_prof * 0.95
        + (warp_along * warp_prof + weft_along * weft_prof) * 1.45
    )

    # Fine micro fiber grain + whisper-subtle large tonal continuity (zero tile repeat!)
    micro = make_periodic_noise_2d(size, size, 0.55, seed + 5) * 1.6
    mottle = make_periodic_noise_2d(size, size, 48.0, seed + 6) * 0.65
    delta = (weave_val + micro + mottle) * contrast

    # Slight warm-ochre tint in grooves/pores for authentic unbleached museum ramie feel
    groove_warm = (grid_v + grid_h + pore) * contrast
    r = base_rgb[0] + delta + groove_warm * 0.3
    g = base_rgb[1] + delta - groove_warm * 0.1
    b = base_rgb[2] + delta - groove_warm * 0.8

    rgb = np.stack([r, g, b], axis=-1)
    return np.clip(np.round(rgb), 0, 255).astype(np.uint8)

def cmd_generate_linens(out_dir):
    # Warm museum ramie-linen matching #f3ede2 (orthogonal 4px weave, crisp & tactile, high WCAG contrast)
    warm = synth_orthogonal_linen(size=512, pitch=4, base_rgb=(244, 238, 227), contrast=0.82, seed=107)
    save_webp_rgb(warm, os.path.join(out_dir, 'linen-warm.webp'), quality=92)
    print(f"  warm stats: mean={warm.mean(axis=(0,1)).round(1)}, std={warm.std():.2f}, luma_std={wcag_luma(warm).std():.4f}")

    # Deep charcoal-obsidian ramie-linen matching #0e0e10 (orthogonal 4px weave, ultra-clean for crimson/cream)
    dark = synth_orthogonal_linen(size=512, pitch=4, base_rgb=(17, 17, 19), contrast=0.45, seed=211)
    save_webp_rgb(dark, os.path.join(out_dir, 'linen-dark.webp'), quality=92)
    print(f"  dark stats: mean={dark.mean(axis=(0,1)).round(1)}, std={dark.std():.2f}, luma_std={wcag_luma(dark).std():.4f}")

def cmd_export_hero(src_path, out_path):
    img = Image.open(src_path).convert('RGB')
    w, h = img.size
    # Upscale cleanly to crisp 2560x1440 (16:9 Retina/4K-ready) with subtle micro-contrast enhancement
    target_w, target_h = 2560, 1440
    if img.size != (target_w, target_h):
        img = img.resize((target_w, target_h), Image.Resampling.LANCZOS)
        # Gentle fine-thread unsharp mask so cross-stitch fibers pop cleanly on HiDPI displays
        img = img.filter(ImageFilter.UnsharpMask(radius=1.1, percent=45, threshold=4))

    arr = np.array(img, dtype=np.float32)
    H, W, _ = arr.shape

    pocket_before = arr[int(H*0.16):int(H*0.84), int(W*0.03):int(W*0.40)]
    luma_b = wcag_luma(pocket_before)
    print(f"  [HERO BEFORE] left pocket mean RGB={pocket_before.mean(axis=(0,1)).round(1)}, p90_luma={np.percentile(luma_b,90):.4f}, std={luma_b.std():.4f}")

    # Deepen left 40% ramie-linen copy pocket smoothly into moody chiaroscuro charcoal (#0b0b0d - #131315)
    # while preserving 100% of the woven linen texture grain!
    xx = np.linspace(0.0, 1.0, W, dtype=np.float32)[None, :, None]
    # 1.0 across x=0..0.32, smooth S-curve taper across x=0.32..0.46 (right where dark silk hair drapes!)
    t = np.clip((0.46 - xx) / (0.46 - 0.31), 0.0, 1.0)
    mask = t * t * (3.0 - 2.0 * t)

    # Preserve local textile weave detail while lowering base luminance cleanly
    blur_base = ndimage.gaussian_filter(arr, sigma=(8.0, 8.0, 0.0))
    detail = arr - blur_base
    # Pull low-frequency background tone down to deep obsidian linen [12, 12, 14]
    dark_base = np.array([12.0, 12.0, 14.0], dtype=np.float32).reshape(1, 1, 3)
    deepened = (blur_base * 0.24 + dark_base * 0.76) + detail * 0.42
    arr = arr * (1.0 - mask) + deepened * mask

    # Also apply a very subtle top-edge vignette (~10% height) so transparent nav chrome reads crisply
    yy = np.linspace(0.0, 1.0, H, dtype=np.float32)[:, None, None]
    top_t = np.clip((0.11 - yy) / 0.11, 0.0, 1.0)
    top_mask = (top_t * top_t) * 0.32
    arr = arr * (1.0 - top_mask) + dark_base * top_mask

    pocket_after = arr[int(H*0.16):int(H*0.84), int(W*0.03):int(W*0.40)]
    luma_a = wcag_luma(pocket_after)
    med_luma = float(np.median(luma_a))
    p90_luma = float(np.percentile(luma_a, 90))
    print(f"  [HERO AFTER]  left pocket mean RGB={pocket_after.mean(axis=(0,1)).round(1)}, med_luma={med_luma:.4f}, p90_luma={p90_luma:.4f}, std={luma_a.std():.4f}")

    crim_luma = float(wcag_luma(np.array([214.0, 40.0, 40.0])))
    bright_crim_luma = float(wcag_luma(np.array([224.0, 56.0, 52.0])))
    cream_luma = float(wcag_luma(np.array([243.0, 237.0, 226.0])))
    print(f"  [HERO WCAG] #d62828={wcag_ratio(crim_luma, med_luma):.2f}:1 | #e03834={wcag_ratio(bright_crim_luma, med_luma):.2f}:1 | #f3ede2={wcag_ratio(cream_luma, med_luma):.2f}:1")

    save_webp_rgb(np.clip(np.round(arr), 0, 255).astype(np.uint8), out_path, quality=92)

def cmd_key_blue(src_path, out_path):
    """Surgical chroma-blue extractor with JPEG blue-fringe elimination & smart ivory-preserving despill."""
    img = Image.open(src_path).convert('RGBA')
    arr = np.array(img, dtype=np.float32)
    h, w, _ = arr.shape
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    # Sample background royal chroma blue from empty left 45%
    sample = arr[:, :int(w * 0.45), :3].reshape(-1, 3)
    bg_rgb = np.median(sample, axis=0)
    print(f"  [KEY-BLUE] native {w}x{h}, sampled bg_rgb={bg_rgb.round(1)}")

    # Compute blue dominance & color distance from chroma blue
    rg_max = np.maximum(r, g)
    blue_excess = b - rg_max  # >180 on pure chroma blue, <=0 on crimson/green/brown, ~0 on ivory white
    dist = np.sqrt((r - bg_rgb[0])**2 + (g - bg_rgb[1])**2 + (b - bg_rgb[2])**2)

    # Background is high blue_excess AND close to bg_rgb; JPEG fringes have blue_excess ~ 25..150
    # Foreground pixels: crimson (r>>b), moss green (g>b), brown twig (r>g>b), white jasmine (r~g~b high, blue_excess<=18)
    # Soft matte driven by BOTH blue_excess and distance to bg_rgb:
    # Pure foreground has blue_excess < 16 (or very dark threads with r,g,b < 55 and blue_excess < 35)
    dark_thread = (rg_max < 55.0) & (b < 110.0) & (dist > 145.0)

    # Strict foreground vs background ramp
    a_excess = np.clip((72.0 - blue_excess) / (72.0 - 16.0), 0.0, 1.0)
    a_dist = np.clip((dist - 55.0) / (155.0 - 55.0), 0.0, 1.0)
    alpha_f = np.minimum(a_excess, a_dist)
    # Rescue very dark embroidery threads / dark shadows that have high distance from bright chroma blue
    alpha_f = np.where(dark_thread, np.maximum(alpha_f, np.clip((110.0 - b) / 45.0, 0.0, 1.0)), alpha_f)

    # Flood-fill confirmed background from left half + large background pockets inside branches
    bg_hard = (blue_excess > 62.0) & (dist < 135.0)
    labeled, _ = ndimage.label(bg_hard)
    left_labels = set(np.unique(labeled[:, :max(8, w // 12)])) - {0}
    counts = np.bincount(labeled.ravel())
    confirmed_bg = np.isin(labeled, list(left_labels)) | (np.isin(labeled, np.where(counts > 120)[0]) & (labeled > 0))
    alpha_f = np.where(confirmed_bg, 0.0, alpha_f)

    # Choke JPEG chroma fringe gently (remove outer 0.8px faint blue halo without losing 2px silk threads)
    # Keep red silk threads (r - g > 30) and dark stems intact while tightening fringe where blue_excess > 18
    fringe_blue = (blue_excess > 18.0) & (alpha_f < 0.85)
    alpha_f = np.where(fringe_blue, alpha_f * 0.45, alpha_f)

    # Despeckle tiny isolated floating specks (< 24px)
    fg_lab, n_fg = ndimage.label(alpha_f > 0.14)
    if n_fg > 0:
        fg_counts = np.bincount(fg_lab.ravel())
        keep = np.isin(fg_lab, np.where(fg_counts >= 24)[0]) & (fg_lab > 0)
        alpha_f = np.where(keep, alpha_f, 0.0)

    # Smooth alpha cleanly
    alpha_f = np.clip(ndimage.gaussian_filter(alpha_f, sigma=0.55), 0.0, 1.0)
    alpha_f = np.where(alpha_f < 0.08, 0.0, alpha_f)
    alpha_f = np.where(alpha_f > 0.94, 1.0, alpha_f)

    # Smart Blue Despill:
    # - On warm ivory/white jasmine petals (high r & g, low r-g diff): clamp b to 0.94*(r+g)/2
    # - On crimson petals & thin crimson silk threads (r > g + 16): clamp b strictly to g*0.86 so zero magenta tint!
    # - On olive leaves & dark brown twigs: clamp b to min(b, max(r, g)*0.68 + min(r, g)*0.22)
    is_ivory = (r > 130) & (g > 120) & (np.abs(r - g) < 42)
    is_crimson = (r > g + 16)
    b_ivory = np.minimum(b, 0.94 * 0.5 * (r + g))
    b_crimson = np.minimum(b, g * 0.86 + 6.0)
    b_botanical = np.minimum(b, np.maximum(r, g) * 0.68 + np.minimum(r, g) * 0.22)
    b_clean = np.where(is_ivory, b_ivory, np.where(is_crimson, b_crimson, b_botanical))

    # Un-premultiply semi-transparent edge pixels against bg_rgb and blend toward nearest solid interior color
    rgb_despilled = np.stack([r, g, b_clean], axis=-1)
    solid = (alpha_f >= 0.95) & (blue_excess < 15.0)
    if np.any(solid):
        _, idx = ndimage.distance_transform_edt(~solid, return_indices=True)
        nearest_solid = rgb_despilled[idx[0], idx[1], :3]
        # Any semi-transparent or blue-contaminated edge pixel pulls smoothly toward true interior color!
        fix_w = np.clip(np.maximum((0.96 - alpha_f) / 0.96, (blue_excess - 10.0) / 40.0), 0.0, 1.0)[..., None]
        rgb_final = rgb_despilled * (1.0 - fix_w) + nearest_solid * fix_w
    else:
        rgb_final = rgb_despilled

    # Slightly anchor right-edge botanicals cleanly off the right outer edge (+14px right shift)
    # so top-right & bottom-right twigs bleed completely off the right frame with zero floating gap!
    out = np.zeros((h, w, 4), dtype=np.uint8)
    out[:, :, :3] = np.clip(np.round(rgb_final), 0, 255).astype(np.uint8)
    out[:, :, 3] = np.clip(np.round(alpha_f * 255.0), 0, 255).astype(np.uint8)

    shift_x = 12
    shifted = np.zeros_like(out)
    shifted[:, shift_x:, :] = out[:, :-shift_x, :]
    out = shifted

    # Fill transparent RGB via nearest-interior dilation blended slightly toward hero dark linen [14,13,14]
    out = dilate_rgb_into_transparent(out, solid_thresh=210, bg_blend_rgb=(14, 13, 14), bg_blend_strength=0.15)

    # Upscale cleanly to 2560x1440 (premultiplied-safe Lanczos resize on RGB & Alpha!)
    # To prevent dark/blue resize halos, upscale straight RGB (already dilated!) and alpha separately!
    rgb_im = Image.fromarray(out[:, :, :3], mode='RGB').resize((2560, 1440), Image.Resampling.LANCZOS)
    a_im = Image.fromarray(out[:, :, 3], mode='L').resize((2560, 1440), Image.Resampling.LANCZOS)
    out_hi = np.dstack([np.array(rgb_im), np.array(a_im)])
    # Zero out sub-6 alpha dust after resize and re-dilate transparent RGB
    out_hi[out_hi[:, :, 3] < 8, 3] = 0
    out_hi = dilate_rgb_into_transparent(out_hi, solid_thresh=200, bg_blend_rgb=(14, 13, 14), bg_blend_strength=0.15)

    inspect_alpha_array(out_hi, os.path.basename(out_path))
    save_webp_rgba(out_hi, out_path, quality=92)

def cmd_key_white(src_path, out_path, target_bg='warm'):
    """Surgical pure-white studio cutout extractor with exact un-premultiply defringing."""
    img = Image.open(src_path).convert('RGBA')
    arr = np.array(img, dtype=np.float32)
    h, w, _ = arr.shape
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    # Sample bright pure white from top-right empty quadrant
    sample = arr[:int(h * 0.25), int(w * 0.70):, :3].reshape(-1, 3)
    bg_rgb = np.median(sample, axis=0)
    print(f"  [KEY-WHITE:{target_bg}] native {w}x{h}, sampled bg_rgb={bg_rgb.round(1)}")

    dr = np.maximum(0.0, bg_rgb[0] - r)
    dg = np.maximum(0.0, bg_rgb[1] - g)
    db = np.maximum(0.0, bg_rgb[2] - b)
    dist_w = np.sqrt(dr**2 + dg**2 + db**2)
    chroma = np.max(arr[:, :, :3], axis=2) - np.min(arr[:, :, :3], axis=2)

    lo = 22.0 if target_bg == 'dark' else 16.0
    hi = 64.0 if target_bg == 'dark' else 54.0
    alpha_dist = np.clip((dist_w - lo) / (hi - lo), 0.0, 1.0)
    alpha_chroma = np.clip((chroma - 12.0) / 26.0, 0.0, 1.0)
    alpha_f = np.maximum(alpha_dist, alpha_chroma)

    # Flood-fill pure background from image borders so bright specular highlights on twigs/stamen stay solid
    bg_cand = (dist_w < lo + 8.0) & (chroma < 14.0)
    labeled, _ = ndimage.label(bg_cand)
    edge_labels = (
        set(np.unique(labeled[0, :])) | set(np.unique(labeled[-1, :])) |
        set(np.unique(labeled[:, 0])) | set(np.unique(labeled[:, -1]))
    ) - {0}
    counts = np.bincount(labeled.ravel())
    open_bg = np.isin(labeled, list(edge_labels)) | (np.isin(labeled, np.where(counts > 60)[0]) & (labeled > 0))
    alpha_f = np.where(open_bg, np.minimum(alpha_f, np.clip((dist_w - lo) / (hi - lo), 0.0, 1.0)), np.maximum(alpha_f, 0.96))
    alpha_f = np.where(open_bg & (dist_w < lo), 0.0, alpha_f)

    # Despeckle tiny stray pixels
    fg_lab, n_fg = ndimage.label(alpha_f > 0.12)
    if n_fg > 0:
        fg_counts = np.bincount(fg_lab.ravel())
        keep = np.isin(fg_lab, np.where(fg_counts >= 18)[0]) & (fg_lab > 0)
        alpha_f = np.where(keep, alpha_f, 0.0)

    alpha_f = np.clip(ndimage.gaussian_filter(alpha_f, sigma=0.45), 0.0, 1.0)
    alpha_f = np.where(alpha_f < 0.06, 0.0, alpha_f)
    alpha_f = np.where(alpha_f > 0.95, 1.0, alpha_f)

    # Un-premultiply foreground color + nearest solid neighbor blend to kill 100% of white fringes
    solid = alpha_f >= 0.94
    _, idx = ndimage.distance_transform_edt(~solid, return_indices=True)
    nearest_fg = arr[idx[0], idx[1], :3]
    a_safe = np.maximum(alpha_f, 0.25)[..., None]
    bg3 = bg_rgb.reshape(1, 1, 3)
    unmult = np.clip((arr[:, :, :3] - (1.0 - alpha_f[..., None]) * bg3) / a_safe, 0, 255)

    fringe = (alpha_f > 0.0) & (alpha_f < 0.95)
    w_near = np.clip((0.95 - alpha_f) / 0.95, 0.0, 1.0)[..., None]
    rgb_clean = arr[:, :, :3].copy()
    rgb_clean[fringe] = unmult[fringe] * (1.0 - w_near[fringe]) + nearest_fg[fringe] * w_near[fringe]

    out = np.zeros((h, w, 4), dtype=np.uint8)
    out[:, :, :3] = np.clip(np.round(rgb_clean), 0, 255).astype(np.uint8)
    out[:, :, 3] = np.clip(np.round(alpha_f * 255.0), 0, 255).astype(np.uint8)

    # Crop cleanly around the sprig while KEEPING x=0 flush left so the twig bleeds seamlessly off the left border!
    ys, xs = np.where(out[:, :, 3] > 20)
    if len(xs):
        y0 = max(0, int(ys.min()) - 24)
        y1 = min(h, int(ys.max()) + 24)
        x1 = min(w, int(xs.max()) + 32)
        out = out[y0:y1, 0:x1, :]

    bleed_rgb = (13, 13, 14) if target_bg == 'dark' else (243, 237, 226)
    out = dilate_rgb_into_transparent(out, solid_thresh=210, bg_blend_rgb=bleed_rgb, bg_blend_strength=0.10)
    inspect_alpha_array(out, os.path.basename(out_path))
    save_webp_rgba(out, out_path, quality=92)

def fbm_2d(h, w, scales, weights, seed, aniso_x=1.0):
    """Smooth multi-octave anisotropic fractal Brownian motion using Gaussian-filtered noise."""
    rng = np.random.default_rng(seed)
    acc = np.zeros((h, w), dtype=np.float32)
    wsum = 0.0
    for sc, wt in zip(scales, weights):
        # Generate coarse grid then bicubic-upsample for ultra-fast smooth fBm
        gh = max(4, int(round(h / sc)))
        gw = max(4, int(round(w / (sc * aniso_x))))
        grid = rng.standard_normal((gh, gw)).astype(np.float32)
        im = Image.fromarray(grid, mode='F').resize((w, h), Image.Resampling.BICUBIC)
        acc += np.array(im, dtype=np.float32) * wt
        wsum += wt
    acc /= max(wsum, 1e-6)
    acc = (acc - acc.mean()) / (acc.std() + 1e-6)
    return acc

def cmd_build_pedestal(out_path):
    """
    Synthesize a museum-grade sunlit carved warm cream sandstone / travertine pedestal shelf
    (2560x680 transparent-top RGBA) calibrated directly to reference frames 00:03-00:05.
    """
    W, H = 2560, 680
    print(f"  [PEDESTAL] Synthesizing {W}x{H} sculpted sunlit travertine/limestone shelf...")
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)

    # 1. Organically hand-chiseled back horizon edge (y ≈ 92px, ~13.5% down from top)
    # Subtle natural carved stone undulations (±5px) — clean, architectural, never jagged/noisy!
    rng = np.random.default_rng(777)
    x_norm = xx[0] / W
    back_undul = (
        ndimage.gaussian_filter1d(rng.standard_normal(W), sigma=120.0) * 14.0
        + ndimage.gaussian_filter1d(rng.standard_normal(W), sigma=32.0) * 6.0
        + ndimage.gaussian_filter1d(rng.standard_normal(W), sigma=9.0) * 2.2
        + ndimage.gaussian_filter1d(rng.standard_normal(W), sigma=2.5) * 0.9
    )
    back_y = 96.0 + back_undul  # shape (W,)

    # 2. Organically hand-chiseled front lip / bevel crest (y ≈ 238px, ~35% down from top)
    # Gives a generous sunlit flat top ledge (~145px tall) with natural hand-plastered organic stone undulations!
    lip_undul = (
        ndimage.gaussian_filter1d(rng.standard_normal(W), sigma=135.0) * 38.0
        + ndimage.gaussian_filter1d(rng.standard_normal(W), sigma=38.0) * 18.0
        + ndimage.gaussian_filter1d(rng.standard_normal(W), sigma=12.0) * 6.5
        + ndimage.gaussian_filter1d(rng.standard_normal(W), sigma=3.8) * 2.2
    )
    lip_y = 240.0 + lip_undul  # shape (W,)

    # Broadcast 1D horizon curves to 2D
    back_2d = back_y[None, :]
    lip_2d = lip_y[None, :]

    # Softer, hand-plastered rounded stone bevel transition (feels carved from real warm sandstone, not sharp CAD!)
    bevel_half_w = 21.0
    t_bevel = np.clip((yy - (lip_2d - bevel_half_w)) / (2.0 * bevel_half_w), 0.0, 1.0)
    face_weight = t_bevel * t_bevel * (3.0 - 2.0 * t_bevel)

    # 3. Multi-scale anisotropic limestone/travertine relief heightfields
    # Broad hand-troweled lime plaster undulations
    broad_relief = fbm_2d(H, W, [240, 120, 58], [0.55, 0.30, 0.15], seed=301, aniso_x=1.9)
    # Horizontal sedimentary travertine veins & chisel striations
    strata = fbm_2d(H, W, [74, 30, 13], [0.5, 0.32, 0.18], seed=302, aniso_x=4.2)
    # Fine limestone crystal micro-grain
    micro_grain = fbm_2d(H, W, [6, 3], [0.6, 0.4], seed=303, aniso_x=1.2)
    raw_speckle = rng.standard_normal((H, W)).astype(np.float32)
    fine_sand = ndimage.gaussian_filter(raw_speckle, sigma=0.8)

    # Subtle authentic hand-carved lime-plaster cavities / small travertine pits (ONLY on front vertical face!)
    pit_field = fbm_2d(H, W, [42, 18, 8], [0.45, 0.35, 0.20], seed=304, aniso_x=2.4)
    pit_field2 = fbm_2d(H, W, [22, 10, 5], [0.5, 0.35, 0.15], seed=305, aniso_x=1.7)
    pits_large = np.maximum(0.0, pit_field - 1.52) ** 1.3
    pits_small = np.maximum(0.0, pit_field2 - 1.65) ** 1.2
    pits = ndimage.gaussian_filter(pits_large * 1.45 + pits_small * 1.05, sigma=1.2)

    # Organic sculpted plaster swells right along the beveled lip!
    lip_band = np.exp(-((yy - lip_2d) / 22.0) ** 2)
    lip_chips = np.maximum(0.0, fbm_2d(H, W, [44, 18, 8], [0.45, 0.35, 0.20], seed=306, aniso_x=1.5) - 0.55) * lip_band

    # Top plane is silky sunlit smooth sandstone (zero dark distracting blotches under 3D vessels!)
    height_top = broad_relief * 0.28 + strata * 0.16 + micro_grain * 0.12 + fine_sand * 0.05
    # Vertical front face has warm tactile hand-troweled lime plaster & fine carved travertine relief
    height_front = (
        broad_relief * 1.35
        + strata * 0.88
        + micro_grain * 0.34
        + fine_sand * 0.12
        - pits * 1.55
        - lip_chips * 1.15
    )
    height = height_top * (1.0 - face_weight) + height_front * face_weight

    # 4. Analytic 3D Surface Normals + Physically-Inspired Directional Sunlight Shading
    gx = ndimage.sobel(height, axis=1) / 8.0
    gy = ndimage.sobel(height, axis=0) / 8.0

    base_ny = -0.92 * (1.0 - face_weight) - 0.06 * face_weight
    base_nz = 0.39 * (1.0 - face_weight) + 0.998 * face_weight

    bump_scale = 0.22 * (1.0 - face_weight) + 0.62 * face_weight
    nx = -gx * bump_scale
    ny = base_ny - gy * bump_scale
    nz = base_nz
    n_len = np.sqrt(nx*nx + ny*ny + nz*nz) + 1e-6
    nx /= n_len; ny /= n_len; nz /= n_len

    # Directional warm gallery sunlight from upper-left-front
    lx, ly, lz = -0.36, -0.82, 0.44
    l_len = math.sqrt(lx*lx + ly*ly + lz*lz)
    lx /= l_len; ly /= l_len; lz /= l_len

    ndotl = np.clip(nx * lx + ny * ly + nz * lz, 0.0, 1.0)
    wrap_diff = np.clip((nx * lx + ny * ly + nz * lz + 0.38) / 1.38, 0.0, 1.0)
    hx, hy, hz = lx, ly, lz + 1.0
    h_len = math.sqrt(hx*hx + hy*hy + hz*hz)
    ndoth = np.clip(nx*(hx/h_len) + ny*(hy/h_len) + nz*(hz/h_len), 0.0, 1.0)
    spec = (ndoth ** 12.0) * 0.12

    # 5. Calibrated Warm Cream Travertine / Lime-Plaster Albedo matching shelf_05.png
    y_front_t = np.clip((yy - lip_2d) / max(1.0, (H - 240.0)), 0.0, 1.0)
    y_top_t = np.clip((yy - back_2d) / np.maximum(1.0, (lip_2d - back_2d)), 0.0, 1.0)

    warm_var = broad_relief * 2.8 + strata * 1.9 + fine_sand * 1.1
    albedo_r = 243.0 + warm_var
    albedo_g = 231.0 + warm_var * 0.92
    albedo_b = 209.0 + warm_var * 0.78

    # Subtle ambient occlusion ONLY in front-face cavities & directly under beveled lip
    cavity_ao = 1.0 - np.clip(pits * 0.095, 0.0, 0.18) * face_weight
    under_lip_ao = 1.0 - 0.055 * np.exp(-((yy - (lip_2d + 18.0)) / 18.0) ** 2) * face_weight
    back_soft = 0.96 + 0.04 * np.clip(y_top_t * 3.5, 0.0, 1.0)
    bottom_grad = 1.0 - 0.105 * (y_front_t ** 1.2) * face_weight

    light_top = (0.82 + 0.22 * wrap_diff + spec * 0.75) * back_soft
    light_front = (0.69 + 0.30 * wrap_diff + 0.09 * ndotl + spec * 0.5) * under_lip_ao * bottom_grad
    light = (light_top * (1.0 - face_weight) + light_front * face_weight) * cavity_ao

    r = albedo_r * light + ndotl * 5.0
    g = albedo_g * light + ndotl * 3.0
    b = albedo_b * light - (1.0 - cavity_ao) * 6.0

    # Soft sunlit limestone sheen right along the sculpted top bevel crest
    lip_crest = np.exp(-((yy - (lip_2d - 7.0)) / 9.5) ** 2) * np.clip(0.55 + 0.45 * broad_relief, 0.0, 1.0)
    r += lip_crest * 9.0
    g += lip_crest * 7.5
    b += lip_crest * 5.0

    # Subtle gallery shadow vignette only at extreme bottom-most 30px
    r = np.clip(r, 0, 255)
    g = np.clip(g, 0, 255)
    b = np.clip(b, 0, 255)

    # 6. Crisp Anti-Aliased Transparent Top Edge Along back_y
    # Sub-pixel signed distance from back_y (negative = above stone, positive = inside stone)
    sd = yy - back_2d
    alpha_f = np.clip((sd + 1.2) / 2.4, 0.0, 1.0)
    alpha_f = alpha_f * alpha_f * (3.0 - 2.0 * alpha_f)
    alpha_u8 = np.clip(np.round(alpha_f * 255.0), 0, 255).astype(np.uint8)

    rgba = np.zeros((H, W, 4), dtype=np.uint8)
    rgba[:, :, 0] = np.round(r).astype(np.uint8)
    rgba[:, :, 1] = np.round(g).astype(np.uint8)
    rgba[:, :, 2] = np.round(b).astype(np.uint8)
    rgba[:, :, 3] = alpha_u8

    # Dilate sunlit top sandstone edge color cleanly into upper transparent apron
    rgba = dilate_rgb_into_transparent(rgba, solid_thresh=240, bg_blend_rgb=(244, 238, 227), bg_blend_strength=0.15)

    # Audit pedestal luminance & WCAG contrast for dark charcoal label text (#1a1715) on front face!
    top_zone = rgba[130:220, :, :3]
    front_zone = rgba[300:600, :, :3]
    front_luma = wcag_luma(front_zone.astype(np.float32))
    ink_luma = float(wcag_luma(np.array([26.0, 23.0, 21.0])))
    med_l = float(np.median(front_luma))
    p15_l = float(np.percentile(front_luma, 15))
    print(f"  [PEDESTAL STATS] top mean RGB={top_zone.mean(axis=(0,1)).round(1)} | front mean RGB={front_zone.mean(axis=(0,1)).round(1)}, luma_std={front_luma.std():.4f}")
    print(f"  [PEDESTAL WCAG] #1a1715 vs front face: median={wcag_ratio(ink_luma, med_l):.2f}:1, p15={wcag_ratio(ink_luma, p15_l):.2f}:1 (need >=4.5)")
    inspect_alpha_array(rgba, os.path.basename(out_path))
    save_webp_rgba(rgba, out_path, quality=92)

def draw_bark_branch(canvas_rgba, pts, radii, bark_strip, seed=11):
    """Render an organically shaded, photorealistically textured woody branch along a smooth Catmull-Rom curve."""
    h, w, _ = canvas_rgba.shape
    # Dense polyline interpolation along Catmull-Rom / quadratic spline
    pts = np.asarray(pts, dtype=np.float32)
    radii = np.asarray(radii, dtype=np.float32)
    n_seg = len(pts) - 1
    samples_x, samples_y, samples_r = [], [], []
    steps_per_seg = 120
    for i in range(n_seg):
        p0 = pts[max(0, i - 1)]
        p1 = pts[i]
        p2 = pts[i + 1]
        p3 = pts[min(n_seg, i + 2)]
        r1, r2 = radii[i], radii[i + 1]
        for s in range(steps_per_seg):
            t = s / float(steps_per_seg)
            t2 = t * t; t3 = t2 * t
            pos = 0.5 * ((2*p1) + (-p0 + p2)*t + (2*p0 - 5*p1 + 4*p2 - p3)*t2 + (-p0 + 3*p1 - 3*p2 + p3)*t3)
            samples_x.append(pos[0])
            samples_y.append(pos[1])
            samples_r.append(r1 * (1 - t) + r2 * t)
    samples_x.append(pts[-1, 0]); samples_y.append(pts[-1, 1]); samples_r.append(radii[-1])

    sx = np.array(samples_x, dtype=np.float32)
    sy = np.array(samples_y, dtype=np.float32)
    sr = np.array(samples_r, dtype=np.float32)

    # Bounding box for fast vectorized rendering
    pad = int(math.ceil(sr.max())) + 8
    x0 = max(0, int(math.floor(sx.min())) - pad)
    x1 = min(w, int(math.ceil(sx.max())) + pad)
    y0 = max(0, int(math.floor(sy.min())) - pad)
    y1 = min(h, int(math.ceil(sy.max())) + pad)
    if x1 <= x0 or y1 <= y0:
        return

    # Tangents along curve
    dx = np.gradient(sx)
    dy = np.gradient(sy)
    tlen = np.sqrt(dx*dx + dy*dy) + 1e-6
    tx, ty = dx / tlen, dy / tlen
    # Arc length
    arc = np.concatenate([[0.0], np.cumsum(np.sqrt(np.diff(sx)**2 + np.diff(sy)**2))])

    # Compute pixel distance to curve via chunked nearest-sample search
    yy, xx = np.mgrid[y0:y1, x0:x1].astype(np.float32)
    best_d2 = np.full(xx.shape, 1e9, dtype=np.float32)
    best_idx = np.zeros(xx.shape, dtype=np.int32)

    # Subsample curve slightly (~1.5px spacing) for speed & precision
    step = max(1, int(len(sx) / 450))
    sub_idx = np.arange(0, len(sx), step)
    if sub_idx[-1] != len(sx) - 1:
        sub_idx = np.append(sub_idx, len(sx) - 1)

    for k in sub_idx:
        d2 = (xx - sx[k])**2 + (yy - sy[k])**2
        better = d2 < best_d2
        best_d2[better] = d2[better]
        best_idx[better] = k

    dist = np.sqrt(best_d2)
    rad = sr[best_idx]
    # Add subtle organic bark knot/thickness roughness along arc
    s_arc = arc[best_idx]
    knot = np.sin(s_arc * 0.045 + seed) * 0.9 + np.sin(s_arc * 0.13 + seed * 2.1) * 0.45
    eff_r = np.maximum(1.5, rad + knot)

    # Signed perpendicular coordinate u across cylinder [-1..1]
    vx = xx - sx[best_idx]
    vy = yy - sy[best_idx]
    # Normal perpendicular to tangent: (-ty, tx)
    perp = (-ty[best_idx] * vx + tx[best_idx] * vy) / eff_r
    perp_clamped = np.clip(perp, -1.0, 1.0)

    # Smooth anti-aliased cylinder alpha
    alpha_f = np.clip((eff_r - dist + 0.85) / 1.7, 0.0, 1.0)
    if not np.any(alpha_f > 0):
        return

    # Cylindrical 3D bark shading (upper-left warm studio rim light, deep warm umber shadow on lower-right!)
    nz = np.sqrt(np.maximum(0.05, 1.0 - perp_clamped * perp_clamped))
    # Surface normal in 2D cross-section: n = perp * normal_perp + nz * z
    nx = -ty[best_idx] * perp_clamped
    ny = tx[best_idx] * perp_clamped
    # Directional warm key light from left-upper-front
    ndotl = np.clip(nx * (-0.58) + ny * (-0.42) + nz * 0.69, 0.0, 1.0)

    # Sample photographic bark fiber grain from real twig strip
    bh, bw, _ = bark_strip.shape
    u_tex = (np.floor(s_arc * 0.65).astype(np.int32)) % bh
    v_tex = np.clip(((perp_clamped * 0.5 + 0.5) * (bw - 1)).astype(np.int32), 0, bw - 1)
    bark_col = bark_strip[u_tex, v_tex, :3].astype(np.float32)

    # Fine longitudinal bark striation
    fib = np.sin(perp_clamped * 14.0 + np.sin(s_arc * 0.06) * 2.0) * 7.0
    shade = 0.42 + 0.88 * (ndotl ** 0.85)
    r = np.clip(bark_col[:, :, 0] * shade + fib * 0.8, 12, 235)
    g = np.clip(bark_col[:, :, 1] * shade + fib * 0.6, 8, 210)
    b = np.clip(bark_col[:, :, 2] * shade + fib * 0.4, 6, 185)

    # Alpha-composite cleanly onto canvas_rgba
    dst = canvas_rgba[y0:y1, x0:x1].astype(np.float32)
    sa = alpha_f[..., None]
    da = dst[:, :, 3:4] / 255.0
    out_a = sa + da * (1.0 - sa)
    safe_a = np.maximum(out_a, 1e-5)
    src_rgb = np.stack([r, g, b], axis=-1)
    out_rgb = (src_rgb * sa + dst[:, :, :3] * da * (1.0 - sa)) / safe_a

    canvas_rgba[y0:y1, x0:x1, :3] = np.clip(np.round(out_rgb), 0, 255).astype(np.uint8)
    canvas_rgba[y0:y1, x0:x1, 3] = np.clip(np.round(out_a[:, :, 0] * 255.0), 0, 255).astype(np.uint8)

def paste_rgba_sprite(canvas_img, sprite_img, cx, cy, scale=1.0, angle=0.0, flip_x=False, brightness=1.0, shadow_offset=(4, 6)):
    """Rotate, scale, shade, and alpha-composite a photographic embroidered sprite onto canvas_img."""
    sp = sprite_img.copy()
    if flip_x:
        sp = sp.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    if scale != 1.0:
        nw = max(4, int(round(sp.width * scale)))
        nh = max(4, int(round(sp.height * scale)))
        sp = sp.resize((nw, nh), Image.Resampling.LANCZOS)
    if brightness != 1.0:
        rgb = ImageEnhance.Brightness(sp.convert('RGB')).enhance(brightness)
        sp = Image.merge('RGBA', (*rgb.split(), sp.split()[3]))
    if angle != 0.0:
        sp = sp.rotate(angle, resample=Image.Resampling.BICUBIC, expand=True)

    px = int(round(cx - sp.width / 2))
    py = int(round(cy - sp.height / 2))

    # Subtle warm dark contact shadow directly behind the embroidered motif for real depth
    if shadow_offset is not None:
        a = sp.split()[3].filter(ImageFilter.GaussianBlur(radius=4.5))
        a_arr = (np.array(a, dtype=np.float32) * 0.42).astype(np.uint8)
        sh = Image.new('RGBA', sp.size, (8, 5, 5, 0))
        sh.putalpha(Image.fromarray(a_arr, mode='L'))
        canvas_img.alpha_composite(sh, dest=(px + shadow_offset[0], py + shadow_offset[1]))

    # Safe alpha_composite even when sprite partially bleeds off canvas edges!
    W, H = canvas_img.size
    sx0 = max(0, -px); sy0 = max(0, -py)
    dx0 = max(0, px);  dy0 = max(0, py)
    cw = min(sp.width - sx0, W - dx0)
    ch = min(sp.height - sy0, H - dy0)
    if cw > 0 and ch > 0:
        crop_sp = sp.crop((sx0, sy0, sx0 + cw, sy0 + ch))
        canvas_img.alpha_composite(crop_sp, dest=(dx0, dy0))

def crop_clean_sprite(rgba_img, box):
    """Crop a sprite box and tighten to non-transparent pixels."""
    sub = rgba_img.crop(box)
    arr = np.array(sub)
    ys, xs = np.where(arr[:, :, 3] > 24)
    if not len(xs):
        return sub
    pad = 4
    return sub.crop((max(0, int(xs.min())-pad), max(0, int(ys.min())-pad),
                     min(sub.width, int(xs.max())+pad+1), min(sub.height, int(ys.max())+pad+1)))

def cmd_build_atelier(hero_near_path, sprig_path, out_path):
    """
    Composite a lush 9:16 (900x1600) vertical right-border overhanging embroidered branch
    for Section 3 (Atelier) directly from the real photographic cross-stitch blossoms, buds,
    leaves, and silk threads in hero-near.webp and corner-sprig.webp!
    """
    W, H = 900, 1600
    print(f"  [ATELIER-NEAR] Compositing {W}x{H} right-edge overhanging embroidery branch...")
    hn = Image.open(hero_near_path).convert('RGBA')
    sp = Image.open(sprig_path).convert('RGBA')
    hn_w, hn_h = hn.size
    sp_w, sp_h = sp.size

    # Extract real photographic embroidered motifs from our verified RGBA plates!
    # 1. From corner-sprig.webp (exact verified pixel regions):
    #    - Large crimson cross-stitch hibiscus blossom (left-center of sprig)
    #    - Olive-moss cross-stitch leaves (top-center & bottom-left of sprig)
    #    - Real woody brown bark strip (from twig!)
    sp_arr = np.array(sp)
    # Build photographic bark texture patch from warm-brown dark twig pixels of corner-sprig
    sp_r, sp_g, sp_b, sp_a = sp_arr[:, :, 0], sp_arr[:, :, 1], sp_arr[:, :, 2], sp_arr[:, :, 3]
    bark_mask = (sp_a > 220) & (sp_r > 42) & (sp_r < 125) & (sp_r > sp_g + 8) & (sp_g > sp_b + 4) & (sp_r - sp_g < 45)
    bark_pixels = sp_arr[bark_mask, :3]
    if len(bark_pixels) < 200:
        bark_pixels = np.array([[78, 56, 42], [92, 68, 50], [62, 44, 33], [105, 78, 58]], dtype=np.uint8)
    rng = np.random.default_rng(505)
    # Create smooth longitudinal bark fiber texture (256x32) from real twig color distribution
    bark_base = bark_pixels[rng.integers(0, len(bark_pixels), size=(256, 32))]
    bark_strip = np.zeros((256, 32, 3), dtype=np.uint8)
    for ch in range(3):
        bark_strip[:, :, ch] = np.clip(ndimage.gaussian_filter(bark_base[:, :, ch].astype(np.float32), sigma=(4.5, 1.2), mode='wrap'), 0, 255).astype(np.uint8)

    # Extract individual clean embroidered sprites from hero-near.webp (2560x1440):
    # Top-right crimson hibiscus bud (x: 1965..2120, y: 315..445)
    bud_crimson_1 = crop_clean_sprite(hn, (int(hn_w*0.768), int(hn_h*0.215), int(hn_w*0.835), int(hn_h*0.315)))
    # Bottom-right crimson hibiscus bud (x: 2045..2175, y: 920..1065)
    bud_crimson_2 = crop_clean_sprite(hn, (int(hn_w*0.800), int(hn_h*0.640), int(hn_w*0.858), int(hn_h*0.745)))
    # Top-right single moss leaf cluster (x: 1965..2125, y: 12..195)
    leaf_cluster_1 = crop_clean_sprite(hn, (int(hn_w*0.765), int(hn_h*0.005), int(hn_w*0.832), int(hn_h*0.140)))
    # Top-right lower moss leaf (x: 2215..2355, y: 400..595)
    leaf_single_1 = crop_clean_sprite(hn, (int(hn_w*0.865), int(hn_h*0.285), int(hn_w*0.922), int(hn_h*0.415)))
    # Bottom-right lower-left moss leaf (x: 1655..1825, y: 1295..1405)
    leaf_single_2 = crop_clean_sprite(hn, (int(hn_w*0.648), int(hn_h*0.898), int(hn_w*0.718), int(hn_h*0.985)))
    # Bottom-right jasmine blossom (x: 1785..1940, y: 1140..1310)
    jasmine_bloom = crop_clean_sprite(hn, (int(hn_w*0.698), int(hn_h*0.790), int(hn_w*0.762), int(hn_h*0.915)))
    # Top-right white jasmine bud sprig (x: 1745..1975, y: 20..260)
    jasmine_buds = crop_clean_sprite(hn, (int(hn_w*0.680), int(hn_h*0.015), int(hn_w*0.775), int(hn_h*0.190)))
    # Top-right full crimson hibiscus blossom (trimmed from center of top-right cluster)
    # Better yet: clean isolated crimson hibiscus from corner-sprig!
    # Let's isolate the crimson blossom from corner-sprig (masking out twig pixels outside flower radius)
    sprig_flower = sp.crop((int(sp_w*0.165), int(sp_h*0.105), int(sp_w*0.485), int(sp_h*0.655)))
    # Also isolate the two crisp single stitched leaves from corner-sprig!
    sprig_leaf_top = sp.crop((int(sp_w*0.440), int(sp_h*0.005), int(sp_w*0.530), int(sp_h*0.205)))
    sprig_leaf_mid = sp.crop((int(sp_w*0.520), int(sp_h*0.170), int(sp_w*0.640), int(sp_h*0.320)))

    # Keep only leaf pixels in sprig_leaf_top (remove tiny twig bit at bottom)
    def keep_green_leaf(pil_im):
        a = np.array(pil_im)
        r, g, b, al = a[:,:,0].astype(int), a[:,:,1].astype(int), a[:,:,2].astype(int), a[:,:,3]
        # Green olive stitched leaves have g >= r - 18 and g > b + 6
        is_leaf = (al > 20) & (g >= r - 20) & (g > b + 4)
        # Keep largest connected component
        lab, n = ndimage.label(is_leaf)
        if n > 0:
            cnt = np.bincount(lab.ravel()); cnt[0] = 0
            best = np.argmax(cnt)
            keep = ndimage.binary_dilation(lab == best, iterations=1)
            a[~keep, 3] = 0
        return crop_clean_sprite(Image.fromarray(a, mode='RGBA'), (0, 0, pil_im.width, pil_im.height))

    def keep_crimson_flower(pil_im):
        a = np.array(pil_im)
        r, g, b, al = a[:,:,0].astype(int), a[:,:,1].astype(int), a[:,:,2].astype(int), a[:,:,3]
        # Crimson petals + dark/gold center
        is_petal = (al > 20) & (((r > g + 26) & (r > b + 20)) | ((r < 68) & (g < 58) & (b < 55)) | ((r > 120) & (g > 90) & (b < 85)))
        # Remove left/right sticking-out twig pieces using largest connected component after opening
        is_core = ndimage.binary_opening(is_petal, iterations=2)
        lab, n = ndimage.label(is_core)
        if n > 0:
            cnt = np.bincount(lab.ravel()); cnt[0] = 0
            best = np.argmax(cnt)
            keep = ndimage.binary_dilation(lab == best, iterations=4) & (al > 10)
            a[~keep, 3] = 0
        return crop_clean_sprite(Image.fromarray(a, mode='RGBA'), (0, 0, pil_im.width, pil_im.height))

    def keep_ivory_jasmine(pil_im):
        a = np.array(pil_im)
        r, g, b, al = a[:,:,0].astype(int), a[:,:,1].astype(int), a[:,:,2].astype(int), a[:,:,3]
        # Warm ivory jasmine petals (bright neutral-warm, exclude brown twig specks!)
        is_white = (al > 20) & (r > 135) & (g > 125) & (b > 95)
        lab, n = ndimage.label(is_white)
        if n > 0:
            cnt = np.bincount(lab.ravel()); cnt[0] = 0
            best = np.argmax(cnt)
            keep = ndimage.binary_dilation(lab == best, iterations=2) & (al > 15)
            a[~keep, 3] = 0
        return crop_clean_sprite(Image.fromarray(a, mode='RGBA'), (0, 0, pil_im.width, pil_im.height))

    leaf_A = keep_green_leaf(sprig_leaf_top)
    leaf_B = keep_green_leaf(sprig_leaf_mid)
    leaf_C = keep_green_leaf(leaf_single_1)
    leaf_D = keep_green_leaf(leaf_single_2)
    hibiscus_mini = keep_crimson_flower(sprig_flower)
    jasmine_clean = keep_ivory_jasmine(jasmine_bloom)

    # 1. Draw the slender, gracefully winding main dark-brown branch along the far right outer edge (x=680..910)
    #    matching atelier_30.png's sweeping S-curve from top-right down to bottom-right!
    canvas_arr = np.zeros((H, W, 4), dtype=np.uint8)

    # Main vertical-winding stem (anchored off top-right y=-20 and bottom-right y=1620)
    main_pts = [
        (890, -30),
        (815, 160),
        (838, 365),
        (765, 585),
        (792, 835),
        (750, 1085),
        (685, 1320),
        (560, 1525),
        (485, 1630),
    ]
    main_r = [7.5, 8.2, 8.8, 9.5, 10.2, 11.2, 12.2, 13.5, 14.5]
    draw_bark_branch(canvas_arr, main_pts, main_r, bark_strip, seed=11)

    # Delicate side twigs arching organically inward toward the left (stopping around x=470..640 so left 52% stays 100% open!)
    twigs = [
        # Upper-right branchlet reaching slightly left-up
        ([(818, 175), (748, 125), (672, 92), (618, 78)], [5.2, 4.0, 2.8, 1.8], 21),
        # Upper-mid crimson bud twig curling inward
        ([(828, 385), (755, 390), (685, 420), (632, 468)], [5.0, 4.0, 2.8, 1.9], 22),
        # Mid-upper rightward offscreen twig
        ([(782, 540), (835, 495), (892, 465), (925, 452)], [4.8, 3.8, 3.0, 2.4], 23),
        # Mid-section graceful inward twig
        ([(776, 675), (692, 650), (602, 658), (542, 682)], [5.4, 4.2, 3.0, 1.9], 24),
        # Lower-mid rightward twig
        ([(786, 865), (842, 822), (895, 795), (925, 782)], [5.2, 4.0, 3.0, 2.2], 25),
        # Lower-mid crimson cluster twig curving inward-down
        ([(758, 1045), (675, 1020), (602, 1042), (548, 1088)], [5.6, 4.2, 3.0, 2.0], 26),
        # Lower-right sweeping secondary fork
        ([(696, 1295), (768, 1320), (842, 1365), (925, 1410)], [6.2, 5.0, 3.8, 2.8], 27),
        # Bottom-left tiny fork off main stem
        ([(642, 1395), (568, 1372), (508, 1388), (472, 1415)], [5.0, 3.6, 2.5, 1.6], 28),
    ]
    for pts, rads, sd in twigs:
        draw_bark_branch(canvas_arr, pts, rads, bark_strip, seed=sd)

    # Add 2 delicate trailing crimson silk embroidery threads hanging gracefully from the branch
    canvas_img = Image.fromarray(canvas_arr, mode='RGBA')
    draw = ImageDraw.Draw(canvas_img)
    thread_curves = [
        ([(634, 468), (620, 525), (642, 588), (628, 635)], (178, 34, 42, 215)),
        ([(550, 1088), (534, 1148), (558, 1215), (542, 1272)], (166, 28, 36, 205)),
        ([(672, 92), (658, 142), (676, 195)], (188, 152, 88, 175)),
    ]
    for tpts, col in thread_curves:
        tpts = np.asarray(tpts, dtype=np.float32)
        poly = []
        for i in range(len(tpts) - 1):
            p0, p1 = tpts[i], tpts[i + 1]
            for s in range(20):
                u = s / 20.0
                # Gentle natural sine droop
                x = p0[0] * (1 - u) + p1[0] * u + math.sin(u * math.pi) * (6 if i % 2 == 0 else -5)
                y = p0[1] * (1 - u) + p1[1] * u
                poly.append((x, y))
        poly.append((float(tpts[-1, 0]), float(tpts[-1, 1])))
        draw.line(poly, fill=col, width=2, joint='curve')

    # 2. Attach real photographic embroidered cross-stitch leaves, crimson hibiscus buds, & tiny blooms!
    #    Carefully choreographed to match atelier_30.png's airy, aristocratic Japanese/Chinese literati branch rhythm!
    placements = [
        # Top-right leaf crown bleeding cleanly off top/right
        (leaf_C, 868, 52, 0.78, -25, False, 0.94),
        (leaf_A, 782, 92, 0.94, 38, False, 0.92),
        (leaf_B, 630, 74, 0.84, -18, True, 0.90),
        (bud_crimson_1, 688, 115, 0.52, 15, False, 0.96),

        # Upper-mid crimson berry/bud & moss cluster (echoing atelier_30.png top crimson cluster!)
        (leaf_D, 742, 368, 0.60, 18, False, 0.92),
        (leaf_A, 695, 398, 0.82, -48, True, 0.90),
        (bud_crimson_1, 666, 444, 0.64, -24, False, 0.98),
        (bud_crimson_2, 706, 472, 0.54, 34, True, 0.94),
        (hibiscus_mini, 620, 476, 0.30, -18, False, 0.98),

        # Mid-right lush moss leaves anchoring the outer edge
        (leaf_C, 882, 458, 0.76, 22, True, 0.92),
        (leaf_B, 838, 505, 0.88, -15, False, 0.88),

        # Center-right graceful inward leaf & crisp ivory jasmine accent
        (leaf_D, 634, 650, 0.64, -16, True, 0.93),
        (leaf_A, 558, 668, 0.86, 28, False, 0.90),
        (jasmine_clean, 536, 690, 0.42, -22, False, 0.92),
        (bud_crimson_2, 688, 668, 0.50, 45, False, 0.96),

        # Mid-lower rightward moss foliage
        (leaf_C, 878, 795, 0.80, -18, False, 0.94),
        (leaf_A, 818, 845, 0.84, 42, True, 0.90),

        # Lower-mid dramatic crimson hibiscus bud & bloom cluster (echoing atelier_30.png lower crimson berries!)
        (leaf_D, 662, 1005, 0.64, 12, False, 0.93),
        (leaf_B, 618, 1044, 0.90, -28, True, 0.91),
        (hibiscus_mini, 574, 1068, 0.36, 14, True, 0.98),
        (bud_crimson_1, 618, 1118, 0.62, -36, True, 0.96),
        (bud_crimson_2, 540, 1106, 0.56, 28, False, 0.96),

        # Bottom-right anchor leaves + tiny crimson bud + subtle foliage
        (leaf_C, 855, 1368, 0.78, 24, False, 0.90),
        (leaf_A, 765, 1326, 0.90, -32, False, 0.88),
        (leaf_D, 506, 1396, 0.62, 22, True, 0.90),
        (bud_crimson_2, 474, 1424, 0.52, -15, False, 0.96),
        (leaf_B, 565, 1522, 0.86, 35, False, 0.88),
    ]

    for sprite, cx, cy, sc, ang, fx, br in placements:
        paste_rgba_sprite(canvas_img, sprite, cx, cy, scale=sc, angle=ang, flip_x=fx, brightness=br)

    out = np.array(canvas_img, dtype=np.uint8)
    # Clean transparent bleed to dark atelier linen [14, 14, 16]
    out[out[:, :, 3] < 6, 3] = 0
    out = dilate_rgb_into_transparent(out, solid_thresh=200, bg_blend_rgb=(14, 14, 16), bg_blend_strength=0.18)

    inspect_alpha_array(out, os.path.basename(out_path))
    save_webp_rgba(out, out_path, quality=92)

def cmd_inspect(assets_dir, sheet_out):
    """Inspect every WebP in assets_dir and build both a split-background QA contact sheet & realistic composite previews."""
    files = sorted(f for f in os.listdir(assets_dir) if f.endswith('.webp'))
    print(f"Inspecting {len(files)} WebP files in {assets_dir}:")

    tiles = []
    for fname in files:
        fpath = os.path.join(assets_dir, fname)
        img = Image.open(fpath)
        sz_kb = os.path.getsize(fpath) / 1024.0
        has_alpha = 'A' in img.getbands()
        print(f"  - {fname}: {img.width}x{img.height}, mode={img.mode}, {sz_kb:.1f} KB")
        if has_alpha:
            inspect_alpha_array(np.array(img.convert('RGBA')), fname)

        cw, ch = 640, 380
        card = Image.new('RGB', (cw, ch), (18, 18, 20))
        draw = ImageDraw.Draw(card)
        if has_alpha:
            # Left half dark charcoal #0d0d0e, right half warm cream #f3ede2 (extreme halo detector!)
            draw.rectangle([0, 26, cw // 2, ch], fill=(13, 13, 14))
            draw.rectangle([cw // 2, 26, cw, ch], fill=(243, 237, 226))
            draw.line([(cw // 2, 26), (cw // 2, ch)], fill=(190, 48, 48), width=1)
            fg = img.convert('RGBA')
            fg.thumbnail((cw - 16, ch - 42), Image.Resampling.LANCZOS)
            px = (cw - fg.width) // 2
            py = 30 + (ch - 38 - fg.height) // 2
            card.paste(fg, (px, py), fg)
        else:
            if fname.startswith('linen-'):
                tile = img.convert('RGB').resize((256, 256), Image.Resampling.LANCZOS)
                for ty in range(26, ch, 256):
                    for tx in range(0, cw, 256):
                        card.paste(tile, (tx, ty))
            else:
                thumb = img.convert('RGB')
                thumb.thumbnail((cw - 8, ch - 38), Image.Resampling.LANCZOS)
                px = (cw - thumb.width) // 2
                py = 30 + (ch - 36 - thumb.height) // 2
                card.paste(thumb, (px, py))

        draw.rectangle([0, 0, cw, 26], fill=(12, 12, 14))
        draw.text((10, 6), f"{fname}  ({img.width}x{img.height}, {img.mode}, {sz_kb:.0f} KB)", fill=(243, 237, 226))
        tiles.append(card)

    # Also build a 16:9 REAL LIVE COMPOSITE PREVIEW tile (Hero + hero-near, Shelf + linen-warm + pedestal + sprig, Atelier + linen-dark + atelier-near)
    def make_tiled(tile_path, tw, th):
        t = Image.open(tile_path).convert('RGB')
        bg = Image.new('RGB', (tw, th))
        for y in range(0, th, t.height):
            for x in range(0, tw, t.width):
                bg.paste(t, (x, y))
        return bg

    comp_dir = os.path.dirname(os.path.abspath(sheet_out))
    # Composite 1: Hero Scene + Hero Near (1440x810)
    hs_p = os.path.join(assets_dir, 'hero-scene.webp')
    hn_p = os.path.join(assets_dir, 'hero-near.webp')
    if os.path.exists(hs_p) and os.path.exists(hn_p):
        comp_hero = Image.open(hs_p).convert('RGBA').resize((1440, 810), Image.Resampling.LANCZOS)
        hn_ov = Image.open(hn_p).convert('RGBA').resize((1440, 810), Image.Resampling.LANCZOS)
        comp_hero.alpha_composite(hn_ov)
        comp_hero.convert('RGB').save(os.path.join(comp_dir, 'preview_hero_composite.png'))

    # Composite 2: Shelf Warm Linen + Stone Pedestal + Corner Sprig (1440x810)
    lw_p = os.path.join(assets_dir, 'linen-warm.webp')
    sp_p = os.path.join(assets_dir, 'stone-pedestal.webp')
    cs_p = os.path.join(assets_dir, 'corner-sprig.webp')
    if os.path.exists(lw_p) and os.path.exists(sp_p) and os.path.exists(cs_p):
        comp_shelf = make_tiled(lw_p, 1440, 810).convert('RGBA')
        ped = Image.open(sp_p).convert('RGBA')
        ped_h = int(round(ped.height * (1440 / ped.width)))
        ped = ped.resize((1440, ped_h), Image.Resampling.LANCZOS)
        comp_shelf.alpha_composite(ped, dest=(0, 810 - ped_h))
        cs = Image.open(cs_p).convert('RGBA')
        cs_w = 340
        cs_h = int(round(cs.height * (cs_w / cs.width)))
        comp_shelf.alpha_composite(cs.resize((cs_w, cs_h), Image.Resampling.LANCZOS), dest=(0, 38))
        comp_shelf.convert('RGB').save(os.path.join(comp_dir, 'preview_shelf_composite.png'))

    # Composite 3: Atelier Dark Linen + Atelier Near Right Branch (1440x810)
    ld_p = os.path.join(assets_dir, 'linen-dark.webp')
    an_p = os.path.join(assets_dir, 'atelier-near.webp')
    if os.path.exists(ld_p) and os.path.exists(an_p):
        comp_at = make_tiled(ld_p, 1440, 810).convert('RGBA')
        an = Image.open(an_p).convert('RGBA')
        an_w = int(round(an.width * (810 / an.height)))
        comp_at.alpha_composite(an.resize((an_w, 810), Image.Resampling.LANCZOS), dest=(1440 - an_w, 0))
        comp_at.convert('RGB').save(os.path.join(comp_dir, 'preview_atelier_composite.png'))

    if tiles:
        cols = 2
        rows = math.ceil(len(tiles) / cols)
        sheet = Image.new('RGB', (cols * 656 + 16, rows * 396 + 16), (24, 22, 22))
        for i, tile in enumerate(tiles):
            r, c = divmod(i, cols)
            sheet.paste(tile, (16 + c * 656, 16 + r * 396))
        os.makedirs(os.path.dirname(os.path.abspath(sheet_out)), exist_ok=True)
        sheet.save(sheet_out, format='PNG')
        print(f"Saved QA contact sheet -> {sheet_out} ({sheet.width}x{sheet.height})")

cmd = sys.argv[1]
if cmd == 'generate-linens':
    cmd_generate_linens(sys.argv[2])
elif cmd == 'export-hero':
    cmd_export_hero(sys.argv[2], sys.argv[3])
elif cmd == 'key-blue':
    cmd_key_blue(sys.argv[2], sys.argv[3])
elif cmd == 'key-white':
    cmd_key_white(sys.argv[2], sys.argv[3], sys.argv[4] if len(sys.argv) > 4 else 'warm')
elif cmd == 'build-pedestal':
    cmd_build_pedestal(sys.argv[2])
elif cmd == 'build-atelier':
    cmd_build_atelier(sys.argv[2], sys.argv[3], sys.argv[4])
elif cmd == 'inspect':
    cmd_inspect(sys.argv[2], sys.argv[3])
else:
    raise SystemExit(f"Unknown command: {cmd}")
`;

const args = process.argv.slice(2);
if (args.length === 0) {
  console.log('Usage: node scripts/process_assets.mjs <generate-linens|export-hero|key-blue|key-white|build-pedestal|build-atelier|inspect> ...');
  process.exit(0);
}

execFileSync('python3', ['-c', PY_SCRIPT, ...args], { stdio: 'inherit' });
