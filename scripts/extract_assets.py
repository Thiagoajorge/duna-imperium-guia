#!/usr/bin/env python3
"""Extract and optimize official Dune: Imperium base-game artworks from the Galápagos PDF."""

from __future__ import annotations

import json
import sys
from pathlib import Path

import pymupdf
from PIL import Image

DEFAULT_PDF = Path(
    "/home/antigravity/upload/46cc6c68-8f1c-4e98-840b-e497b5fb3216/"
    "duna_imperium_manual_galapagos_208269-peu4wn.pdf"
)
OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "assets" / "base"


def extract_xref_pil(doc: pymupdf.Document, xref: int) -> Image.Image:
    """Extract an embedded PDF image XObject with proper RGB + SMask alpha handling."""
    base_pix = pymupdf.Pixmap(doc, xref)
    if base_pix.colorspace is not None and base_pix.colorspace.n > 3:
        base_pix = pymupdf.Pixmap(pymupdf.csRGB, base_pix)

    base_mode = "RGBA" if base_pix.alpha else ("L" if base_pix.n == 1 else "RGB")
    img = Image.frombytes(base_mode, (base_pix.width, base_pix.height), base_pix.samples)

    smask_info = doc.xref_get_key(xref, "SMask")
    smask_xref = 0
    if smask_info[0] == "xref":
        smask_xref = int(smask_info[1].split()[0])

    if smask_xref > 0:
        mask_pix = pymupdf.Pixmap(doc, smask_xref)
        if mask_pix.n > 1:
            mask_pix = pymupdf.Pixmap(pymupdf.csGRAY, mask_pix)
        mask_img = Image.frombytes("L", (mask_pix.width, mask_pix.height), mask_pix.samples)
        if mask_img.size != img.size:
            mask_img = mask_img.resize(img.size, Image.Resampling.LANCZOS)
        # Clean faint compression noise in transparent corners (alpha < 18 -> 0)
        mask_img = mask_img.point(lambda a: 0 if a < 18 else a)
        rgba = img.convert("RGBA")
        rgba.putalpha(mask_img)
        return rgba

    return img.convert("RGBA") if base_mode == "RGBA" else img.convert("RGB")


def composite_row(
    images: list[Image.Image],
    target_height: int,
    gap: int = 14,
    padding: int = 8,
) -> Image.Image:
    """Arrange several RGBA/RGB artworks side by side on a transparent canvas."""
    resized: list[Image.Image] = []
    for im in images:
        im_rgba = im.convert("RGBA")
        scale = target_height / im_rgba.height
        new_w = max(1, round(im_rgba.width * scale))
        resized.append(im_rgba.resize((new_w, target_height), Image.Resampling.LANCZOS))

    total_w = sum(im.width for im in resized) + gap * (len(resized) - 1) + padding * 2
    total_h = target_height + padding * 2
    canvas = Image.new("RGBA", (total_w, total_h), (0, 0, 0, 0))
    x = padding
    for im in resized:
        canvas.paste(im, (x, padding), im)
        x += im.width + gap
    return canvas


def save_webp(
    img: Image.Image,
    filename: str,
    max_dim: int | None = None,
    quality: int = 84,
) -> dict[str, int | str]:
    out = img.copy()
    if max_dim is not None and max(out.width, out.height) > max_dim:
        out.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)

    dest = OUT_DIR / filename
    out.save(dest, format="WEBP", quality=quality, method=6)
    return {
        "file": filename,
        "width": out.width,
        "height": out.height,
        "bytes": dest.stat().st_size,
    }


def main() -> None:
    pdf_path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PDF
    if not pdf_path.exists():
        raise FileNotFoundError(f"PDF not found: {pdf_path}")

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    doc = pymupdf.open(pdf_path)
    manifest: dict[str, dict[str, int | str]] = {}

    # 1. Hero cover illustration (cropped cleanly to dramatic widescreen desert + sandworm)
    hero_full = extract_xref_pil(doc, 1932)
    w, h = hero_full.size
    hero_crop = hero_full.crop((0, int(h * 0.14), w, int(h * 0.88)))
    manifest["hero-sandworm.webp"] = save_webp(hero_crop, "hero-sandworm.webp", max_dim=1400, quality=82)

    # 2. Full official Galápagos PT-BR board (high-res zoomable, <= 450KB)
    board_img = extract_xref_pil(doc, 805)
    manifest["board-full.webp"] = save_webp(board_img, "board-full.webp", max_dim=1400, quality=80)

    # 3. Standalone cards & leader
    single_xrefs: list[tuple[str, int, int | None, int]] = [
        ("card-lady-jessica.webp", 895, 520, 88),
        ("conflict-arrakina-sitiada.webp", 653, 420, 88),
        ("card-duna-planeta-deserto.webp", 844, 400, 88),
        ("card-duncan-idaho.webp", 584, 400, 88),
        ("card-iniciada-bene-gesserit.webp", 883, 400, 88),
        ("intrigue-emboscada.webp", 890, 440, 88),
        ("icon-imperador.webp", 800, 128, 90),
        ("icon-guilda.webp", 809, 128, 90),
        ("icon-bene-gesserit.webp", 812, 128, 90),
        ("icon-fremen.webp", 816, 128, 90),
        ("icon-landsraad.webp", 18, 128, 90),
        ("icon-cidade.webp", 15, 128, 90),
        ("icon-especiaria.webp", 12, 128, 90),
        ("mentat-piece.webp", 830, 160, 90),
    ]
    for filename, xref, max_dim, quality in single_xrefs:
        im = extract_xref_pil(doc, xref)
        manifest[filename] = save_webp(im, filename, max_dim=max_dim, quality=quality)

    # 4. Duque Leto Atreides + Anel do Sinete side-by-side
    leto_pair = composite_row(
        [extract_xref_pil(doc, 854), extract_xref_pil(doc, 846)],
        target_height=340,
        gap=18,
        padding=8,
    )
    manifest["leader-duque-leto.webp"] = save_webp(leto_pair, "leader-duque-leto.webp", max_dim=900, quality=86)

    # 5. Reveal trio from official manual example (Espião Imperial, Tóptero do Contrabandista, Stilgar)
    reveal_trio = composite_row(
        [extract_xref_pil(doc, 617), extract_xref_pil(doc, 620), extract_xref_pil(doc, 623)],
        target_height=260,
        gap=14,
        padding=8,
    )
    manifest["card-reveal-trio.webp"] = save_webp(reveal_trio, "card-reveal-trio.webp", max_dim=760, quality=88)

    # 6. Intrigue trio (Trama, Combate, Fim de Jogo)
    intrigue_trio = composite_row(
        [extract_xref_pil(doc, 436), extract_xref_pil(doc, 890), extract_xref_pil(doc, 437)],
        target_height=300,
        gap=16,
        padding=8,
    )
    manifest["intrigue-trio.webp"] = save_webp(intrigue_trio, "intrigue-trio.webp", max_dim=840, quality=88)

    # 7. Four Faction Alliance tokens
    alliance_row = composite_row(
        [
            extract_xref_pil(doc, 808),
            extract_xref_pil(doc, 820),
            extract_xref_pil(doc, 810),
            extract_xref_pil(doc, 806),
        ],
        target_height=110,
        gap=12,
        padding=6,
    )
    manifest["alliance-tokens.webp"] = save_webp(alliance_row, "alliance-tokens.webp", max_dim=640, quality=90)

    # 8. Resources trio (Solari, Especiaria, Água)
    resources_row = composite_row(
        [extract_xref_pil(doc, 730), extract_xref_pil(doc, 733), extract_xref_pil(doc, 736)],
        target_height=68,
        gap=14,
        padding=6,
    )
    manifest["resources-trio.webp"] = save_webp(resources_row, "resources-trio.webp", max_dim=400, quality=92)

    # 9. Starting deck unique cards fan/row (7 unique starting cards)
    starting_deck = composite_row(
        [
            extract_xref_pil(doc, 126),
            extract_xref_pil(doc, 129),
            extract_xref_pil(doc, 132),
            extract_xref_pil(doc, 844),
            extract_xref_pil(doc, 135),
            extract_xref_pil(doc, 138),
            extract_xref_pil(doc, 846),
        ],
        target_height=200,
        gap=8,
        padding=6,
    )
    manifest["starting-deck.webp"] = save_webp(starting_deck, "starting-deck.webp", max_dim=1100, quality=85)

    manifest_path = OUT_DIR / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Extracted {len(manifest)} artworks into {OUT_DIR}")
    for key, info in manifest.items():
        print(f"  {key:34s} {info['width']}x{info['height']}  {int(info['bytes']) / 1024:.1f} KB")


if __name__ == "__main__":
    main()
