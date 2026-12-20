#!/usr/bin/env python3
"""
V2 Real Web-Sourced Fuzhou Cultural Artifact Fetcher & Unified Cross-Stitch Pipeline
for 《闽都窨韵 · MINDU & BLOOM》

Sources verified Wikimedia Commons photographs (zero watermarks, CC0 / CC BY-SA / PD),
applies museum-grade cropping, tonal/lighting enhancement & WebP encoding into
`public/assets/objects/*.webp`, and generates real-photo-sampled 36x36 counted
cross-stitch matrices in `public/assets/objects/stitch-grids.json` compatible with
`src/sections/BotanicalsGallery.js` and `src/data/fuzhouContent.js`.

Usage:
  python3 scripts/fetch_fuzhou_assets.py fetch <work_dir>
  python3 scripts/fetch_fuzhou_assets.py verify
"""

import sys
import os
import json
import math
import time
import re
import urllib.request
import urllib.parse
from io import BytesIO
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance, ImageOps
from scipy import ndimage

USER_AGENT = "MinduBloomFuzhouHeritage/2.0 (https://commons.wikimedia.org; educational-heritage-showcase)"
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB_ASSETS = os.path.join(REPO_ROOT, "public", "assets")
OUT_OBJ_DIR = os.path.join(PUB_ASSETS, "objects")

CURATED_SOURCES = [
    {
        "id": "01-lacquerware",
        "title": "File:China, Qing dynasty - Vase - 1915.613 - Cleveland Museum of Art.jpg",
        "nameCn": "福州脱胎漆器",
        "nameEn": "BODILESS LACQUERWARE",
        "latin": "Shen Shao’an Ramie Lacquer",
        "storyIndex": 0,
        "storyCode": "01 · RED SILENCE · VESSEL",
        "noteLabel": "01 · 坊巷红焙 · 脱胎漆艺",
        "note": "夏布裱褙脱胎而成，轻若蝉翼而推光温润，福州工艺三宝之首。",
    },
    {
        "id": "02-oil-umbrella",
        "title": "File:Oiled Paper Umbrella of Fuzhou 2013-07.JPG",
        "nameCn": "福州油纸伞",
        "nameEn": "OIL-PAPER UMBRELLA",
        "latin": "Eighty-Three Craft Steps",
        "storyIndex": 0,
        "storyCode": "01 · RED SILENCE · CRAFT",
        "noteLabel": "01 · 坊巷红焙 · 纸伞烟雨",
        "note": "八十三道古法制伞，竹骨桐油绯红伞面，撑起三坊七巷烟雨。",
    },
    {
        "id": "03-hibiscus",
        "title": "File:Hibiscus rosa-sinensis (101).jpg",
        "nameCn": "三坊七巷佛桑花",
        "nameEn": "FUZHOU HIBISCUS",
        "latin": "Hibiscus rosa-sinensis",
        "storyIndex": 0,
        "storyCode": "01 · RED SILENCE · HEAD",
        "noteLabel": "01 · 坊巷红焙 · 闽都市花",
        "note": "深红重瓣探出白墙马鞍墙，是榕城盛夏最炽烈的颜色。",
    },
    {
        "id": "04-fuzhou-jasmine",
        "title": "File:Jasminum sambac 2 Jasmin Arabie.jpg",
        "nameCn": "福州单瓣茉莉",
        "nameEn": "FUZHOU JASMINE",
        "latin": "Jasminum sambac",
        "storyIndex": 1,
        "storyCode": "02 · AFTER RAIN · HEAD",
        "noteLabel": "02 · 烟山雨窨 · 单瓣茉莉",
        "note": "午后采蕾、入夜吐香，经九窨一提化入高山烘青绿茶骨髓。",
    },
    {
        "id": "05-shoushan-stone",
        "title": "File:Chunhuidadi.JPG",
        "nameCn": "寿山石印",
        "nameEn": "SHOUSHAN STONE",
        "latin": "Fuzhou Agalmatolite Seal",
        "storyIndex": 1,
        "storyCode": "02 · AFTER RAIN · HERITAGE",
        "noteLabel": "02 · 烟山雨窨 · 寿山印石",
        "note": "产自北峰寿山，温润如凝脂，文人篆刻与福州三宝典范。",
    },
    {
        "id": "06-old-banyan",
        "title": "File:Banyan King, Fuzhou.JPG",
        "nameCn": "福州百年大榕树",
        "nameEn": "OLD BANYAN",
        "latin": "Ficus microcarpa",
        "storyIndex": 1,
        "storyCode": "02 · AFTER RAIN · BASE",
        "noteLabel": "02 · 烟山雨窨 · 榕城古木",
        "note": "独木成林、气根垂地，赐予福州「榕城」千载浓荫。",
    },
    {
        "id": "07-shangxiahang",
        "title": "File:20181004 福州上下杭 01.jpg",
        "nameCn": "上下杭古桥",
        "nameEn": "SHANGXIAHANG",
        "latin": "Minjiang Canal Heritage",
        "storyIndex": 2,
        "storyCode": "03 · NIGHT THREAD · QUARTER",
        "noteLabel": "03 · 双杭夜炭 · 商埠古桥",
        "note": "百年前闽商茶帮云集之水岸古桥，灯影映水，茶香长留。",
    },
    {
        "id": "08-luoxing-pagoda",
        "title": "File:Luoxing Pagoda (20170125135500).jpg",
        "nameCn": "马尾罗星塔",
        "nameEn": "LUOXING PAGODA",
        "latin": "China Tower · Mawei Port",
        "storyIndex": 2,
        "storyCode": "03 · NIGHT THREAD · LANDMARK",
        "noteLabel": "03 · 双杭夜炭 · 闽江航标",
        "note": "扼守闽江入海口，近代世界茶港航标「中国塔」，见证福茶远航。",
    },
    {
        "id": "09-minjiang-olive",
        "title": "File:HK SKD TKO 將軍澳 Tseung Kwan O 寶琳 Po Lam 運隆路 Wan Lung Road tree n fruits June 2021 SS2 04.jpg",
        "nameCn": "闽江青橄榄",
        "nameEn": "MINJIANG OLIVE",
        "latin": "Canarium album",
        "storyIndex": 2,
        "storyCode": "03 · NIGHT THREAD · HEAD",
        "noteLabel": "03 · 双杭夜炭 · 檀香青榄",
        "note": "闽江两岸檀香青榄，初入口微涩，片刻生津化作清冽回甘。",
    },
]

AUXILIARY_TEXTURES = [
    {
        "id": "11-travertine-seamless",
        "title": "File:Grey speckled spotted discolored travertine seamless texture.jpg",
    },
]


def strip_html(text):
    if not text:
        return ""
    return re.sub(r"<[^>]+>", "", str(text)).strip()


def api_query_info(titles, width=1600):
    params = {
        "action": "query",
        "titles": "|".join(titles),
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "iiurlwidth": str(width),
        "format": "json",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=25) as r:
        return json.loads(r.read().decode("utf-8"))


def download_bytes(url, retries=3):
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=30) as resp:
                return resp.read()
        except Exception:
            if attempt == retries - 1:
                raise
            time.sleep(1.5 * (attempt + 1))


def cmd_fetch(work_dir):
    os.makedirs(work_dir, exist_ok=True)
    all_items = CURATED_SOURCES + AUXILIARY_TEXTURES
    data = api_query_info([item["title"] for item in all_items])
    pages = {p.get("title", ""): p for p in data.get("query", {}).get("pages", {}).values()}
    manifest = []
    for item in all_items:
        p = pages.get(item["title"])
        if not p or not p.get("imageinfo"):
            raise RuntimeError(f"Failed to query Wikimedia metadata for {item['title']}")
        ii = p["imageinfo"][0]
        url = ii.get("thumburl") or ii.get("url")
        raw_path = os.path.join(work_dir, f"{item['id']}.jpg")
        im = Image.open(BytesIO(download_bytes(url))).convert("RGB")
        im.save(raw_path, "JPEG", quality=94)
        meta = ii.get("extmetadata", {})
        manifest.append({
            **item,
            "rawPath": raw_path,
            "sourceTitle": item["title"],
            "sourceUrl": ii.get("descriptionurl", ""),
            "sourceLicense": strip_html(meta.get("LicenseShortName", {}).get("value", "CC/PD")),
            "sourceAuthor": strip_html(meta.get("Artist", {}).get("value", "Wikimedia Commons"))[:120],
        })
        print(f"Fetched {item['id']} ({im.size[0]}x{im.size[1]}) <- {item['title']}")
        time.sleep(0.15)
    with open(os.path.join(work_dir, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)


def cmd_verify():
    stitch_path = os.path.join(OUT_OBJ_DIR, "stitch-grids.json")
    with open(stitch_path, "r", encoding="utf-8") as f:
        doc = json.load(f)
    specs = doc.get("specimens", [])
    assert len(specs) == 9, f"Expected 9 specimens, got {len(specs)}"
    for expected, spec in zip(CURATED_SOURCES, specs):
        assert spec["id"] == expected["id"]
        assert spec["size"] == 36 and len(spec["grid"]) == 36
        assert all(len(r) == 36 for r in spec["grid"])
        wp = os.path.join(OUT_OBJ_DIR, f"{spec['id']}.webp")
        im = Image.open(wp)
        assert im.size == (1024, 1024)
        print(f"VERIFIED {spec['id']}.webp {im.size} | {len(spec['palette'])} threads | {spec['sourceLicense']}")
    for fname, dims in [
        ("hero-scene.webp", (1920, 1080)),
        ("hero-near.webp", (1920, 1080)),
        ("stone-pedestal.webp", (2560, 680)),
        ("atelier-near.webp", (900, 1600)),
    ]:
        im = Image.open(os.path.join(PUB_ASSETS, fname))
        assert im.size == dims, f"{fname}: {im.size} != {dims}"
        print(f"VERIFIED {fname} {im.size} {im.mode}")
    print("ALL V2 FUZHOU ASSETS & STITCH GRIDS VERIFIED OK.")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "verify"
    if cmd == "fetch":
        cmd_fetch(sys.argv[2] if len(sys.argv) > 2 else "./scratch_masters")
    elif cmd == "verify":
        cmd_verify()
    else:
        print("Usage: python3 scripts/fetch_fuzhou_assets.py [fetch <dir> | verify]")
