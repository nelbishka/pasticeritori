"""Cuts the products out of the counter photos.

Setup:  pip install "rembg[cpu]"
Usage:  python scripts/cutout-sweets.py [id ...]     (no ids = all)
        python scripts/cutout-sweets.py --sheet      (contact sheet only)

Reads tori-sweets/*.JPG, writes public/sweets/<id>.webp for the site, plus
PNG copies and a contact sheet in tori-sweets/cutouts/ (not committed).
"""
import sys
from functools import cache
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tori-sweets"
PNG = SRC / "cutouts"
WEB = ROOT / "public" / "sweets"
HEIGHT = 900
GRID = 429.33  # the boxes below are measured on a photo scaled to this width

# id: (photo, product box: left, top, right, bottom). The bottom is the edge of
# the base: everything below it is the reflection in the glass and gets cropped.
PRODUCTS = {
    "zup": ("zup.JPG", (88, 228, 330, 433)),
    "lacta": ("pasta-lacta.JPG", (87, 203, 314, 419)),
    "ferrero": ("pasta-ferrero.JPG", (110, 205, 350, 414)),
    "lotus": ("DSC01044.JPG", (100, 130, 332, 366)),
    "mont-blanc": ("mont-blanc.JPG", (70, 160, 372, 389)),
    "oreo": ("DSC01049.JPG", (58, 180, 385, 432)),
    "snickers": ("pasta-snickers.JPG", (110, 148, 363, 373)),
    "cipriani": ("pasta-cipriani.JPG", (95, 155, 328, 468)),
    "blackforest": ("DSC01057.JPG", (53, 205, 375, 486)),
    "cheesecake": ("cheesecake.JPG", (115, 203, 328, 457)),
    "tiramisu": ("tiramisu.JPG", (80, 253, 346, 449)),
    "ekmek-kadaif": ("ekmek-kadaif.JPG", (82, 293, 328, 447)),
}

# White cream, clear plastic and black boards blend into the glass counter, so the
# model loses them. These outlines are traced by hand, in the same units as the boxes.
#   outline: the product's silhouette. The model is only used above `model_above`
#            (almonds, crumbs), or not at all when that is missing.
#   add:     area that is always kept, on top of what the model finds.
#   clip:    everything outside is removed.
TRACED = {
    "zup": {"smooth": True, "outline": [
        (89.6, 267), (95, 256), (108, 245), (130, 235), (160, 230.5), (200, 228.5), (240, 230), (275, 235),
        (305, 244), (322, 256), (329.8, 270), (324, 280), (317, 287), (316, 294), (313, 301), (306, 308),
        (305, 315), (303, 330), (300, 352), (298.5, 375), (297, 390), (292, 402), (281, 411), (262, 420),
        (240, 428), (212, 431.5), (185, 430), (160, 423.5), (140, 414), (127, 403), (120, 390), (118, 370),
        (116, 345), (114.5, 325), (113.5, 309), (108, 302), (104, 292), (103, 283), (95, 275)]},
    "mont-blanc": {"smooth": True, "model_above": 215, "outline": [
        (71.8, 221), (75, 212), (80, 204), (95, 193), (115, 184), (140, 179), (165, 176), (200, 174),
        (240, 174), (290, 176), (315, 180), (340, 187), (358, 197), (367, 207), (371, 220), (367, 230),
        (357, 238), (348.5, 243.5), (340, 271), (331, 301), (321, 334), (313.5, 359), (309, 369), (298, 375),
        (280, 378), (265, 384), (248, 388), (225, 387.5), (195, 385.5), (170, 381), (158, 376), (146, 367),
        (137, 356), (130, 328), (120, 298), (110, 270), (103, 249), (85, 239), (75, 230)]},
    "oreo": {"outline": [
        (61, 380), (98, 356), (99, 345), (98, 329), (93, 317), (98, 311), (98.5, 285), (99, 260), (101, 252),
        (104.5, 245.6), (112, 237), (121.7, 229.7), (138, 221), (156, 214), (156.5, 208), (159, 203),
        (166, 196), (175, 190), (190, 185.5), (209, 182.5), (227, 181), (246, 181), (260, 182), (273, 183.8),
        (290, 183.8), (305, 184.6), (313, 187), (319, 190), (326, 195), (331, 200.5), (335, 208), (336.6, 215),
        (339, 227), (362, 231.5), (350, 241.6), (349, 255), (345.4, 261.5), (346, 291), (380, 299.5),
        (382.5, 303), (379, 308.5), (289, 368.5), (209, 424.5), (201, 428), (192, 429), (180, 427),
        (135, 411), (62, 385)]},
    "cheesecake": {"smooth": True, "model_above": 245, "outline": [
        (115.8, 256), (118.4, 247), (128, 236), (150, 225.5), (185.7, 216.5), (230.5, 213), (266, 214.4),
        (293, 221), (311, 229), (321.5, 240), (323.3, 252), (323.2, 285), (322.8, 320.5), (321, 374), (320, 401),
        (317.5, 419), (309, 432.5), (284, 444), (248, 452), (216, 454), (186, 451), (159, 443), (142.6, 430),
        (137, 417), (134.6, 401), (132, 376), (128, 347), (124, 317), (120, 295), (118, 272)]},
    "tiramisu": {"model_above": 266, "outline": [
        (81, 273), (82, 270.5), (85.4, 269.6), (178, 264), (189, 257), (206, 258.5), (224, 262), (270, 286),
        (316.4, 310), (344, 326), (345.7, 328), (345, 330.5), (339, 334), (300, 428.7), (199, 447), (195.4, 447.2),
        (189, 443), (147, 408), (115, 376), (111, 368), (109.6, 355), (94, 302), (90, 287)]},
    "ekmek-kadaif": {"smooth": True, "outline": [
        (83.3, 332), (85.3, 325), (98.6, 313.6), (133.4, 301.4), (164, 296.3), (201, 294.6), (246, 297),
        (276.6, 302.4), (303, 310.6), (320.6, 322), (325.7, 332.5), (322.7, 340), (315, 347), (310.4, 367),
        (303, 393.5), (297, 410), (289, 421), (268.4, 432.3), (240, 441.5), (211, 445), (178.4, 444),
        (149.8, 437.4), (127, 427), (113, 413), (107, 396.5), (100.6, 373), (93.5, 348.4), (87, 342)]},
    "cipriani": {"add": [
        (105.4, 437), (110, 446), (130, 455), (163, 462.7), (202, 467), (240.7, 466.6), (270, 462.7),
        (295, 456), (314.7, 448), (326, 439), (327, 434), (325, 429), (318, 424), (300, 400), (140, 400),
        (112, 420), (107, 429)]},
    "blackforest": {
        "add": [
            (62.7, 435), (84, 421), (100, 425), (330, 425), (348, 431.5), (372, 435), (373, 438.5), (319, 478),
            (309, 483), (295, 481.5), (277, 478), (201, 460.5), (85, 440.5), (64, 438)],
        "clip": [
            (86, 190), (390, 190), (390, 432), (373.5, 439), (319.5, 479), (309, 484), (295, 482.5), (277, 479),
            (201, 461.5), (85, 441.5), (64, 439), (60, 434), (86, 418)]},
}


def smooth(points, steps=12):
    """Closed Catmull-Rom curve through the points."""
    p = np.array(points, float)
    a, b, c, d = np.roll(p, 1, 0), p, np.roll(p, -1, 0), np.roll(p, -2, 0)
    t = np.linspace(0, 1, steps, endpoint=False)[None, :, None]
    a, b, c, d = (v[:, None, :] for v in (a, b, c, d))
    curve = 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3)
    return curve.reshape(-1, 2)


def shape(points, size, origin, k):
    """Anti-aliased mask of a traced outline."""
    big = Image.new("L", (size[0] * 2, size[1] * 2))
    pts = [((x * k - origin[0]) * 2, (y * k - origin[1]) * 2) for x, y in points]
    ImageDraw.Draw(big).polygon(pts, fill=255)
    return big.resize(size, Image.BOX).filter(ImageFilter.GaussianBlur(1.2))


@cache
def model():
    return new_session("isnet-general-use")


def cutout(name):
    photo, box = PRODUCTS[name]
    traced = TRACED.get(name, {})
    img = Image.open(SRC / photo)
    img.draft("RGB", (2064, 3096))  # decode at half size, still above 900px per product
    img = ImageOps.exif_transpose(img).convert("RGB")
    k = img.width / GRID
    left, top, right, bottom = box
    pad = 0.14 * max(right - left, bottom - top)
    area = [round(v * k) for v in (left - pad, top - pad, right + pad, bottom + pad)]
    crop = img.crop(area)
    make = lambda pts: shape(smooth(pts) if traced.get("smooth") else pts, crop.size, area[:2], k)

    if "outline" in traced and "model_above" not in traced:
        alpha = make(traced["outline"])
    else:
        alpha = remove(crop, session=model(), only_mask=True)
        last_row = traced.get("model_above", bottom)
        alpha.paste(0, (0, round(last_row * k) - area[1], *crop.size))
        for key in ("outline", "add"):
            if key in traced:
                alpha = ImageChops.lighter(alpha, make(traced[key]))
        if "clip" in traced:
            alpha = ImageChops.darker(alpha, make(traced["clip"]))

    px = np.dstack([np.array(crop), np.array(alpha)])
    px[px[..., 3] < 20] = 0
    out = Image.fromarray(px)
    out = out.crop(out.getchannel("A").getbbox())
    return out.resize((round(out.width * HEIGHT / out.height), HEIGHT), Image.LANCZOS)


def contact_sheet():
    cw, ch = 480, 400
    sheet = Image.new("RGB", (cw * 4, ch * 3), "#2a1a12")
    draw = ImageDraw.Draw(sheet)
    for i, name in enumerate(PRODUCTS):
        im = Image.open(PNG / f"{name}.png")
        im.thumbnail((cw - 40, ch - 60))
        x, y = i % 4 * cw, i // 4 * ch
        sheet.paste(im, (x + (cw - im.width) // 2, y + ch - 20 - im.height), im)
        draw.text((x + 12, y + 10), name, fill="white", font_size=20)
    sheet.save(PNG / "contact-sheet.png")


if __name__ == "__main__":
    PNG.mkdir(exist_ok=True)
    WEB.mkdir(exist_ok=True)
    names = [a for a in sys.argv[1:] if a != "--sheet"]
    for name in names or ([] if "--sheet" in sys.argv else PRODUCTS):
        im = cutout(name)
        im.save(PNG / f"{name}.png")
        im.save(WEB / f"{name}.webp", quality=88, method=4)
        print(name, im.size)
    if all((PNG / f"{name}.png").exists() for name in PRODUCTS):
        contact_sheet()
