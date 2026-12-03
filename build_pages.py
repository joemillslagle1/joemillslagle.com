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
        + item("/leasebacks/", "Leasebacks", "leasebacks")
        + item("/blog/", "Blog", "blog")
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
<p class="foot-nav"><a href="/areas/">Areas</a><a href="/leasebacks/">Leasebacks</a><a href="/blog/">Blog</a><a href="https://keoweewaterfronthomes.com/">Lake Keowee, SC homes</a><a href="/#contact">Contact</a></p>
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
<nav aria-label="Primary"><a href="/areas/">Areas</a><a href="/leasebacks/">Leasebacks</a><a href="/blog/">Blog</a><a href="#contact">Contact</a></nav>
</details>
<nav class="nav-links" aria-label="Primary"><a href="/areas/">Areas</a><a href="/leasebacks/">Leasebacks</a><a href="/blog/">Blog</a><a href="#contact">Contact</a></nav>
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
            f'<a class="area-card" href="/areas/{a["slug"]}/"><span class="loc">{esc(a["loc"])}</span>'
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
            '<span class="rule"></span>\n<p class="foot-nav"><a href="/areas/">Areas</a><a href="/leasebacks/">Leasebacks</a><a href="/blog/">Blog</a><a href="https://keoweewaterfronthomes.com/">Lake Keowee, SC homes</a><a href="#contact">Contact</a></p>\n<p><strong>Joseph Millslagle LLC, Broker Associate, Real Broker LLC</strong>',
        )
    if "listings-form.js" not in t:
        t = t.replace("</body>", '<script src="/js/listings-form.js" defer></script>\n</body>')
    p.write_text(t, encoding="utf-8")
    print("patched home index.html", p.stat().st_size)


def area_index() -> None:
    cards = []
    for a in AREAS:
        cards.append(
            f'<a class="area-card" href="/areas/{a["slug"]}/"><span class="loc">{esc(a["loc"])}</span>'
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
            f'<a class="area-card" href="/areas/{b["slug"]}/"><span class="loc">{esc(b["loc"])}</span>'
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
<section class="light"><div class="article-body">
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
    robots_and_sitemap()
    sources_file()
    print("done")


if __name__ == "__main__":
    main()
