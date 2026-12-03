#!/usr/bin/env python3
"""Generate Phase 2 static pages. Run from the repo root."""
from __future__ import annotations

import datetime as dt
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SNIPPETS = Path("/tmp/joe-audit/phase2")
SITE = "https://joemillslagle.com"
PHONE = "(941) 815-3461"
TEL = "+19418153461"
LIC = "BK3403228"
TODAY = "2026-11-30"
TODAY_LONG = "November 30, 2026"

AREAS = [
    dict(slug="sarasota", name="Sarasota", short="Downtown and waterfront",
         title="Sarasota Downtown and Waterfront $1M+ Homes",
         h1="Sarasota downtown and waterfront", eyebrow="Sarasota County",
         loc="City of Sarasota, Sarasota County",
         lede="Downtown Sarasota sits on Sarasota Bay, with waterfront condominiums, boat access, and a walkable core. I help $1M+ buyers and sellers weigh the building, the dock, the flood zone, and the association before they commit.",
         meta="Joseph Millslagle LLC, Broker Associate, Real Broker LLC. Joe Millslagle helps $1M+ buyers and sellers in downtown and waterfront Sarasota. Call or text Joe at (941) 815-3461. FL Lic. BK3403228.",
         sources="Sources: City of Sarasota planning history and bayfront context; USF Sarasota Bay Water Atlas historical notes on 1905 Gulfstream seawalls, 1950s US-41 fill and Island Park, Ringling Causeway 1926 / replacement 1959; Sarasota History Alive on Golden Gate Point and the causeway."),
    dict(slug="siesta-key", name="Siesta Key", short="Gulf-front barrier island",
         title="Siesta Key $1M+ Homes", h1="Siesta Key", eyebrow="Sarasota County",
         loc="Sarasota County barrier island",
         lede="Siesta Key is an eight-mile Gulf barrier island with quartz sand beaches and a mix of condominiums and single-family homes. I help $1M+ buyers look past the beach and into flood zone, insurance, and association rules before they fall in love with a property.",
         meta="Joseph Millslagle LLC, Broker Associate, Real Broker LLC. Joe Millslagle helps $1M+ buyers and sellers on Siesta Key. Call or text Joe at (941) 815-3461. FL Lic. BK3403228.",
         sources="Sources: Siesta Key Chamber of Commerce FAQs (eight-mile island, two bridges, 99% quartz sand); Sarasota County Parks Siesta Beach page (address, quartz-crystal sand, 950+ parking spaces, 2016 renovation, lifeguard hours, 2026 U.S. News rankings, 2025 TripAdvisor Travelers' Choice)."),
    dict(slug="longboat-key", name="Longboat Key", short="Town on the Gulf and bay",
         title="Longboat Key $1M+ Homes", h1="Longboat Key",
         eyebrow="Sarasota and Manatee counties",
         loc="Town of Longboat Key, Sarasota and Manatee counties",
         lede="Longboat Key is a ten-mile barrier island town with the Gulf on one side and Sarasota Bay on the other. The town spans two counties, which matters for taxes, schools, and closing details. I help $1M+ buyers sort those details before they commit.",
         meta="Joseph Millslagle LLC, Broker Associate, Real Broker LLC. Joe Millslagle helps $1M+ buyers and sellers on Longboat Key in Sarasota and Manatee counties. Call or text Joe at (941) 815-3461. FL Lic. BK3403228.",
         sources="Sources: Town of Longboat Key Annual Comprehensive Financial Report, fiscal year ended September 30, 2025 (incorporated November 14, 1955; 10-mile island; 4.75 square miles; estimated 7,445 permanent residents; north Manatee / south Sarasota; Gulf and bay). Town comprehensive-plan facts and figures (coastal vulnerability). Town elections page (two-county voter registration)."),
    dict(slug="lakewood-ranch", name="Lakewood Ranch", short="Master-planned, two counties",
         title="Lakewood Ranch $1M+ Homes", h1="Lakewood Ranch",
         eyebrow="Manatee and Sarasota counties",
         loc="Manatee and Sarasota counties, east of I-75",
         lede="Lakewood Ranch is a large master-planned community east of I-75, with villages in both Manatee and Sarasota counties. I help $1M+ buyers compare the village, the builder, the HOA, and the CDD on the specific property, including new construction and model leasebacks.",
         meta="Joseph Millslagle LLC, Broker Associate, Real Broker LLC. Joe Millslagle helps $1M+ buyers and sellers in Lakewood Ranch, including Waterside and new construction. Call or text Joe at (941) 815-3461. FL Lic. BK3403228.",
         sources="Sources: lakewoodranch.com About page and FAQ (SMR / Uihlein ownership since early 1900s; community development February 1994; 35,000+ acres; two counties; east of I-75; 80,000+ residents; about 46% open space; 150+ trail miles). Lakewood Ranch Facts and Community Statistics, data as of March 31, 2026. CDD assessments are used in many villages; amounts vary and are not quoted here."),
    dict(slug="lido-st-armands", name="Lido Key and St. Armands", short="Beach, Circle, and the causeway",
         title="Lido Key and St. Armands $1M+ Homes", h1="Lido Key and St. Armands",
         eyebrow="City of Sarasota", loc="City of Sarasota, Sarasota County",
         lede="St. Armands Circle and Lido Key sit just over the Ringling Causeway from downtown Sarasota. You can walk from the Circle to Lido Beach. I help $1M+ buyers look at the building, the beach, and the association in the same conversation.",
         meta="Joseph Millslagle LLC, Broker Associate, Real Broker LLC. Joe Millslagle helps $1M+ buyers and sellers on Lido Key and St. Armands. Call or text Joe at (941) 815-3461. FL Lic. BK3403228.",
         sources="Sources: City of Sarasota, St. Armands Circle page (Ringling plan, 1926 bridge, routes). St. Armands Residents Association historical overview (Charles A. St. Amand 1893 homestead; name spelling; Ringling/Burns work; February 7, 1926 opening; National Register January 16, 2001). USF Sarasota Bay Water Atlas (Lido created from Cerol Isles). City of Sarasota North Lido Beach Park; Sarasota County Ted Sperling Park at South Lido Beach."),
    dict(slug="bird-key", name="Bird Key", short="Private island in Sarasota Bay",
         title="Bird Key $1M+ Homes", h1="Bird Key", eyebrow="City of Sarasota",
         loc="City of Sarasota, Sarasota Bay",
         lede="Bird Key is a residential island in Sarasota Bay, just off the Ringling Causeway, with a homeowners association and a yacht club. I help $1M+ buyers read the deed restrictions, the water frontage, and the insurance before they make an offer.",
         meta="Joseph Millslagle LLC, Broker Associate, Real Broker LLC. Joe Millslagle helps $1M+ buyers and sellers on Bird Key in Sarasota. Call or text Joe at (941) 815-3461. FL Lic. BK3403228.",
         sources="Sources: Bird Key Homeowners Association, bkha.org history (first home 1917; original about 13 acres; Ringling 1922; Arvida 1959; expansion to about 250 acres; 511 homes; yacht club built 1960, transferred to residents 1967). BKHA Declaration of Restrictions (originally 1959; later revival and amendments). Causeway access: City of Sarasota / Ringling Causeway history."),
    dict(slug="south-tampa-davis-islands", name="South Tampa and Davis Islands",
         short="Bayshore, Hyde Park, and the islands",
         title="South Tampa and Davis Islands $1M+ Homes",
         h1="South Tampa and Davis Islands", eyebrow="Hillsborough County",
         loc="City of Tampa, Hillsborough County",
         lede="South Tampa and Davis Islands sit on Tampa Bay, close to downtown, with Bayshore Boulevard along the water and a historic island neighborhood at the mouth of the Hillsborough River. I help $1M+ buyers compare the street, the flood zone, and the house before they offer.",
         meta="Joseph Millslagle LLC, Broker Associate, Real Broker LLC. Joe Millslagle helps $1M+ buyers and sellers in South Tampa and Davis Islands. Call or text Joe at (941) 815-3461. FL Lic. BK3403228.",
         sources="Sources: City of Tampa, Davis Islands neighborhood page (D.P. Davis; Little and Big Grassy Key; 1920s fill; Peter O. Knight Airport; yacht club; Tampa General Hospital; Marjorie Park and yacht basin; canal history). City of Tampa Bayshore Boulevard Greenway and Bayshore Linear Park Trail pages (about 4.5 miles, Platt Street to Gandy Boulevard; city description as one of the longest continuous sidewalks in the United States). South Tampa is a region of the City of Tampa, Hillsborough County."),
    dict(slug="snell-isle", name="Snell Isle", short="Waterfront St. Petersburg",
         title="Snell Isle $1M+ Homes", h1="Snell Isle", eyebrow="Pinellas County",
         loc="St. Petersburg, Pinellas County",
         lede="Snell Isle is a waterfront neighborhood in St. Petersburg, near Coffee Pot Bayou and downtown. I help $1M+ buyers weigh the lot, the seawall, and the insurance, then compare it with other Tampa Bay options when that is useful.",
         meta="Joseph Millslagle LLC, Broker Associate, Real Broker LLC. Joe Millslagle helps $1M+ buyers and sellers on Snell Isle in St. Petersburg. Call or text Joe at (941) 815-3461. FL Lic. BK3403228.",
         sources="Sources: St. Petersburg Museum of History, C. Perry Snell background; local historical accounts of the mid-1920s Snell Isle development, 1925 sales, fill and seawalls, and the Coffee Pot Bayou crossing. Snell Isle is a neighborhood in St. Petersburg, Pinellas County. No sale-price statistics are used on this page."),
]

BLOG_SLUG = "how-builder-model-leasebacks-work-for-sarasota-luxury-buyers"
BLOG_TITLE = "How builder model leasebacks work for Sarasota luxury buyers"
BLOG_META = "A plain explanation of builder model-home leasebacks for $1M+ buyers in Sarasota, Lakewood Ranch and nearby coastal markets, including what to confirm before you sign. Call or text Joe."
BLOG_PATH = f"/blog/{BLOG_SLUG}/"

AREA_OPTIONS = "\n".join(
    f'<option value="{a["name"]}">{a["name"]}</option>' for a in AREAS
) + '\n<option value="Not sure yet">Not sure yet</option>\n<option value="Builder leaseback">Builder leaseback</option>'



AREA_PHOTOS = {
    "sarasota": ("Marina Jack and the downtown Sarasota bayfront at sunset", 1600, 1000, 1920, 900,
                 'Photo: Oleg Yunakov, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Marina_Jack_and_the_downtown_Sarasota_Bayfront.jpg">Wikimedia Commons</a>. Cropped.'),
    "siesta-key": ("The wide quartz-sand beach at Siesta Beach on Siesta Key at sunset", 1600, 1000, 1920, 900,
                   'Photo: Fred Hsu, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:2017_Sarasota_Enormity_of_Siesta_Beach_on_Siesta_Key_at_Sunset_03_FRD_9744.jpg">Wikimedia Commons</a>. Cropped.'),
    "longboat-key": ("Gulf of Mexico beach on Longboat Key", 1600, 1000, 1920, 900,
                     'Photo: Guspederson, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Longboat-Key_Beach.jpg">Wikimedia Commons</a>. Cropped.'),
    "lakewood-ranch": ("Lakewood Ranch", 1600, 1000, 1920, 900,
                       "Typographic tile. A commercially licensed luxury photograph actually taken in Lakewood Ranch was not available."),
    "lido-st-armands": ("Lido Beach on Lido Key, with a lifeguard stand on the sand", 1600, 1000, 1920, 900,
                        'Photo: Visit Sarasota County, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Lido_Beach_Rainy.jpg">Wikimedia Commons</a>. Cropped.'),
    "bird-key": ("Waterfront homes along the shore of Bird Key in Sarasota Bay", 1118, 699, 1177, 551,
                 'Photo: Roger W, <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>, via <a href="https://www.flickr.com/photos/24736216@N07/4867300047">Flickr</a>. Cropped.'),
    "south-tampa-davis-islands": ("Bayshore Boulevard in South Tampa, looking north along the bay", 1600, 1000, 1920, 900,
                                  'Photo: Ebyabe, <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>, via <a href="https://commons.wikimedia.org/wiki/File:Tampa_Bayshore_Blvd_looking_north01.jpg">Wikimedia Commons</a>. Cropped.'),
    "snell-isle": ("A waterfront home on Coffee Pot Bayou in Snell Isle, St. Petersburg, in late-afternoon light", 1600, 1000, 1920, 900,
                   'Photo: Calmuziclover, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Late_afternoon_on_Snell_Isle,_St_Petersburg_Florida_2020.jpg">Wikimedia Commons</a>. Cropped.'),
}


def area_photo_img(slug: str) -> str:
    alt, tw, th, *_rest = AREA_PHOTOS[slug]
    return (
        f'<img class="area-photo" src="/img/areas/{slug}.jpg" width="{tw}" height="{th}" '
        f'alt="{alt}" loading="lazy" decoding="async">'
    )


def area_hero_figure(slug: str) -> str:
    alt, _tw, _th, hw, hh, cap = AREA_PHOTOS[slug]
    return (
        f'<figure class="area-hero-photo"><img class="area-hero-img" src="/img/areas/{slug}-hero.jpg" '
        f'width="{hw}" height="{hh}" alt="{alt}" decoding="async">'
        f'<figcaption>{cap} <a href="/photo-credits/">All credits</a>.</figcaption></figure>\n'
    )


def esc(s: str) -> str:
    return (
        s.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def head(title: str, description: str, canonical: str, extra: str = "") -> str:
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0b101a">
<title>{esc(title)} | Joseph Millslagle LLC, Broker Associate, Real Broker LLC</title>
<meta name="description" content="{esc(description)}">
<link rel="canonical" href="{canonical}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{SITE}/joe.jpg">
<meta property="og:site_name" content="Joe Millslagle">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/site.css">
{extra}
</head>
"""


def nav(current: str, contact_href: str = "/#contact") -> str:
    def item(href, label, key):
        cur = ' aria-current="page"' if current == key else ""
        return f'<a href="{href}"{cur}>{label}</a>'

    links = (
        item("/areas/", "Areas", "areas")
        + item("/siesta-key-luxury-homes/", "Siesta Key", "siesta")
        + item("/buying-sarasota-from-out-of-state/", "Out of state", "out")
        + item("/leasebacks/", "Leasebacks", "leasebacks")
        + item("/blog/", "Blog", "blog")
        + item("/reviews/", "Reviews", "reviews")
        + item(contact_href, "Contact", "contact")
    )
    return f"""<a class="skip" href="#main">Skip to content</a>
<header class="topnav">
<div class="nav-inner">
<a class="nav-brand" href="/"><b>Joe Millslagle</b><span>Joseph Millslagle LLC, Broker Associate, Real Broker LLC</span></a>
<details class="nav-menu">
<summary>Menu</summary>
<nav aria-label="Primary">{links}</nav>
</details>
<nav class="nav-links" aria-label="Primary">{links}</nav>
</div>
</header>
"""


def footer() -> str:
    return f"""<footer>
<div class="wrap">
<span class="rule"></span>
<p class="foot-nav"><a href="/areas/">Areas</a><a href="/siesta-key-luxury-homes/">Siesta Key homes over $1M</a><a href="/buying-sarasota-from-out-of-state/">Buying from out of state</a><a href="/leasebacks/">Leasebacks</a><a href="/blog/">Blog</a><a href="/reviews/">Reviews</a><a href="https://keoweewaterfronthomes.com/">Lake Keowee, SC homes</a><a href="/#contact">Contact</a></p>
<p><strong>Joseph Millslagle LLC, Broker Associate, Real Broker LLC</strong><br>FL Lic. {LIC}<br>Florida licensed real estate brokerage, License CQ1049632<br>122 West Pine Street, Suite 300, Orlando, FL 32801<br>Call or text: <a href="tel:{TEL}">{PHONE}</a></p>
<p><span class="eho">Equal Housing Opportunity.</span> I follow the Fair Housing Act and treat every client equally, regardless of race, color, religion, sex, disability, familial status or national origin.</p>
<p>Moving to Upstate South Carolina? <a href="/#upstate">Join our community groups</a>.</p>
<p>Follow: <a href="https://www.instagram.com/the.strongest.realtor">Instagram</a> &middot; <a href="https://www.tiktok.com/@the_strongest_realtor">TikTok</a> &middot; <a href="https://www.zillow.com/profile/JoeMillslagle">Zillow reviews</a></p>
</div>
</footer>
<nav class="bar" aria-label="Contact Joe">
<p class="barname">Joseph Millslagle LLC, Broker Associate, Real Broker LLC</p>
<div class="row">
<a class="call" href="tel:{TEL}">Call Joe</a>
<a class="text" href="sms:{TEL}">Text Joe</a>
</div>
</nav>
<script src="/js/listings-form.js" defer></script>
"""


def cta() -> str:
    return f"""<section id="contact" class="cta">
<div class="wrap">
<span class="rule c"></span>
<h2>Call or text Joe</h2>
<p>Tell me what you are looking for and we will take it from there. {PHONE}</p>
<div class="btns">
<a class="btn primary" href="tel:{TEL}">Call Joe</a>
<a class="btn ghost" href="sms:{TEL}">Text Joe</a>
</div>
<p class="id">Joseph Millslagle LLC, Broker Associate, Real Broker LLC &middot; FL Lic. {LIC}</p>
</div>
</section>
"""


def soft_form(default_area: str = "", heading: str = "Live $1M+ search coming soon") -> str:
    selected = default_area
    options = []
    options.append('<option value="">Select an area</option>')
    for a in AREAS:
        sel = " selected" if a["name"] == selected else ""
        options.append(f'<option value="{esc(a["name"])}"{sel}>{esc(a["name"])}</option>')
    for extra in ("Not sure yet", "Builder leaseback"):
        sel = " selected" if extra == selected else ""
        options.append(f'<option value="{esc(extra)}"{sel}>{esc(extra)}</option>')
    return f"""<div class="search-hold" id="listings">
<h2>{esc(heading)}</h2>
<p>A live $1M+ listing search is coming soon. Until then, I can send new listings by text or email. Tell me how to reach you, or just call or text me at {PHONE}.</p>
<form class="soft-form" data-listings-form action="#" method="get">
<label>Your name <input type="text" name="name" autocomplete="name" required></label>
<label>Phone or email <input type="text" name="contact" autocomplete="tel" required></label>
<label>Area of interest <select name="area" required>{"".join(options)}</select></label>
<label>What you are looking for <textarea name="message" placeholder="Timing, waterfront or not, new construction, or anything else I should know."></textarea></label>
<p class="consent">By sending this, you agree that Joseph Millslagle LLC, Broker Associate, Real Broker LLC, may contact you about $1M+ homes at the phone or email you provide. This form opens a text to Joe at {PHONE}. You can also call.</p>
<div class="form-actions">
<button class="btn primary" type="submit">Text Joe this request</button>
<a class="btn ghost" href="tel:{TEL}">Or call Joe</a>
</div>
</form>
<noscript><p>Text Joe at {PHONE} with your name, how to reach you, and the area you want. You can also call.</p></noscript>
</div>
"""


def write(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")
    print("wrote", path.relative_to(ROOT), "bytes", path.stat().st_size)


def patch_home() -> None:
    p = ROOT / "index.html"
    t = p.read_text(encoding="utf-8")
    # Favicon and stylesheet
    if 'rel="icon"' not in t:
        t = t.replace(
            '<link rel="canonical" href="https://joemillslagle.com/">',
            '<link rel="canonical" href="https://joemillslagle.com/">\n'
            f'<meta property="og:url" content="{SITE}/">\n'
            '<link rel="icon" href="/favicon.ico" sizes="any">\n'
            '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n'
            '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
        )
    # Extract inline CSS already lives in css/site.css; keep a link as well as inline
    # to avoid a flash, but we already copied CSS. Replace inline style with link
    # only if not already linked.
    if 'href="/css/site.css"' not in t:
        start = t.find("<style>")
        end = t.find("</style>")
        if start != -1 and end != -1:
            t = t[:start] + '<link rel="stylesheet" href="/css/site.css">' + t[end + len("</style>"):]
    # Skip + nav: replace brand
    old_brand = '<div class="brand"><b>Joe Millslagle</b><span>Real Broker, LLC</span></div>'
    home_nav = """<a class="skip" href="#main">Skip to content</a>
<header class="topnav">
<div class="nav-inner">
<a class="nav-brand" href="/"><b>Joe Millslagle</b><span>Joseph Millslagle LLC, Broker Associate, Real Broker LLC</span></a>
<details class="nav-menu">
<summary>Menu</summary>
<nav aria-label="Primary"><a href="/areas/">Areas</a><a href="/leasebacks/">Leasebacks</a><a href="/blog/">Blog</a><a href="/reviews/">Reviews</a><a href="#contact">Contact</a></nav>
</details>
<nav class="nav-links" aria-label="Primary"><a href="/areas/">Areas</a><a href="/leasebacks/">Leasebacks</a><a href="/blog/">Blog</a><a href="/reviews/">Reviews</a><a href="#contact">Contact</a></nav>
</div>
</header>
"""
    if old_brand in t:
        t = t.replace(old_brand, home_nav)
    elif 'class="topnav"' not in t:
        raise SystemExit("Could not find home brand block to replace with nav")
    # Area cards inside #sarasota, before closing wrap
    cards = ['<div class="area-grid rv">']
    for a in AREAS:
        cards.append(
            f'<a class="area-card" href="/areas/{a["slug"]}/">{area_photo_img(a["slug"])}<span class="loc">{esc(a["loc"])}</span>'
            f'<h3>{esc(a["name"])}</h3><p>{esc(a["short"])}</p></a>'
        )
    cards.append("</div>")
    cards.append('<p class="rv"><a class="lk-inline" href="/areas/">See all luxury areas</a> &middot; <a href="/leasebacks/">Builder leasebacks</a> &middot; <a href="/blog/">Blog</a></p>')
    insert = "\n".join(cards)
    marker = '<div class="panel rv"><h3>If you are selling</h3>'
    # insert after the selling panel's closing div. Find the selling panel end.
    needle = (
        '<div class="panel rv"><h3>If you are selling</h3>'
        "<p>We talk through timing, pricing and preparation before you list, so there are no surprises once the home is on the market.</p></div>\n"
        "</div>\n</section>"
    )
    if "area-grid" not in t:
        if needle not in t:
            raise SystemExit("Could not find home selling panel to insert area grid")
        t = t.replace(
            needle,
            '<div class="panel rv"><h3>If you are selling</h3>'
            "<p>We talk through timing, pricing and preparation before you list, so there are no surprises once the home is on the market.</p></div>\n"
            + insert
            + "\n</div>\n</section>",
        )
    t = t.replace('<section class="cta">', '<section id="contact" class="cta">')
    # Footer nav
    if "foot-nav" not in t:
        t = t.replace(
            '<span class="rule"></span>\n<p><strong>Joseph Millslagle LLC, Broker Associate, Real Broker LLC</strong>',
            '<span class="rule"></span>\n<p class="foot-nav"><a href="/areas/">Areas</a><a href="/leasebacks/">Leasebacks</a><a href="/blog/">Blog</a><a href="/reviews/">Reviews</a><a href="https://keoweewaterfronthomes.com/">Lake Keowee, SC homes</a><a href="#contact">Contact</a></p>\n<p><strong>Joseph Millslagle LLC, Broker Associate, Real Broker LLC</strong>',
        )
    if "listings-form.js" not in t:
        t = t.replace("</body>", '<script src="/js/listings-form.js" defer></script>\n</body>')
    reviews_html = home_reviews_section()
    faq = '<section id="faq" class="light">'
    if 'id="reviews"' not in t:
        if faq not in t:
            raise SystemExit("Could not find FAQ section to insert reviews")
        t = t.replace(faq, reviews_html + faq, 1)
    else:
        start = t.find('<section id="reviews"')
        end = t.find(faq, start)
        if start == -1 or end == -1:
            raise SystemExit("Could not replace the homepage reviews section")
        t = t[:start] + reviews_html + t[end:]
    p.write_text(t, encoding="utf-8")
    print("patched home index.html", p.stat().st_size)


def area_index() -> None:
    cards = []
    for a in AREAS:
        cards.append(
            f'<a class="area-card" href="/areas/{a["slug"]}/">{area_photo_img(a["slug"])}<span class="loc">{esc(a["loc"])}</span>'
            f'<h3>{esc(a["name"])}</h3><p>{esc(a["short"])}. {esc(a["lede"].split(".")[0])}.</p></a>'
        )
    schema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Luxury areas served by Joe Millslagle",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": i + 1,
                "name": a["name"],
                "url": f"{SITE}/areas/{a['slug']}/",
            }
            for i, a in enumerate(AREAS)
        ],
    }
    extra = f'<script type="application/ld+json">\n{json.dumps(schema, indent=2)}\n</script>'
    html = (
        head(
            "Luxury Areas for $1M+ Buyers in Sarasota, Tampa and St. Petersburg",
            "Area guides for $1M+ buyers and sellers in Sarasota, Siesta Key, Longboat Key, Lakewood Ranch, Lido and St. Armands, Bird Key, South Tampa and Davis Islands, and Snell Isle. Call or text Joe.",
            f"{SITE}/areas/",
            extra,
        )
        + "<body>\n"
        + nav("areas")
        + f"""<main id="main">
<div class="page-hero"><div class="wrap">
<p class="crumb"><a href="/">Home</a> / Areas</p>
<p class="eyebrow">Florida service area</p>
<h1>Luxury areas I work in</h1>
<p class="lede">These pages are for $1M+ buyers and sellers in Sarasota, Manatee, Charlotte, Hillsborough, Pinellas and Pasco counties. I will show you what is actually available, then walk you through flood zone, insurance and association rules before you commit.</p>
</div></div>
<section class="light"><div class="wrap-wide">
<div class="area-grid three">
{"".join(cards)}
</div>
</div></section>
<section class="sand"><div class="wrap">
{soft_form("", "Get new $1M+ listings by text or email")}
</div></section>
{cta()}
</main>
"""
        + footer()
        + "</body>\n</html>\n"
    )
    write(ROOT / "areas" / "index.html", html)


def area_pages() -> None:
    for a in AREAS:
        body = (SNIPPETS / "areas" / f"{a['slug']}.html").read_text(encoding="utf-8")
        if a["slug"] == "lakewood-ranch":
            old_lb = (
                'If a leaseback might fit your timing, I keep a current list on my '
                '<a href="/leasebacks/">luxury builder leasebacks</a> page.'
            )
            new_lb = (
                old_lb
                + ' The <a href="/blog/ar-homes-lago-wild-blue-model-leaseback/">'
                "AR Homes Lago model in Wild Blue at Waterside</a> is one of the published offers."
            )
            if old_lb in body and "ar-homes-lago-wild-blue-model-leaseback" not in body:
                body = body.replace(old_lb, new_lb)
        others = "".join(
            f'<a class="area-card" href="/areas/{b["slug"]}/">{area_photo_img(b["slug"])}<span class="loc">{esc(b["loc"])}</span>'
            f'<h3>{esc(b["name"])}</h3><p>{esc(b["short"])}</p></a>'
            for b in AREAS
            if b["slug"] != a["slug"]
        )
        schema = {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": a["title"],
            "description": a["meta"],
            "url": f"{SITE}/areas/{a['slug']}/",
            "isPartOf": {"@type": "WebSite", "url": SITE + "/", "name": "Joe Millslagle"},
            "about": {"@type": "Place", "name": a["name"], "description": a["loc"]},
            "author": {
                "@type": "RealEstateAgent",
                "name": "Joseph Millslagle LLC",
                "telephone": TEL,
                "identifier": LIC,
                "parentOrganization": {"@type": "Organization", "name": "Real Broker LLC"},
            },
        }
        extra = f'<script type="application/ld+json">\n{json.dumps(schema, indent=2)}\n</script>'
        html = (
            head(a["title"], a["meta"], f"{SITE}/areas/{a['slug']}/", extra)
            + "<body>\n"
            + nav("areas")
            + f"""<main id="main">
<!-- {a['sources']} -->
<div class="page-hero"><div class="wrap">
<p class="crumb"><a href="/">Home</a> / <a href="/areas/">Areas</a> / {esc(a["name"])}</p>
<p class="eyebrow">{esc(a["eyebrow"])}</p>
<h1>{esc(a["h1"])}</h1>
<p class="lede">{esc(a["lede"])}</p>
</div></div>
{area_hero_figure(a["slug"])}<section class="light"><div class="article-body">
{body}
<p class="id">Joseph Millslagle LLC, Broker Associate, Real Broker LLC &middot; FL Lic. {LIC} &middot; {PHONE}</p>
</div></section>
<section class="dark"><div class="wrap">
{soft_form(a["name"])}
</div></section>
<section class="light"><div class="wrap-wide">
<span class="rule"></span>
<h2>Other luxury areas</h2>
<div class="area-grid">{others}</div>
</div></section>
{cta()}
</main>
"""
            + footer()
            + "</body>\n</html>\n"
        )
        write(ROOT / "areas" / a["slug"] / "index.html", html)


def leasebacks_page() -> None:
    others = [
        ("Lee Wetherington Homes", "Sand Dollar model", "Shellstone at Waterside, Lakewood Ranch", "800 Blue Shell Loop, Sarasota, FL", "Sarasota County"),
        ("Lee Wetherington Homes", "Solstice III model", "Everly at Wellen Park, Venice", "11710 Blissby Street, Venice, FL", "Sarasota County"),
        ("AR Homes by Arthur Rutenberg", "Grandview model", "Victoria Lakes, Odessa", "11292 Kingly Lane, Odessa, FL", "Hillsborough County"),
    ]
    other_html = []
    for builder, model, community, address, county in others:
        other_html.append(
            f"""<article class="lb-card">
<p class="tag pending">Terms confirmed on request</p>
<h3>{esc(builder)} &mdash; {esc(model)}</h3>
<p class="lb-meta">{esc(community)} &middot; {esc(county)}<br>{esc(address)}</p>
<p>A $1M+ builder model leaseback has been offered at this home. Rent, term, and net price are not published here. I will confirm the current terms with the sales office before you rely on them.</p>
</article>
"""
        )
    schema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Luxury builder leasebacks",
        "description": "Current $1M+ builder model-home leasebacks in Joe Millslagle's Florida service area. Confirm terms before you rely on them.",
        "url": f"{SITE}/leasebacks/",
        "dateModified": "2026-12-03",
        "author": {"@type": "RealEstateAgent", "name": "Joseph Millslagle LLC", "identifier": LIC, "parentOrganization": {"@type": "Organization", "name": "Real Broker LLC"}},
    }
    extra = f'<script type="application/ld+json">\n{json.dumps(schema, indent=2)}\n</script>'
    html = (
        head(
            "Luxury Builder Leasebacks for $1M+ Buyers",
            "Current $1M+ builder model-home leasebacks in Sarasota, Lakewood Ranch, Wellen Park and nearby markets. Only builder-confirmed terms are listed with numbers. Call or text Joe.",
            f"{SITE}/leasebacks/",
            extra,
        )
        + "<body>\n"
        + nav("leasebacks")
        + f"""<main id="main">
<!-- Sources: /workspace/fl-leasebacks/leasebacks-2026-11-29.md. Lago terms: Nov 30, 2026 approved brief. Wellen Park Pallazio II terms: Blaise Devera, TM Community Sales Manager, email Dec 2, 2026. Skye Ranch Lavello (10606 Eclipse) and Pallazio II (10594 Eclipse) terms: Jan Silverman, TM Community Sales Manager, email Dec 2, 2026, and Model Home Leasebacks ESP Skye 11.09.2026. Other current opportunities without builder-confirmed figures are named only. Builder photographs are not used on this page. -->
<div class="page-hero"><div class="wrap">
<p class="crumb"><a href="/">Home</a> / Leasebacks</p>
<p class="eyebrow">Updated December 3, 2026</p>
<h1>Luxury builder leasebacks</h1>
<p class="lede">You buy a builder's model home. The builder leases it back for a set period and keeps using it as the model. When the lease ends, you move in, or you sell or rent it, subject to the association rules. This page is only for $1M+ homes in my Florida service area.</p>
</div></div>
<section class="light"><div class="wrap">
<p>Sales offices can change availability and terms quickly. Confirm every figure with me and with the listing or sales office before you write an offer or send it to a buyer. Read a plain explanation of how these deals work in <a href="{BLOG_PATH}">How builder model leasebacks work for Sarasota luxury buyers</a>. Each confirmed offer below links to a short article.</p>
<article class="lb-card confirmed" id="ar-homes-lago">
<p class="tag">Builder-confirmed</p>
<h3>AR Homes Lago model at Wild Blue</h3>
<p class="lb-meta">Wild Blue at Waterside, Lakewood Ranch &middot; Sarasota County<br>263 Crystal Waters Drive, Sarasota, FL 34240</p>
<dl>
<dt>Leaseback</dt>
<dd>24 months, valued at $352,800</dd>
<dt>Pool incentive</dt>
<dd>$228,000, expires December 31, 2026</dd>
</dl>
<p>These are the builder-confirmed terms I am publishing as of {TODAY_LONG}. I will re-confirm they are still in force before you rely on them in an offer. Furnishings, HOA, CDD, and how the net price is calculated should be reviewed in the contract and lease, not from this summary alone.</p>
<p><a href="/blog/ar-homes-lago-wild-blue-model-leaseback/">Read the article: AR Homes Lago Model Leaseback: Wild Blue at Waterside, Lakewood Ranch</a></p>
</article>
<article class="lb-card confirmed" id="esplanade-wellen-park">
<p class="tag">Builder-confirmed</p>
<h3>Taylor Morrison Pallazio II models at Esplanade at Wellen Park</h3>
<p class="lb-meta">Esplanade at Wellen Park, Englewood &middot; Sarasota County<br>Venice / Englewood area</p>
<dl>
<dt>Leaseback</dt>
<dd>8% a year to the buyer. 1-year minimum; the builder may extend 6 months at a time, up to 14 times. The sales manager expects about 4 to 5 years.</dd>
<dt>26128 Asparano Avenue</dt>
<dd>$1,249,729, with a pool. About $8,330 a month at 8%.</dd>
<dt>26112 Asparano Avenue</dt>
<dd>$1,049,056, the sales center, with no pool. About $6,990 a month at 8%.</dd>
<dt>Who pays what</dt>
<dd>Taylor Morrison pays utilities and maintenance. The buyer pays HOA, CDD, homeowners insurance, and property taxes.</dd>
<dt>Closing incentive</dt>
<dd>$15,000 toward closing costs for cash buyers, or for buyers who use Taylor Morrison's affiliated lender.</dd>
<dt>Plan and size</dt>
<dd>Both are 3 bedrooms, 3.5 baths, 2,833 square feet. The builder says the <a href="https://www.taylormorrison.com/fl/sarasota/englewood/esplanade-at-wellen-park/floor-plans/palermo">Palermo floor plan</a> is basically the same layout as the Pallazio II.</dd>
</dl>
<p>These are the builder-confirmed terms I am publishing as of December 2, 2026. I will re-confirm they are still in force before you rely on them in an offer. HOA, CDD, insurance, taxes, and the lease itself should be reviewed in the contract, not from this summary alone.</p>
<p>This is not my listing. Terms are set by the builder and subject to change; verify with Taylor Morrison. Call or text Joe at <a href="tel:+19418153461">(941) 815-3461</a>.</p>
<p><a href="/blog/wellen-park-pallazio-ii-model-home-leaseback/">Read the article: Wellen Park Pallazio II Model Home Leaseback: Esplanade at Wellen Park, Sarasota</a></p>
</article>
<article class="lb-card confirmed" id="skye-ranch-lavello">
<p class="tag">Builder-confirmed</p>
<h3>Taylor Morrison Lavello model at Esplanade at Skye Ranch</h3>
<p class="lb-meta">Esplanade at Skye Ranch, Sarasota &middot; Sarasota County<br>10606 Eclipse Street, Sarasota, FL 34241</p>
<dl>
<dt>Leaseback</dt>
<dd>8% a year to the buyer. 1-year minimum; Taylor Morrison may extend in 6-month increments.</dd>
<dt>10606 Eclipse Street</dt>
<dd>$999,540, with a pool, spa, and water view. An estimated $6,664 a month at 8%.</dd>
<dt>Who pays what</dt>
<dd>Taylor Morrison pays all utilities, maintenance, and repairs during the lease.</dd>
<dt>Closing and financing</dt>
<dd>$15,000 toward closing costs. Financing is available as an investment loan; there is no below-market rate.</dd>
<dt>Plan and size</dt>
<dd>The Lavello is the builder's new name for the Lazio II. 3 bedrooms, 3.5 baths, 2,306 square feet, one story, with a 2-car garage. See the <a href="https://www.taylormorrison.com/fl/sarasota/sarasota/skye-ranch-esplanade/floor-plans/lavello">Lavello floor plan</a>.</dd>
</dl>
<p>These are the builder-confirmed terms I am publishing as of December 2, 2026. I will re-confirm they are still in force before you rely on them in an offer. HOA, CDD, insurance, taxes, and the lease itself should be reviewed in the contract, not from this summary alone.</p>
<p>This is not my listing. Terms are set by the builder and subject to change; verify with Taylor Morrison. Call or text Joe at <a href="tel:+19418153461">(941) 815-3461</a>.</p>
<p><a href="/blog/skye-ranch-lavello-model-home-leaseback/">Read the article: Skye Ranch Lavello Model Home Leaseback: Esplanade at Skye Ranch, Sarasota</a></p>
</article>
<article class="lb-card confirmed" id="skye-ranch-pallazio-ii">
<p class="tag">Builder-confirmed</p>
<h3>Taylor Morrison Pallazio II model at Esplanade at Skye Ranch</h3>
<p class="lb-meta">Esplanade at Skye Ranch, Sarasota &middot; Sarasota County<br>10594 Eclipse Street, Sarasota, FL 34241</p>
<dl>
<dt>Leaseback</dt>
<dd>8% a year to the buyer. 1-year minimum; Taylor Morrison may extend in 6-month increments.</dd>
<dt>10594 Eclipse Street</dt>
<dd>$1,249,616, with a pool, spa, and water view. An estimated $8,331 a month at 8%.</dd>
<dt>Who pays what</dt>
<dd>Taylor Morrison pays all utilities, maintenance, and repairs during the lease.</dd>
<dt>Closing and financing</dt>
<dd>$15,000 toward closing costs. Financing is available as an investment loan; there is no below-market rate.</dd>
<dt>Plan and size</dt>
<dd>3 bedrooms, 3.5 baths, 2,833 square feet, one story, with a 3-car garage. The builder's <a href="https://www.taylormorrison.com/fl/sarasota/sarasota/skye-ranch-esplanade/floor-plans/palermo">Palermo floor plan</a> is the current name for this layout.</dd>
</dl>
<p>These are the builder-confirmed terms I am publishing as of December 2, 2026. I will re-confirm they are still in force before you rely on them in an offer. HOA, CDD, insurance, taxes, and the lease itself should be reviewed in the contract, not from this summary alone.</p>
<p>This is not my listing. Terms are set by the builder and subject to change; verify with Taylor Morrison. Call or text Joe at <a href="tel:+19418153461">(941) 815-3461</a>.</p>
<p><a href="/blog/skye-ranch-pallazio-ii-model-home-leaseback/">Read the article: Skye Ranch Pallazio II Model Home Leaseback: Esplanade at Skye Ranch, Sarasota</a></p>
</article>
<h2>Other current $1M+ leasebacks</h2>
<p>These homes were offered as $1M+ model leasebacks on the Nov 29&ndash;30, 2026 research check. Specific rent, term, and net-price figures were not published, or are not treated as builder-confirmed here. I will get current terms on request.</p>
{"".join(other_html)}
<p class="note-box">Homes that were previously advertised as leasebacks but could not be verified as current, including some that are now sold or off market, are not listed above.</p>
</div></section>
<section class="sand"><div class="wrap">
<span class="rule"></span>
<h2>Builder incentives by community</h2>
<p class="posted">Updated December 2, 2026</p>
<article class="lb-card confirmed">
<p class="tag">Verified</p>
<h3>Wild Blue at Waterside, Lakewood Ranch</h3>
<p class="lb-meta">AR Homes Lago model &middot; 263 Crystal Waters Drive</p>
<p>Pool incentive of $228,000, expires December 31, 2026. This is the same incentive attached to the builder-confirmed leaseback above. Confirm with the sales office that it is still in force before you write an offer.</p>
</article>
<article class="lb-card confirmed">
<p class="tag">Verified</p>
<h3>Esplanade at Wellen Park, Englewood</h3>
<p class="lb-meta">Taylor Morrison Pallazio II models &middot; 26128 and 26112 Asparano Avenue</p>
<p>$15,000 toward closing costs for cash buyers, or for buyers who use Taylor Morrison's affiliated lender. This is the same incentive attached to the builder-confirmed leaseback above. Confirm with the sales office that it is still in force before you write an offer.</p>
</article>
<article class="lb-card confirmed">
<p class="tag">Verified</p>
<h3>Esplanade at Skye Ranch, Sarasota</h3>
<p class="lb-meta">Taylor Morrison Lavello at 10606 Eclipse Street and Pallazio II at 10594 Eclipse Street</p>
<p>$15,000 toward closing costs. Financing is available as an investment loan; there is no below-market rate. These are the same closing and financing terms attached to the builder-confirmed leasebacks above. Confirm with the sales office that they are still in force before you write an offer.</p>
</article>
<p>This section will be updated as other incentives are confirmed. No other community incentives are verified for publication as of December 2, 2026.</p>
</div></section>
<section class="dark"><div class="wrap">
{soft_form("Builder leaseback", "Get the current leaseback list by text or email")}
</div></section>
{cta()}
</main>
"""
        + footer()
        + "</body>\n</html>\n"
    )
    write(ROOT / "leasebacks" / "index.html", html)


def blog_pages() -> None:
    post_body = (SNIPPETS / "blog-post.html").read_text(encoding="utf-8")
    stale = (
        "The only $1M+ leaseback I am treating as builder-confirmed on this site today is the "
        "AR Homes Lago model at Wild Blue in Lakewood Ranch. The published terms, as of this writing, "
        "include a 24-month leaseback valued at $352,800 and a pool incentive of $228,000, with the "
        "incentive set to expire December 31, 2026. Other $1M+ models in the area have been offered "
        "with a leaseback, but the rent and term were not published. Those are listed on my "
        '<a href="/leasebacks/">luxury builder leasebacks</a> page as terms confirmed on request. '
        "I will confirm the current numbers with the sales office before you rely on them."
    )
    current = (
        'Builder-confirmed $1M+ leasebacks are listed on my <a href="/leasebacks/">luxury builder leasebacks</a> '
        'page, with a short article on each published offer. The <a href="/blog/ar-homes-lago-wild-blue-model-leaseback/">'
        "AR Homes Lago model at Wild Blue in Lakewood Ranch</a> includes a 24-month leaseback valued at $352,800 "
        "and a pool incentive of $228,000, with the incentive set to expire December 31, 2026. Taylor Morrison's "
        'published offers are the <a href="/blog/wellen-park-pallazio-ii-model-home-leaseback/">Pallazio II models at '
        'Esplanade at Wellen Park</a> and the <a href="/blog/skye-ranch-lavello-model-home-leaseback/">Lavello</a> and '
        '<a href="/blog/skye-ranch-pallazio-ii-model-home-leaseback/">Pallazio II</a> models at Esplanade at Skye Ranch. '
        "Other $1M+ models in the area have been offered with a leaseback, but the rent and term are not published here. "
        "I will confirm the current numbers with the sales office before you rely on them."
    )
    post_body = post_body.replace(stale, current)
    canonical = SITE + BLOG_PATH
    article_schema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": BLOG_TITLE,
        "description": BLOG_META,
        "datePublished": TODAY,
        "dateModified": TODAY,
        "author": {
            "@type": "RealEstateAgent",
            "name": "Joseph Millslagle LLC",
            "url": SITE + "/",
            "jobTitle": "Broker Associate",
            "identifier": LIC,
            "parentOrganization": {"@type": "Organization", "name": "Real Broker LLC"},
        },
        "publisher": {
            "@type": "Organization",
            "name": "Joseph Millslagle LLC",
            "parentOrganization": {"@type": "Organization", "name": "Real Broker LLC"},
            "logo": {"@type": "ImageObject", "url": SITE + "/joe.jpg"},
        },
        "image": SITE + "/joe.jpg",
        "mainEntityOfPage": {"@type": "WebPage", "@id": canonical},
        "articleSection": "Luxury real estate",
        "inLanguage": "en-US",
    }
    extra = f'<script type="application/ld+json">\n{json.dumps(article_schema, indent=2)}\n</script>'
    post = (
        head(BLOG_TITLE, BLOG_META, canonical, extra)
        + "<body>\n"
        + nav("blog")
        + f"""<main id="main">
<div class="page-hero"><div class="wrap">
<p class="crumb"><a href="/">Home</a> / <a href="/blog/">Blog</a> / Leasebacks</p>
<p class="eyebrow">For $1M+ buyers</p>
<h1>{esc(BLOG_TITLE)}</h1>
<p class="lede">A plain look at how a builder model leaseback works, what the money usually looks like, and what to confirm before you sign.</p>
</div></div>
<article class="article"><div class="article-body">
<p class="posted">Posted {TODAY_LONG} &middot; Joseph Millslagle LLC, Broker Associate, Real Broker LLC &middot; FL Lic. {LIC}</p>
{post_body}
</div></article>
{cta()}
</main>
"""
        + footer()
        + "</body>\n</html>\n"
    )
    write(ROOT / "blog" / BLOG_SLUG / "index.html", post)

    index = (
        head(
            "Luxury Real Estate Blog",
            "Joseph Millslagle LLC, Broker Associate, Real Broker LLC. Notes for $1M+ buyers and sellers in Sarasota, Lakewood Ranch, Tampa and St. Petersburg.",
            f"{SITE}/blog/",
        )
        + "<body>\n"
        + nav("blog")
        + f"""<main id="main">
<div class="page-hero"><div class="wrap">
<p class="crumb"><a href="/">Home</a> / Blog</p>
<p class="eyebrow">$1M+ market notes</p>
<h1>Blog</h1>
<p class="lede">Short, practical writing for buyers and sellers of $1M+ homes in my Florida service area. I will tell you what I can confirm, and I will say so when I cannot.</p>
</div></div>
<section class="light"><div class="wrap">
<a class="post-card" href="/blog/wellen-park-pallazio-ii-model-home-leaseback/">
<p class="posted">December 3, 2026</p>
<h2>Wellen Park Pallazio II Model Home Leaseback: Esplanade at Wellen Park, Sarasota</h2>
<p>Two Taylor Morrison Pallazio II models at Esplanade at Wellen Park are offered with a builder leaseback that pays 8% a year, in the Venice and Englewood area of Sarasota County.</p>
</a>
<a class="post-card" href="/blog/skye-ranch-lavello-model-home-leaseback/">
<p class="posted">December 3, 2026</p>
<h2>Skye Ranch Lavello Model Home Leaseback: Esplanade at Skye Ranch, Sarasota</h2>
<p>The Taylor Morrison Lavello at 10606 Eclipse Street, Esplanade at Skye Ranch, is offered with an 8% a year builder leaseback. The Lavello is the builder's new name for the Lazio II.</p>
</a>
<a class="post-card" href="/blog/skye-ranch-pallazio-ii-model-home-leaseback/">
<p class="posted">December 3, 2026</p>
<h2>Skye Ranch Pallazio II Model Home Leaseback: Esplanade at Skye Ranch, Sarasota</h2>
<p>The Taylor Morrison Pallazio II at 10594 Eclipse Street, Esplanade at Skye Ranch, is offered with an 8% a year builder leaseback on a Sarasota new-construction model.</p>
</a>
<a class="post-card" href="/blog/ar-homes-lago-wild-blue-model-leaseback/">
<p class="posted">December 3, 2026</p>
<h2>AR Homes Lago Model Leaseback: Wild Blue at Waterside, Lakewood Ranch</h2>
<p>The AR Homes Lago model in Wild Blue at Waterside is offered with a 24-month builder leaseback valued at $352,800, plus a pool incentive through December 31, 2026.</p>
</a>
<a class="post-card" href="{BLOG_PATH}">
<p class="posted">{TODAY_LONG}</p>
<h2>{esc(BLOG_TITLE)}</h2>
<p>How a builder model leaseback works, how the money is usually structured, and what to confirm before you write an offer.</p>
</a>
</div></section>
{cta()}
</main>
"""
        + footer()
        + "</body>\n</html>\n"
    )
    write(ROOT / "blog" / "index.html", index)


def robots_and_sitemap() -> None:
    write(
        ROOT / "robots.txt",
        f"User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n",
    )
    paths = [
        "/",
        "/areas/",
        *[f"/areas/{a['slug']}/" for a in AREAS],
        "/leasebacks/",
        "/blog/",
        BLOG_PATH,
        "/blog/wellen-park-pallazio-ii-model-home-leaseback/",
        "/blog/skye-ranch-lavello-model-home-leaseback/",
        "/blog/skye-ranch-pallazio-ii-model-home-leaseback/",
        "/blog/ar-homes-lago-wild-blue-model-leaseback/",
        "/siesta-key-luxury-homes/",
        "/buying-sarasota-from-out-of-state/",
        "/reviews/",
    ]
    urls = []
    for path in paths:
        urls.append(
            "  <url>\n"
            f"    <loc>{SITE}{path}</loc>\n"
            f"    <lastmod>{TODAY}</lastmod>\n"
            "  </url>"
        )
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls)
        + "\n</urlset>\n"
    )
    write(ROOT / "sitemap.xml", xml)


def sources_file() -> None:
    lines = [
        "# Sources for Phase 2 area pages, leasebacks, and the first blog post",
        "",
        f"Compiled {TODAY_LONG}. Facts on the public pages are limited to what these sources support. No invented sale-price medians, rent figures, or inventory counts. Service area is Sarasota, Manatee, Charlotte, Hillsborough, Pinellas, and Pasco only.",
        "",
        "## Leasebacks and incentives",
        "- Research memo: `/workspace/fl-leasebacks/leasebacks-2026-11-29.md` (checked late Nov 29 through early Nov 30, 2026).",
        "- AR Homes Lago at Wild Blue: https://www.arhomes.com/builder/nelson-homes-inc/available-homes/lago-model-at-wild-blue/ ; https://lakewoodranch.com/homes/lago-model-leaseback/ ; MLS A4696083.",
        "- Published numbers used on the site (per the approved Nov 30, 2026 brief): 24-month leaseback valued at $352,800; pool incentive $228,000; expires December 31, 2026.",
        "- Other current $1M+ leaseback homes are named from the memo (builder pages and/or MLS) without unpublished rent, term, or price figures.",
        "",
        "## Sarasota downtown and waterfront",
        "- USF Sarasota Bay Water Atlas historical notes: 1905 Gulfstream Avenue seawalls; 1950s U.S. 41 fill and Island Park; Ringling Causeway completed 1926, replaced 1959.",
        "- Sarasota History Alive, history of Cedar Point / Golden Gate Point and the causeway.",
        "- City of Sarasota planning / downtown historic context.",
        "",
        "## Siesta Key",
        "- Sarasota County Parks, Siesta Beach: https://www.sarasotacountyparks.com/parks-and-facilities/discover-a-park/destination-parks/siesta-beach",
        "- Siesta Key Chamber of Commerce FAQs: https://www.siestakeychamber.com/plan-your-trip/faqs/",
        "",
        "## Longboat Key",
        "- Town of Longboat Key Annual Comprehensive Financial Report, fiscal year ended September 30, 2025: https://flauditor.gov/pages/mun_efile%20rpts/2025%20longboat%20key.pdf",
        "- Town of Longboat Key comprehensive-plan facts and elections pages: https://www.longboatkey.org/",
        "",
        "## Lakewood Ranch",
        "- https://lakewoodranch.com/about-us/ and https://lakewoodranch.com/connect/faq/",
        "- Lakewood Ranch Facts and Community Statistics, data as of March 31, 2026: https://lakewoodranch.com/wp-content/uploads/2026/07/95881_LWR_FactSheet_July2026.pdf",
        "",
        "## Lido Key and St. Armands",
        "- City of Sarasota, St. Armands Circle: https://www.sarasotafl.gov/Our-City/St-Armands-Circle",
        "- St. Armands Residents Association historical overview: https://starmands.org/historical-overview",
        "- USF Sarasota Bay Water Atlas (Lido Key / Cerol Isles).",
        "- North Lido Beach Park (City of Sarasota); Ted Sperling Park at South Lido Beach (Sarasota County).",
        "",
        "## Bird Key",
        "- Bird Key Homeowners Association history: https://www.bkha.org/historical-marker-2",
        "- BKHA Declaration of Restrictions (1959 origin; later revival and amendments).",
        "",
        "## South Tampa and Davis Islands",
        "- City of Tampa, Davis Islands: https://www.tampa.gov/neighborhoods/davis-islands",
        "- City of Tampa Bayshore Boulevard Greenway / Bayshore Linear Park Trail pages.",
        "",
        "## Snell Isle",
        "- St. Petersburg Museum of History, C. Perry Snell: https://historystpete.org/blog/c-perry-snell-in-the-pursuit-of-beauty/",
        "- Local historical accounts of the mid-1920s development, 1925 sales, and the Coffee Pot Bayou crossing.",
        "",
        "## Facts not verified or not published",
        "- Current $1M+ median or average sale prices in any of these areas.",
        "- Unpublished leaseback rent, term, or net-price math on any home other than the AR Lago terms listed above.",
        "- Pool-incentive expiration conflicts noted in the November research memo (an earlier flyer window versus the December 31, 2026 date used here as approved).",
        "- Garage-count and pool-credit conflicts on the Lago listing were not resolved; those disputed figures are omitted from the public page.",
        "- Exact school-assignment and insurance-premium figures, which vary by address.",
    ]
    write(ROOT / "sources.md", "\n".join(lines) + "\n")


REALTOR_PROFILE = "https://www.realtor.com/realestateagents/5a565e2b1cfdba0010e4e1a2"
FEATURED = ("seller-sarasota", "mark-baker", "buyer-venice")


def tidy_paragraphs(text: str) -> list[str]:
    """Keep the words. Collapse only obvious runs of whitespace."""
    paras = []
    for block in text.strip().split("\n\n"):
        flattened = " ".join(block.split())
        if flattened:
            paras.append(flattened)
    return paras


def public_name(name: str) -> str:
    if name in {"Buyer", "Seller", "Dana & Perry", "superscaff"}:
        return name
    if name == "Mru And Avi Patel":
        return "Mru and Avi P."
    parts = name.split()
    if len(parts) < 2:
        return name
    return f"{parts[0]} {parts[-1][0].upper()}."


def _review(**kwargs) -> dict:
    kwargs["paragraphs"] = tidy_paragraphs(kwargs.pop("text"))
    kwargs["display"] = kwargs.get("display") or public_name(kwargs["name"])
    return kwargs


# Realtor.com public profile: 5.0 with 21 reviews. The shorter March 30, 2019
# Michael Collier recommendation is omitted; the longer note from the same
# minute is kept. The headline stays "21 reviews" for Realtor.com and does
# not add the Facebook notes into that count.
REVIEW_HEADLINE = "5.0 on Realtor.com, 21 reviews, plus Facebook recommendations"
REVIEW_DESCRIPTION = (
    "Joseph Millslagle LLC, Broker Associate, Real Broker LLC. "
    "5.0 on Realtor.com, 21 reviews, plus Facebook recommendations. "
    "Call or text Joe at (941) 815-3461. FL Lic. BK3403228."
)
REVIEWS = [
    _review(
        id="seller-north-port-2023-04",
        kind="review",
        name="Seller",
        role="Seller",
        location="North Port, FL",
        date="April 2023",
        text="We have sold a few homes with Joe & Laura Millslagle and they always make the process a great experience. From the moment we decided to sell they were helpful and there to guide us through each step to get us through a successful closing. They are professional and easy to communicate with. With the ever changing market it was great to have such dedicated professionals on our side. We highly recommend them and look forward to working with them again.",
    ),
    _review(
        id="gail-gartland",
        kind="review",
        name="Gail Gartland",
        role="Buyer",
        location="Englewood, FL",
        date="April 2023",
        text="Joe was wonderful!! He helped me with the purchase of my new home! Going over and above to find me the right home! I would highly recommend him to anyone who is looking to buy or sale a home! Great person!!",
    ),
    _review(
        id="randi-evans",
        kind="review",
        name="Randi Evans",
        role="Buyer",
        location="Bradenton, FL",
        date="April 2023",
        text=(
            "We are a transitioning military family who have never purchased a home, until now. We left Hawaii and moved to Florida not knowing anything about the area. We are from CA originally and my husband\u2019s job brought us to Sarasota. We were referred to Joe from a military family friend and were so glad we asked them for the referral!  Joe was so warm, kind and accommodating!\n\n"
            "I came from CA for one weekend and he made time to meet with us and show us numerous homes (new and old) even though he ultimately knew where I wanted to end up! Without ever meeting me or my husband he knew we were going to want to end up exactly where we ended up!  He still took the time to let me see all the homes I wanted to see.    With this being our first home we had a LOT of questions and concerns along the way and Joe never made us feel less then. He was never pushy or forceful he really just felt like a friend of the family who was supporting us along the way!  We could never thank him enough for being with us on this journey, we can\u2019t wait for this new chapter in our lives and what a positive experience we had with him. Joe was always easy to get a hold of, available to explain things we didn\u2019t understand, and willing to speak on our behalf during hard times.  We would choose Joe over and over again and we would refer him to all our friends and family!  He feels like family now, he\u2019s kind of stuck with us!"
        ),
    ),
    _review(
        id="mru-avi-patel",
        kind="review",
        name="Mru And Avi Patel",
        role="Seller",
        location="North Port, FL",
        date="February 2023",
        text="We had hired Joe & Laura Millslagle after our last agent failed to get our house sold. They got the job done in 3 months and they were always there for our phone calls/text. They are friendly and helpful. We still call them for help - refferals for a/c person etc and they are always willing to help.",
    ),
    _review(
        id="clyde-gifford",
        kind="review",
        name="Clyde Gifford",
        role="Buyer",
        location="Cleveland, FL",
        date="February 2023",
        text=(
            "trying to buy a home and living in another state is not an easy task, you need a guy like joe...\n\n"
            "He was our eyes, looking at pictures on the computer just don't cut it.. we tased with joe in length on what we were looking for and he clearly listened... never trying to sway us into a house just to make a sale.\n\n"
            "we would find homes and it was a quick phone call to joe and he shot out there to look at it before we lost a chance at it... he sent us video, more pictures and gave us his honest opinion on the properties . Joe helped us find our retirement home... what a ride it was!! Couldn't ever thank him enough.\n\n"
            "Most recently we did the same thing again buying a home for our daughter, buying a home without ever going to look at it, using joe as our eyes and listening to him guide us through yet another sale that couldn't have been any smoother...\n\n"
            "'\" couldn't have done it all with  out his help\""
        ),
    ),
    _review(
        id="walter-krehel",
        kind="review",
        name="Walter Krehel",
        role="Buyer",
        location="Englewood, FL",
        date="February 2023",
        text=(
            "I have had the pleasure of working with Joe for two years now. Joe stuck with me even when I told him I may rent the first year to get an idea of where I wanted to be located. There was no pressure. Joe treated me like family. His expert advice was only a phone call away. What a wonderful experience dealing with an easy going, super friendly, positive realtor who went out of his way to help me. Joe has many professional contacts who made the process go smoothly. When I ran into a problem or two, Joe calmed me down and did some of the leg work for me. I can't tell you how much this meant to me as I'm located a thousand miles form my recently purchased home.\n\n"
            "I have to tell you that I felt like Joe shared in my excitement as I  picked out the right house, in the right location. I purchased the house weeks ago and Joe is still a text message or phone call away when I need advice or a helping hand. Joe is honest, sincere, and trustworthy. If you want a realtor who goes way beyond his job description, Joe Millslagle is your man."
        ),
    ),
    _review(
        id="buyer-charlotte",
        kind="review",
        name="Buyer",
        role="Buyer",
        location="Charlotte County, FL",
        date="February 2023",
        text="Joe is one of the best Realtor\u2019s we\u2019ve ever worked with in purchasing a home. Joe went more then the extra mile in our 2 year search for a new home. Especially this year, when we finally sold our home in NJ and HAD to find a home. From Virtual tours, virtual walk throughs, helping us find local services - he did it all! I would definitely recommend Joe for all your Real Estate needs!",
    ),
    _review(
        id="buyer-venice",
        kind="review",
        name="Buyer",
        role="Buyer",
        location="Venice, FL",
        date="February 2023",
        text="We search for quite a while to find the one...we had many criteria and it took very long to find anything that checked each box. Joe was resourceful and knowledgeable in his search and was able to fill all our needs. I would wholeheartedly recommend Joe as your realtor.",
    ),
    _review(
        id="seller-north-port-2023-02",
        kind="review",
        name="Seller",
        role="Seller",
        location="North Port, FL",
        date="February 2023",
        text="Joe was absolutely amazing!  He was always available to answer any questions that we had, and allow us to bounce ideas off of him!  His knowledge of real estate is unparalleled, and I would definitely use The Millslagle Team again to sell a house.  If you\u2019re looking for an honest and professional realtor, this is your guy!  Thanks, Joe, for all of your help!  You were AWESOME!",
    ),
    _review(
        id="seller-sarasota",
        kind="review",
        name="Seller",
        role="Seller",
        location="Sarasota, FL",
        date="February 2023",
        text="Joe and his team went above and beyond to help us sell our house. There was no guesswork as all steps were laid out without any questions. They were super helpful when it came to the small questions as well as the big ones. Highly recommended!",
    ),
    _review(
        id="mark-baker",
        kind="review",
        name="Mark Baker",
        role="Seller",
        location="Palmetto, FL",
        date="April 2022",
        text="I had a great experience working with Joe Millslagle!!  He was very professional and transparent. Always went above and beyond.  Honest and truly caring individual. He was available at all times. As a realtor, he watched the progression of the contract and he brought it to closing without any issues. I will be working with him again in the future. Two thumbs up!! Thanks Joe",
    ),
    _review(
        id="dana-perry",
        kind="review",
        name="Dana & Perry",
        role="Buyer",
        location="Port Charlotte, FL",
        date="May 2019",
        text=(
            "We started with Joe late last year when he reached out to us while we were on line looking at winter properties. We came down in early January for a week and looked at properties everyday with Joe, He got a profile of what we liked and were looking for. Upon returning he would send us daily up dates and if we saw something we thought had potential, he would would go out and take a look at it for us. As of May 1st we our happy owners of our new winter property in Port Charlotte.\n\n"
            "Joe did a fantastic job and would highly recommend him. He went the extra mile for us and stayed with us until we found what we wanted.\n\n"
            "Great Job!"
        ),
    ),
    _review(
        id="jordan-wong",
        kind="review",
        name="Jordan Wong",
        role="Buyer",
        location="North Port, FL",
        date="April 2019",
        text="As a first time home buyer, I wasn't really sure on how to go forward with anything. I knew Joe was known as a very reliable and established realtor; I've only heard good things. I reached out to him and he got me exactly what I wanted and was extremely well versed. The communication was top notch. If I happened to text him at 11pm, he'd have a reply for me on the spot. I highly recommend Joe!",
    ),
    _review(
        id="superscaff",
        kind="review",
        name="superscaff",
        role="Buyer",
        location="Sarasota, FL",
        date="April 2019",
        text="Joe was great throughout the whole process, without his input it would not have happened .\n\nmany thanks Joe",
    ),
    _review(
        id="joe-niz",
        kind="recommendation",
        name="Joe Niz",
        date="April 2022",
        sort="2022-04-07T17:03:26",
        text="Let me just start by saying Joe Millslagle is one of the best realtors in southwest Florida!!! Great with communication and has tons of knowledge to offer super thankful for him helping me sell a home and other investment opportunities he has lead me too!!",
    ),
    _review(
        id="angel-torres",
        kind="recommendation",
        name="Angel Torres",
        date="April 2022",
        sort="2022-04-06T14:01:31",
        text="Joe and his team member Maggie were the best thing that has happened in my experience buying my first home. Not many know much about VA loans. They researched and answered every single question I had till the very last moment. An absolute dream team.",
    ),
    _review(
        id="jeff-ducy",
        kind="recommendation",
        name="Jeff ducy",
        date="April 2022",
        sort="2022-04-06T14:01:36",
        text=(
            "Joe was instrumental in finding and purchasing a property in Rotonda West. We were out of state buyers, and when we flew in Joe had a list of properties to show us.\n\n"
            "Joe had a great attitude and was excellent to work with.\n\n"
            "Go with Joe and let him make it a great day in Realestate for you!!"
        ),
    ),
    _review(
        id="wendy-quinn",
        kind="recommendation",
        name="Wendy Quinn",
        date="September 2020",
        sort="2020-09-05T03:36:20",
        text=(
            "Joe & his team went above & beyond for myself & my family, I was in the process of moving from SD to Florida & couldn\u2019t make it down to see the house so he did all tours w/ me , he also went to our new home after purchase & turned off the gas as requested by FPL, also he knew when we would arrive so came back again & turned on our air conditioning for us .. he litterly talked to everyone that I needed him to in order to make the purchase of this house happen .. Joe & his team are beyond incredible!!\n\n"
            "I will always sell or buy w/ this team!!\n\n"
            "I thank you Joe & Laura ... your Amazing & we feel blessed to have been able to deal with you!! Seriously Thank you!!\n\n"
            "Wendy Quinn & family!!"
        ),
    ),
    _review(
        id="rachel-martinez",
        kind="recommendation",
        name="Rachel Martinez",
        date="July 2020",
        sort="2020-07-22T12:34:09",
        text="Joe made my home buying experience a breeze. Always available with answers and requests, easy going, easy to work with and super knowledgeable!! Thank you Joe!!",
    ),
    _review(
        id="michael-collier",
        kind="recommendation",
        name="Michael Collier",
        date="March 2019",
        sort="2019-03-30T15:35:56",
        text=(
            "Joe was brilliant in the purchase of my house,I can honestly say without him it wouldn\u2019t have happened.\n\n"
            "Great guy ,who couldn\u2019t do enough for me ."
        ),
    ),
    # Facebook recommendations Joe approved for this site. Other Facebook
    # recommendations name different agents, or have no recommendation text,
    # and are not published here.
    _review(
        id="fb-amy-keller",
        kind="facebook",
        name="Amy Keller",
        display="Amy Keller",
        date="July 22, 2022",
        sort="2022-07-22",
        text="Joe and Laura were so easy to work with, extremely professional, and were with us start to finish! 5 Stars all the way! Would highly recommend as we can't thank them enough.",
    ),
    _review(
        id="fb-megan-morabito",
        kind="facebook",
        name="Megan Morabito",
        display="Megan Morabito",
        date="May 6, 2022",
        sort="2022-05-06",
        text="I wish I could give 50 stars, 5 is not nearly enough!! Laura and Joe are so helpful, supportive, kind and thorough. As first time home buyers, this process was so smooth and we are so unbelievably grateful for this experience!",
    ),
    _review(
        id="fb-clayton-desantis",
        kind="facebook",
        name="Clayton DeSantis",
        display="Clayton DeSantis",
        date="March 22, 2019",
        sort="2019-03-22",
        text="Answers call quickly, diligent in his search for a home for you. Very helpful with finance questions!",
    ),
    _review(
        id="fb-jordan-wong",
        kind="facebook",
        name="Jordan Wong",
        display="Jordan Wong",
        date="March 21, 2019",
        sort="2019-03-21",
        text="I was a first time home buyer and Joe made everything very simple. Nothing was unclear and he was always there to answer questions and help out no matter what time in the day. I've heard multiple stories about the home buying process being very stressful- I had none of that with Joe's help and guidance. I highly recommend that everyone who needs assistance in buying/selling real estate to reach out to Joe!",
    ),
]


def review_card(item: dict) -> str:
    paras = "".join(f"<p>{esc(p)}</p>" for p in item["paragraphs"])
    if item["kind"] == "review":
        lead = '<p class="stars" aria-label="5 of 5 stars"><span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span></p>'
        source = f'<a href="{REALTOR_PROFILE}">Realtor.com</a>'
    elif item["kind"] == "facebook":
        lead = '<p class="tag">Facebook recommendation</p>'
        source = "Facebook recommendation"
    else:
        lead = '<p class="tag">Recommendation</p>'
        source = f'<a href="{REALTOR_PROFILE}">Realtor.com</a>'
    meta_bits = []
    role = item.get("role")
    if role and role.lower() != item["display"].lower():
        meta_bits.append(esc(role))
    if item.get("location"):
        meta_bits.append(esc(item["location"]))
    meta_bits.append(esc(item["date"]))
    meta = " &middot; ".join(meta_bits)
    return (
        '<article class="review-card">'
        f"{lead}<blockquote>{paras}</blockquote>"
        f'<p class="review-by">{esc(item["display"])}</p>'
        f'<p class="review-meta">{meta} &middot; {source}</p>'
        "</article>\n"
    )


def home_reviews_section() -> str:
    by_id = {item["id"]: item for item in REVIEWS}
    cards = "".join(review_card(by_id[i]) for i in FEATURED)
    return f"""<section id="reviews" class="sand">
<div class="wrap">
<div class="rv"><span class="rule"></span>
<p class="reviews-kicker">{REVIEW_HEADLINE}</p>
<h2>What clients say</h2>
</div>
<div class="rv">
{cards}<p class="reviews-more"><a class="lk-inline" href="/reviews/">Read the reviews and Facebook recommendations</a></p>
</div>
</div>
</section>
"""


def reviews_page() -> None:
    reviews = [item for item in REVIEWS if item["kind"] == "review"]
    recs = sorted(
        (item for item in REVIEWS if item["kind"] == "recommendation"),
        key=lambda item: item["sort"],
        reverse=True,
    )
    facebook = sorted(
        (item for item in REVIEWS if item["kind"] == "facebook"),
        key=lambda item: item["sort"],
        reverse=True,
    )
    html = (
        head(
            REVIEW_HEADLINE,
            REVIEW_DESCRIPTION,
            f"{SITE}/reviews/",
        )
        + "<body>\n"
        + nav("reviews")
        + f"""<main id="main">
<div class="page-hero"><div class="wrap">
<p class="crumb"><a href="/">Home</a> / Reviews</p>
<p class="eyebrow">Client reviews</p>
<h1>{REVIEW_HEADLINE}</h1>
<p class="lede">Realtor.com star reviews are listed first. Realtor.com recommendations are listed there without a score. Facebook recommendations follow, also without a score.</p>
</div></div>
<section class="light"><div class="wrap">
<div class="review-group">
<h2>Reviews</h2>
{"".join(review_card(item) for item in reviews)}</div>
<div class="review-group">
<h2>Recommendations</h2>
<p class="review-note">Realtor.com lists these separately from the star reviews. No star rating is shown for them.</p>
{"".join(review_card(item) for item in recs)}</div>
<div class="review-group">
<h2>Facebook recommendations</h2>
<p class="review-note">These recommendations are from Facebook. No star rating is shown for them.</p>
{"".join(review_card(item) for item in facebook)}</div>
</div></section>
{cta()}
</main>
"""
        + footer()
        + "</body>\n</html>\n"
    )
    write(ROOT / "reviews" / "index.html", html)


def link_reviews_nav() -> None:
    for path in ROOT.rglob("*.html"):
        text = path.read_text(encoding="utf-8")
        if 'href="/reviews/">Reviews</a>' in text:
            continue
        updated = text.replace(
            '<a href="/blog/" aria-current="page">Blog</a><a href="/#contact">',
            '<a href="/blog/" aria-current="page">Blog</a><a href="/reviews/">Reviews</a><a href="/#contact">',
        )
        updated = updated.replace(
            '<a href="/blog/">Blog</a><a href="/#contact">',
            '<a href="/blog/">Blog</a><a href="/reviews/">Reviews</a><a href="/#contact">',
        )
        updated = updated.replace(
            '<a href="/blog/">Blog</a><a href="#contact">',
            '<a href="/blog/">Blog</a><a href="/reviews/">Reviews</a><a href="#contact">',
        )
        updated = updated.replace(
            '<a href="/blog/">Blog</a><a href="https://keoweewaterfronthomes.com/">',
            '<a href="/blog/">Blog</a><a href="/reviews/">Reviews</a><a href="https://keoweewaterfronthomes.com/">',
        )
        if 'href="/reviews/">Reviews</a>' not in updated:
            raise SystemExit(f"Could not add the Reviews link in {path}")
        path.write_text(updated, encoding="utf-8")
        print("linked", path.relative_to(ROOT))


def ensure_reviews_sitemap() -> None:
    path = ROOT / "sitemap.xml"
    text = path.read_text(encoding="utf-8")
    if "https://joemillslagle.com/reviews/" in text:
        return
    entry = (
        "  <url>\n"
        "    <loc>https://joemillslagle.com/reviews/</loc>\n"
        "    <lastmod>2026-12-02</lastmod>\n"
        "  </url>\n"
    )
    if "</urlset>" not in text:
        raise SystemExit("sitemap.xml has no urlset")
    path.write_text(text.replace("</urlset>", entry + "</urlset>"), encoding="utf-8")
    print("updated sitemap.xml")


def apply_client_reviews() -> None:
    reviews_page()
    patch_home()
    link_reviews_nav()
    ensure_reviews_sitemap()


def favicons() -> None:
    from PIL import Image, ImageDraw, ImageFont

    navy = (11, 16, 26, 255)
    gold = (194, 161, 95, 255)

    svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="6" fill="#0b101a"/>
  <text x="32" y="44" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="28" font-weight="600" fill="#c2a15f" letter-spacing="1">JM</text>
</svg>
"""
    (ROOT / "favicon.svg").write_text(svg, encoding="utf-8")

    def monogram(size: int) -> Image.Image:
        img = Image.new("RGBA", (size, size), navy)
        draw = ImageDraw.Draw(img)
        # try Cormorant, then a serif
        font = None
        for path, frac in [
            ("/usr/share/fonts/truetype/sand-box/google/Cormorant Garamond/CormorantGaramond-VariableFont_wght.ttf", 0.46),
            ("/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf", 0.42),
        ]:
            if Path(path).exists():
                font = ImageFont.truetype(path, int(size * frac))
                break
        if font is None:
            font = ImageFont.load_default()
        text = "JM"
        bbox = draw.textbbox((0, 0), text, font=font)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        x = (size - tw) / 2 - bbox[0]
        y = (size - th) / 2 - bbox[1] - size * 0.03
        draw.text((x, y), text, font=font, fill=gold)
        return img

    apple = monogram(180)
    apple.convert("RGB").save(ROOT / "apple-touch-icon.png", "PNG")
    ico_imgs = [monogram(s).convert("RGBA") for s in (16, 32, 48)]
    ico_imgs[0].save(
        ROOT / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
        append_images=ico_imgs[1:],
    )
    print("wrote favicon.svg, favicon.ico, apple-touch-icon.png")


def add_inline_link_style() -> None:
    css = ROOT / "css" / "site.css"
    t = css.read_text(encoding="utf-8")
    if ".lk-inline" not in t:
        css.write_text(
            t
            + "\n.lk-inline{font-size:14px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;color:var(--ink);border-bottom:1px solid var(--gold);padding-bottom:3px}\n",
            encoding="utf-8",
        )


def main() -> None:
    add_inline_link_style()
    favicons()
    patch_home()
    area_index()
    area_pages()
    leasebacks_page()
    blog_pages()
    reviews_page()
    robots_and_sitemap()
    sources_file()
    print("done")


if __name__ == "__main__":
    main()
