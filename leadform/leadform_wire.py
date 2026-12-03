#!/usr/bin/env python3
"""Adds the joemillslagle.com lead captures to the generated site. Idempotent. Run from the repo root
AFTER build_pages.py (build_pages.py regenerates the pages and would drop these edits):

    python3 leadform/leadform_wire.py          (run from the repo root; or pass the repo root as an argument)

Adds: /whats-my-sarasota-home-worth/ (home-value comp report request), a relay-posting new-listing and
off-market alert form on the key pages, nav/footer/homepage links, css/leadform.css, js/jm-leadform.js,
a sitemap entry. The relay is https://joemillslagle-leads.netlify.app/.netlify/functions/lead
"""
import re
from pathlib import Path

import sys
ROOT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path.cwd()
HERE = Path(__file__).resolve().parent
SITE = "https://joemillslagle.com"
ENDPOINT = "https://joemillslagle-leads.netlify.app/.netlify/functions/lead"
VAL_PATH = "/whats-my-sarasota-home-worth/"
TODAY = "2026-12-03"
BRAND = "Joseph Millslagle LLC, Broker Associate, Real Broker LLC"
LIC = "BK3403228"
PHONE = "(941) 815-3461"

AREAS = ["Sarasota", "Siesta Key", "Longboat Key", "Lakewood Ranch", "Lido Key and St. Armands", "Bird Key",
         "South Tampa and Davis Islands", "Snell Isle", "Not sure yet", "Builder leaseback"]
BUDGETS = ["$1M to $2M", "$2M to $5M", "$5M and up", "Not sure yet"]
BUY_TIMELINES = ["As soon as possible", "1 to 3 months", "3 to 6 months", "6 to 12 months", "Just looking"]
SELL_TIMELINES = ["As soon as possible", "1 to 3 months", "3 to 6 months", "6 to 12 months", "Just curious"]


def opts(values, selected="", blank=""):
    out = [f'<option value="">{blank}</option>'] if blank else []
    for v in values:
        sel = " selected" if v == selected else ""
        out.append(f'<option value="{v}"{sel}>{v}</option>')
    return "".join(out)


CONSENT_LISTINGS = (f"I agree that {BRAND} (FL Lic. {LIC}, {PHONE}), may contact me by text or email about $1M+ homes "
                    "at the phone or email I provide. Message and data rates may apply. Reply STOP to opt out of texts. "
                    "Consent is not a condition of buying or selling.")
CONSENT_VALUATION = (f"I agree that {BRAND} (FL Lic. {LIC}, {PHONE}), may contact me by text or email about my home-value "
                     "request and about $1M+ homes at the phone or email I provide. Message and data rates may apply. "
                     "Reply STOP to opt out of texts. Consent is not a condition of buying or selling.")


def alerts_hold(default_area=""):
    return f"""<div class="search-hold jm-hold" id="listings">
<h2>Don't hunt $1M+ homes. Let them find you.</h2>
<p class="jm-lede">Tell me where, how much and when. When a new listing or an off-market opportunity fits, I will text or email it to you. No newsletter filler. Or just call or text me at <span class="nb">{PHONE}</span>.</p>
<form class="soft-form lead-form jm-form" data-jm-form="listings" data-endpoint="{ENDPOINT}" action="#" method="post" novalidate>
<label for="jm-name">Your name <input type="text" id="jm-name" name="name" autocomplete="name" placeholder="First and last name" required></label>
<label for="jm-phone">Mobile phone <input type="tel" id="jm-phone" name="phone" autocomplete="tel" inputmode="tel" placeholder="(941) 555-0123"></label>
<label for="jm-email">Email <input type="email" id="jm-email" name="email" autocomplete="email" inputmode="email" placeholder="you@example.com"></label>
<p class="form-hint">Add a phone, an email, or both.</p>
<label for="jm-area">Where are you looking? <span class="jm-opt">(optional)</span> <select id="jm-area" name="area">{opts(AREAS, default_area, "Any area")}</select></label>
<label for="jm-budget">Budget <span class="jm-opt">(optional)</span> <select id="jm-budget" name="budget">{opts(BUDGETS, "", "Select a range")}</select></label>
<label for="jm-timeline">When do you want to buy? <select id="jm-timeline" name="timeline" required>{opts(BUY_TIMELINES, "", "Select a timeline")}</select></label>
<label for="jm-message">Anything else? <span class="jm-opt">(optional)</span> <textarea id="jm-message" name="message" placeholder="Waterfront, new construction, a view, a must-have."></textarea></label>
<div class="hp" aria-hidden="true"><label>Leave this empty <input type="text" name="company" tabindex="-1" autocomplete="off"></label></div>
<label class="check"><input type="checkbox" name="consent" required><span>{CONSENT_LISTINGS}</span></label>
<p class="form-status" role="status" aria-live="polite" hidden></p>
<div class="form-actions">
<button class="btn primary" type="submit">Send me matching homes</button>
<a class="btn ghost" href="tel:+19418153461">Or call Joe</a>
</div>
<p class="form-fallback" hidden>That did not go through. <a href="sms:+19418153461">Text Joe at {PHONE}</a> and I will send it right away.</p>
</form>
<p class="jm-next">Thinking of selling too? <a href="{VAL_PATH}">Get a personal comp report</a>.</p>
<p class="jm-cross">Selling instead? <a href="{VAL_PATH}">What is my home worth?</a></p>
<noscript><p>Text Joe at {PHONE} with your name, how to reach you, and the area you want. You can also call.</p></noscript>
</div>"""


def valuation_hold():
    return f"""<div class="search-hold jm-hold" id="report">
<h2>Request your comp report</h2>
<p class="jm-lede">Tell me the address and how to reach you. I will prepare the report and follow up by phone or email. Or just call or text me at <span class="nb">{PHONE}</span>.</p>
<form class="soft-form lead-form jm-form" data-jm-form="valuation" data-endpoint="{ENDPOINT}" action="#" method="post" novalidate>
<label for="jm-address">Property address <input type="text" id="jm-address" name="address" autocomplete="street-address" placeholder="Street, city and ZIP" required></label>
<label for="jm-vname">Your name <input type="text" id="jm-vname" name="name" autocomplete="name" placeholder="First and last name" required></label>
<label for="jm-vphone">Mobile phone <input type="tel" id="jm-vphone" name="phone" autocomplete="tel" inputmode="tel" placeholder="(941) 555-0123"></label>
<label for="jm-vemail">Email <input type="email" id="jm-vemail" name="email" autocomplete="email" inputmode="email" placeholder="you@example.com"></label>
<p class="form-hint">Add a phone, an email, or both.</p>
<label for="jm-vtimeline">When are you thinking of selling? <span class="jm-opt">(optional)</span> <select id="jm-vtimeline" name="timeline">{opts(SELL_TIMELINES, "", "Select a timeline")}</select></label>
<label for="jm-vmessage">Anything else I should know? <span class="jm-opt">(optional)</span> <textarea id="jm-vmessage" name="message" placeholder="Waterfront, a recent remodel, a dock, or your timing."></textarea></label>
<div class="hp" aria-hidden="true"><label>Leave this empty <input type="text" name="company" tabindex="-1" autocomplete="off"></label></div>
<label class="check"><input type="checkbox" name="consent" required><span>{CONSENT_VALUATION}</span></label>
<p class="form-status" role="status" aria-live="polite" hidden></p>
<div class="form-actions">
<button class="btn primary" type="submit">Request my report</button>
<a class="btn ghost" href="tel:+19418153461">Or call Joe</a>
</div>
<p class="form-fallback" hidden>That did not go through. <a href="sms:+19418153461">Text Joe at {PHONE}</a> with the address and I will take it from there.</p>
</form>
<p class="jm-next">Buying as well? <a href="/areas/#listings">Get new-listing and off-market alerts</a>.</p>
<p class="jm-cross">Buying instead? <a href="/areas/#listings">Get new-listing and off-market alerts</a>.</p>
<noscript><p>Text Joe at {PHONE} with the property address, your name and how to reach you. You can also call.</p></noscript>
</div>"""


HOME_BAND = f"""<section class="jm-sell" id="sell">
<div class="wrap">
<div class="frame-card">
<span class="rule"></span>
<h2>Selling at $1M+? Skip the algorithm.</h2>
<p>Get a personal comparable-sales report from me, built for your address. No instant automated number, no obligation to list.</p>
<div class="btns">
<a class="btn primary" href="{VAL_PATH}">What's my home worth?</a>
</div>
</div>
</div>
</section>
"""

VAL_ARTICLE = f"""<section class="light"><div class="article-body">
<div class="jm-answer"><span class="lab">The short answer</span>
<p>Send me the address. I will prepare a personal comparable-sales report for your home and walk you through it. There is no instant automated number on this page, and I will not make one up. No obligation to list.</p>
</div>
<h2>Why a formula misses at $1M+</h2>
<p>At this price, two homes on the same street can be worth very different amounts. A formula cannot see the water frontage, the dock, the view, the floor you are on, the finishes or what your association allows. It also cannot tell a true comparable from a lookalike. That is the work, and I do it myself.</p>
<h2>What goes into your report</h2>
<ul class="jm-val-list">
<li><strong>Comparable sales that actually compare.</strong> Closed sales of homes like yours nearby, not just the closest ones.</li>
<li><strong>The details that move luxury value.</strong> Water frontage and view, dock or slip rights, elevation and flood zone, and construction type.</li>
<li><strong>The building, for condominiums.</strong> Budget, reserves, insurance and special assessments. Buyers will ask for them, so I look at them first.</li>
<li><strong>Your competition.</strong> What is on the market and under contract near your price right now.</li>
<li><strong>A plan.</strong> Timing, pricing and preparation, talked through before you list, so there are no surprises.</li>
</ul>
<h2>Where I do this</h2>
<ul class="jm-areas">
<li><a href="/areas/sarasota/">Sarasota</a></li>
<li><a href="/areas/siesta-key/">Siesta Key</a></li>
<li><a href="/areas/longboat-key/">Longboat Key</a></li>
<li><a href="/areas/lakewood-ranch/">Lakewood Ranch</a></li>
<li><a href="/areas/lido-st-armands/">Lido Key and St. Armands</a></li>
<li><a href="/areas/bird-key/">Bird Key</a></li>
<li><a href="/areas/south-tampa-davis-islands/">South Tampa and Davis Islands</a></li>
<li><a href="/areas/snell-isle/">Snell Isle</a></li>
</ul>
<p>Longboat Key sits in both Sarasota and Manatee counties, and Lakewood Ranch spans both. I check which side your address is on, because it matters for taxes, schools and closing details.</p>
<h2>What happens next</h2>
<ol class="steps">
<li><strong>You send the address.</strong> The form below takes a minute.</li>
<li><strong>I do the homework.</strong> I review the comparable sales and what is specific to your property.</li>
<li><strong>You get the report.</strong> I send it in writing and walk you through it by phone or video.</li>
</ol>
<p>If it makes sense to list, we talk timing, pricing and preparation. If it does not, you have lost nothing.</p>
<p class="jm-fine">A comparable-sales report is my professional opinion of market value. It is not an appraisal. If you need an appraisal for a lender, an estate or a legal matter, you need a licensed appraiser.</p>
<p class="id">{BRAND} &middot; FL Lic. {LIC} &middot; {PHONE}</p>
</div></section>
<section class="dark"><div class="wrap">
{valuation_hold()}
</div></section>
"""


def read(p):
    return (ROOT / p).read_text(encoding="utf-8")


def write(p, t):
    path = ROOT / p
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(t, encoding="utf-8")


def pages():
    return sorted(p.relative_to(ROOT).as_posix() for p in ROOT.rglob("index.html") if ".git" not in p.parts)


def add_nav_footer_links(t, cur=False):
    if ">Home value</a>" in t:
        return t
    pat = re.compile(r'(<a href="[^"]*#contact"[^>]*>Contact</a>)')
    link = f'<a href="{VAL_PATH}">Home value</a>'
    n = 0
    def sub(m):
        nonlocal n
        n += 1
        return link + m.group(1)
    return pat.sub(sub, t)


def link_assets(t):
    if "/css/leadform.css" not in t:
        t = t.replace('<link rel="stylesheet" href="/css/site.css">', '<link rel="stylesheet" href="/css/site.css">\n<link rel="stylesheet" href="/css/leadform.css">', 1)
    if "/js/jm-leadform.js" not in t:
        t = t.replace('<script src="/js/listings-form.js" defer></script>', '<script src="/js/listings-form.js" defer></script>\n<script src="/js/jm-leadform.js" defer></script>', 1)
    return t


SOFT = re.compile(r'<div class="search-hold" id="listings">.*?</noscript>\n</div>', re.S)


def patch_page(rel):
    t = read(rel)
    if "data-jm-form" in t or rel == VAL_PATH.strip("/") + "/index.html":
        return None
    kind = None
    if "data-lead-form" in t:  # leasebacks: keeps its own leaseback form
        t2 = add_nav_footer_links(t)
        write(rel, t2) if t2 != t else None
        return "nav-only"
    m = SOFT.search(t)
    if m:
        sel = re.search(r'<option value="([^"]*)" selected>', m.group(0))
        area = sel.group(1) if sel else ""
        t = t[:m.start()] + alerts_hold(area) + t[m.end():]
        kind = "replaced SMS form"
    else:
        marker = '<section id="contact" class="cta">'
        if marker not in t:
            return "skipped (no contact CTA)"
        area = "Builder leaseback" if "leaseback" in rel else ""
        block = f'<section class="dark"><div class="wrap">\n{alerts_hold(area)}\n</div></section>\n'
        t = t.replace(marker, block + marker, 1)
        kind = "added form"
        if rel == "index.html":
            band_marker = '<section id="faq"'
            assert band_marker in t
            t = t.replace(band_marker, HOME_BAND + band_marker, 1)
            kind += " + sell band"
    t = link_assets(add_nav_footer_links(t))
    write(rel, t)
    return kind


def build_valuation():
    src = read("areas/sarasota/index.html")
    head = src[:src.index('<main id="main">')]
    tail = src[src.index("</main>"):]
    title = "What's My Sarasota Home Worth? A Personal $1M+ Comp Report"
    desc = (f"{BRAND}. Request a personal comparable-sales report for your Sarasota or Manatee County home from Joe Millslagle. "
            f"No instant automated estimate. Call or text Joe at {PHONE}. FL Lic. {LIC}.")
    url = SITE + VAL_PATH
    esc = lambda s: s.replace("&", "&amp;").replace('"', "&quot;")
    head = re.sub(r"<title>.*?</title>", f"<title>{esc(title)} | {BRAND}</title>", head, count=1, flags=re.S)
    head = re.sub(r'<meta name="description" content=".*?">', f'<meta name="description" content="{esc(desc)}">', head, count=1)
    head = re.sub(r'<link rel="canonical" href=".*?">', f'<link rel="canonical" href="{url}">', head, count=1)
    head = re.sub(r'<meta property="og:title" content=".*?">', f'<meta property="og:title" content="{esc(title)}">', head, count=1)
    head = re.sub(r'<meta property="og:description" content=".*?">', f'<meta property="og:description" content="{esc(desc)}">', head, count=1)
    head = re.sub(r'<meta property="og:url" content=".*?">', f'<meta property="og:url" content="{url}">', head, count=1)
    # JSON-LD
    ld = f"""<script type="application/ld+json">
{{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "{esc(title)}",
  "description": "{esc(desc)}",
  "url": "{url}",
  "isPartOf": {{"@type": "WebSite", "url": "{SITE}/", "name": "Joe Millslagle"}},
  "author": {{
    "@type": "RealEstateAgent",
    "name": "Joseph Millslagle LLC",
    "telephone": "+19418153461",
    "identifier": "{LIC}",
    "parentOrganization": {{"@type": "Organization", "name": "Real Broker LLC"}}
  }}
}}
</script>
"""
    head = re.sub(r'<script type="application/ld\+json">.*?</script>\n', ld, head, count=1, flags=re.S)
    head = head.replace(' aria-current="page"', "")
    head = head.replace(f'<a href="{VAL_PATH}">Home value</a>', f'<a href="{VAL_PATH}" aria-current="page">Home value</a>')
    if ">Home value</a>" not in head:
        head = add_nav_footer_links(head)
        head = head.replace(f'<a href="{VAL_PATH}">Home value</a>', f'<a href="{VAL_PATH}" aria-current="page">Home value</a>')
    tail = add_nav_footer_links(tail)
    hero = f"""<main id="main">
<div class="page-hero"><div class="wrap">
<p class="crumb"><a href="/">Home</a> / Home value</p>
<p class="eyebrow">A personal report, not an instant estimate</p>
<h1>What's my Sarasota home worth?</h1>
<p class="lede">Not an instant online guess. A comparable-sales report built by me, for your address, and walked through with you. Made for $1M+ sellers in Sarasota and Manatee.</p>
</div></div>
"""
    cta = re.search(r'<section id="contact" class="cta">.*?</section>\n', src, re.S).group(0)
    html = link_assets(head + hero + VAL_ARTICLE + cta + "\n" + tail)
    write(VAL_PATH.strip("/") + "/index.html", html)


def patch_sitemap():
    t = read("sitemap.xml")
    if VAL_PATH in t:
        return
    entry = f"  <url>\n    <loc>{SITE}{VAL_PATH}</loc>\n    <lastmod>{TODAY}</lastmod>\n  </url>\n"
    write("sitemap.xml", t.replace("</urlset>", entry + "</urlset>"))


def patch_sources():
    t = read("sources.md")
    if "Home value page" in t:
        return
    t += f"""
## Home value page and listing alerts (added {TODAY})
- Home value page (/whats-my-sarasota-home-worth/) contains no market statistics, prices or timelines. Its factual statements come from pages already on this site: condominium budget, reserve study, insurance and special-assessment review, dock or slip rules, flood zone, elevation and construction type (area pages); Longboat Key in Sarasota and Manatee counties and Lakewood Ranch spanning both counties (area pages and Longboat Key source); "timing, pricing and preparation" (homepage).
- The page states that a comparable-sales report is an opinion of value and not an appraisal.
- Forms post to the joemillslagle-leads relay (Follow Up Boss). Tags: Home valuation, Listing alerts, joemillslagle.com. Existing leaseback form is unchanged.
"""
    write("sources.md", t)


def main():
    (ROOT / "css").mkdir(exist_ok=True)
    (ROOT / "js").mkdir(exist_ok=True)
    (ROOT / "css/leadform.css").write_text((HERE / "leadform.css").read_text())
    (ROOT / "js/jm-leadform.js").write_text((HERE / "jm-leadform.js").read_text())
    build_valuation()
    for rel in pages():
        r = patch_page(rel)
        if r:
            print(f"{rel}: {r}")
    patch_sitemap()
    patch_sources()


if __name__ == "__main__":
    main()
