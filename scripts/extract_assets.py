#!/usr/bin/env python3
"""Extract and optimize official Dune: Imperium base-game artworks and iconography from the Galápagos PDF."""

from __future__ import annotations

import json
import sys
from pathlib import Path

import pymupdf
from PIL import Image, ImageOps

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


def render_page_region(
    doc: pymupdf.Document,
    page_index: int,
    rel_box: tuple[float, float, float, float],
    scale: float = 4.0,
    uncrop_mediabox: bool = True,
) -> Image.Image:
    """Render a normalized (x0, y0, x1, y1 in 0..1) region from a PDF page."""
    page = doc[page_index]
    orig_crop = page.cropbox
    try:
        if uncrop_mediabox:
            page.set_cropbox(page.mediabox)
        rect = page.rect
        clip = pymupdf.Rect(
            rect.x0 + rect.width * rel_box[0],
            rect.y0 + rect.height * rel_box[1],
            rect.x0 + rect.width * rel_box[2],
            rect.y0 + rect.height * rel_box[3],
        )
        pix = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale), clip=clip, alpha=False)
        return Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    finally:
        if uncrop_mediabox:
            page.set_cropbox(orig_crop)


def make_arrow_light(img: Image.Image) -> Image.Image:
    """Convert dark silhouette arrow icon (xref 909) into crisp parchment-white on transparent alpha."""
    rgba = img.convert("RGBA")
    r, g, b, a = rgba.split()
    inv_r = ImageOps.invert(r)
    inv_g = ImageOps.invert(g)
    inv_b = ImageOps.invert(b)
    return Image.merge("RGBA", (inv_r, inv_g, inv_b, a))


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

    # 3. Standalone cards, agent icons & Page 16 native transparent symbols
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
        # Page 16 official iconography symbols
        ("sym-dobra-espacial.webp", 715, 128, 92),
        ("sym-agente-espadachim.webp", 738, 128, 92),
        ("sym-anel-do-sinete.webp", 758, 128, 92),
        ("sym-comprar-carta.webp", 753, 128, 92),
        ("sym-comprar-intriga.webp", 755, 128, 92),
        ("sym-controle.webp", 749, 128, 92),
        ("sym-espada.webp", 914, 128, 92),
        ("sym-excluir.webp", 760, 128, 92),
        ("sym-fabricante.webp", 762, 128, 92),
        ("sym-ponto-vitoria.webp", 889, 128, 92),
        ("sym-roubar-intriga.webp", 740, 128, 92),
        ("sym-tropa.webp", 912, 128, 92),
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

    # 9. Starting deck unique cards row (7 unique starting cards)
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

    # 10. Composite & cropped official iconography badges (Page 16, Page 3, and Board)
    # 10a. Influence gain across the 4 Factions
    inf_factions = composite_row(
        [
            extract_xref_pil(doc, 765),
            extract_xref_pil(doc, 768),
            extract_xref_pil(doc, 771),
            extract_xref_pil(doc, 718),
        ],
        target_height=76,
        gap=8,
        padding=4,
    )
    manifest["sym-influencia-faccoes.webp"] = save_webp(inf_factions, "sym-influencia-faccoes.webp", max_dim=360, quality=92)

    # 10b. Influence +1?, +2?, -1? (any faction)
    inf_choice = composite_row(
        [
            extract_xref_pil(doc, 721),
            extract_xref_pil(doc, 724),
            extract_xref_pil(doc, 727),
        ],
        target_height=76,
        gap=10,
        padding=4,
    )
    manifest["sym-influencia-escolha.webp"] = save_webp(inf_choice, "sym-influencia-escolha.webp", max_dim=280, quality=92)

    # 10c. Cost arrows (→ ↓ ▾) lightened for crisp legibility on dark surfaces
    arrow_right = make_arrow_light(extract_xref_pil(doc, 909))
    arrow_down = arrow_right.rotate(-90, expand=True)
    chevron_down = extract_xref_pil(doc, 751)
    cost_arrows = composite_row([arrow_right, arrow_down, chevron_down], target_height=56, gap=12, padding=6)
    manifest["sym-seta-custo.webp"] = save_webp(cost_arrows, "sym-seta-custo.webp", max_dim=260, quality=92)

    # 10d. Adquirir (cropped from Lady Jessica top-right cost + acquire chevron)
    jessica = extract_xref_pil(doc, 895)
    jw, jh = jessica.size
    adquirir_crop = jessica.crop((int(jw * 0.78), int(jh * 0.02), int(jw * 0.99), int(jh * 0.36)))
    manifest["sym-adquirir.webp"] = save_webp(adquirir_crop, "sym-adquirir.webp", max_dim=140, quality=92)

    # 10e. Aliança badge (Guild token + crisp "Aliança:" ribbon with zero paper margin)
    alianca_badge = render_page_region(doc, 15, (0.380, 0.310, 0.487, 0.332), scale=4.0)
    alianca_pair = composite_row([extract_xref_pil(doc, 820), alianca_badge], target_height=74, gap=8, padding=4)
    manifest["sym-alianca.webp"] = save_webp(alianca_pair, "sym-alianca.webp", max_dim=320, quality=92)

    # 10f. Requisito de Influência ("2 de Influência:" Fremen badge with zero paper margin)
    req_inf_badge = render_page_region(doc, 15, (0.806, 0.294, 0.946, 0.315), scale=4.0)
    manifest["sym-requisito-influencia.webp"] = save_webp(req_inf_badge, "sym-requisito-influencia.webp", max_dim=280, quality=92)

    # 10g. Persuasão ("1" blue diamond on transparent background via exact xref=917 bbox)
    pers_diamond = extract_xref_pil(doc, 917).convert("RGBA")
    p16 = doc[15]
    p917_rect = next(info["bbox"] for info in p16.get_image_info(xrefs=True) if info["xref"] == 917)
    p917_pix = p16.get_pixmap(matrix=pymupdf.Matrix(5.0, 5.0), clip=pymupdf.Rect(p917_rect), alpha=False)
    pers_p16 = Image.frombytes("RGB", (p917_pix.width, p917_pix.height), p917_pix.samples).convert("RGBA")
    pers_p16 = pers_p16.resize(pers_diamond.size, Image.Resampling.LANCZOS)
    pers_p16.putalpha(pers_diamond.split()[3])
    manifest["sym-persuasao.webp"] = save_webp(pers_p16, "sym-persuasao.webp", max_dim=128, quality=92)

    # 10h. Espaço de Combate (crossed swords emblem cropped from Arrakina on board-full)
    bw, bh = board_img.size
    combat_crop = board_img.crop((int(bw * 0.755), int(bh * 0.258), int(bw * 0.842), int(bh * 0.324)))
    manifest["sym-combate-espadas.webp"] = save_webp(combat_crop, "sym-combate-espadas.webp", max_dim=180, quality=92)

    # 10i. Assento no Alto Conselho (High Council +2 Persuasion seat cropped from board-full)
    council_crop = board_img.crop((int(bw * 0.402), int(bh * 0.032), int(bw * 0.578), int(bh * 0.088)))
    manifest["sym-alto-conselho.webp"] = save_webp(council_crop, "sym-alto-conselho.webp", max_dim=280, quality=92)

    # 10j. Símbolo do Baralho Inicial (top-left diamond emblem on Anel do Sinete header bar)
    ring_card = extract_xref_pil(doc, 846)
    rw, rh = ring_card.size
    starter_crop = ring_card.crop((int(rw * 0.03), int(rh * 0.025), int(rw * 0.72), int(rh * 0.11)))
    manifest["sym-baralho-inicial.webp"] = save_webp(starter_crop, "sym-baralho-inicial.webp", max_dim=260, quality=92)

    manifest_path = OUT_DIR / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Extracted {len(manifest)} artworks & symbols into {OUT_DIR}")
    for key, info in manifest.items():
        print(f"  {key:34s} {info['width']}x{info['height']}  {int(info['bytes']) / 1024:.1f} KB")


if __name__ == "__main__":
    main()
