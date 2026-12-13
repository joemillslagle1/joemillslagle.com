/* IDX link map for joemillslagle.com.
   Every listing / home-search link on the site carries data-idx-key="<section>".

   sections : the ONE swap point. Each section points to the /search/ placeholder until Joe's MLS IDX feed is live.
              TO GO LIVE: replace "/search/" for a section with that section's IDX saved-search URL.
              A section left as "/search/" keeps showing the placeholder page.
   params   : section -> query string (for example "area=casey-key"). Used only while a section still points at the placeholder, so
              the link becomes /search/?area=casey-key today and carries the section. Once a section has a vendor URL, params are ignored for it.
              Parameter names come from the Research bot draft (js/idx-pending-map.json) and must be confirmed with the IDX vendor.
   pages    : page path -> {key, kind} for every area, golf and builder/community page, so a listing grid can mount on each page without
              editing the HTML. kind is area, golf, community or builder.
   grid     : OFF by default (enabled:false), so nothing changes on any page. To drop in a live listing grid when the IDX goes live:
              set grid.enabled=true and define grid.mount = function (el, ctx) { ... } using the vendor snippet. idx-links.js then inserts an empty
              <div class="idx-grid" data-idx-key="..."> after the first element matching grid.after on every path listed in pages, and calls mount(el, ctx)
              with ctx = {key, kind, url, params}. Pages not in `pages` never get a grid.

   DRAFT parameterized URLs for ALL sections (NOT LIVE, NOT LOADED) are saved in /js/idx-pending-map.json.
   Key families: golf-<club> (per club), wellen-park-<neighborhood>, area-<area>, <community slug>, <builder slug>. */
window.JM_IDX = {
  "placeholder": "/search/",
  "sections": {
    "acreage": "/search/",
    "all": "/search/",
    "aqua-bradenton": "/search/",
    "arbour-lake-preserve-sarasota": "/search/",
    "area-anna-maria-island": "/search/",
    "area-bird-key": "/search/",
    "area-casey-key": "/search/",
    "area-country-club-east-lakewood-ranch": "/search/",
    "area-englewood": "/search/",
    "area-lakewood-ranch": "/search/",
    "area-lido-st-armands": "/search/",
    "area-longboat-key": "/search/",
    "area-palmer-ranch": "/search/",
    "area-parrish": "/search/",
    "area-sapphire-shores-mainland-bayfront": "/search/",
    "area-sarasota": "/search/",
    "area-sarasota-manatee": "/search/",
    "area-siesta-key": "/search/",
    "area-skye-ranch": "/search/",
    "area-snell-isle": "/search/",
    "area-south-tampa-davis-islands": "/search/",
    "area-the-lake-club-lakewood-ranch": "/search/",
    "area-wellen-park": "/search/",
    "area-west-of-the-trail": "/search/",
    "artisan-at-watercolor-place-bradenton": "/search/",
    "ashton-woods-parrish": "/search/",
    "beachfront": "/search/",
    "bella-lago-parrish": "/search/",
    "braden-pointe-bradenton": "/search/",
    "broadleaf-parrish": "/search/",
    "bungalow-walk-at-waterside-lakewood-ranch": "/search/",
    "canoe-creek-parrish": "/search/",
    "cassata-lakes-venice": "/search/",
    "cassia-at-skye-ranch-sarasota": "/search/",
    "coddington-bradenton": "/search/",
    "creeks-edge-at-twin-rivers-parrish": "/search/",
    "creekside-at-rutland-ranch-parrish": "/search/",
    "crescent-creek-at-north-river-ranch-parrish": "/search/",
    "cresswind-lakewood-ranch": "/search/",
    "crosswind-ranch-parrish": "/search/",
    "david-weekley-homes-sarasota-lakewood-ranch": "/search/",
    "deer-park-parrish": "/search/",
    "del-webb-catalina-lakewood-ranch": "/search/",
    "del-webb-sunchase-parrish": "/search/",
    "dr-horton-sarasota-lakewood-ranch": "/search/",
    "dream-finders-homes-lakewood-ranch": "/search/",
    "eastlyn-bradenton": "/search/",
    "emerald-landing-at-waterside-lakewood-ranch": "/search/",
    "encore-at-rye-ranch-parrish": "/search/",
    "equestrian": "/search/",
    "esplanade-at-azario-lakewood-ranch": "/search/",
    "esplanade-at-cammaray-lakewood-ranch": "/search/",
    "esplanade-at-skye-ranch-sarasota": "/search/",
    "evercreek-at-lakewood-ranch": "/search/",
    "explore-by-del-webb-north-river-ranch": "/search/",
    "firethorn-parrish": "/search/",
    "gated": "/search/",
    "gladstone-park-villas-sarasota": "/search/",
    "golf": "/search/",
    "golf-boca-royale": "/search/",
    "golf-calusa": "/search/",
    "golf-esplanade-lwr": "/search/",
    "golf-heritage-oaks": "/search/",
    "golf-lakewood-national": "/search/",
    "golf-lakewood-ranch-country-club": "/search/",
    "golf-laurel-oak": "/search/",
    "golf-longboat-key-club": "/search/",
    "golf-plantation": "/search/",
    "golf-ritz-carlton-members-club": "/search/",
    "golf-the-concession": "/search/",
    "golf-the-founders-club": "/search/",
    "golf-the-meadows": "/search/",
    "golf-the-oaks-club": "/search/",
    "golf-tpc-prestancia": "/search/",
    "golf-university-park": "/search/",
    "golf-venice-golf-country-club": "/search/",
    "golf-wellen-park-golf-country-club": "/search/",
    "gracewater-at-sarasota": "/search/",
    "grand-palm-venice": "/search/",
    "grand-park-sarasota": "/search/",
    "grandura-sarasota": "/search/",
    "hampton-lakes-sarasota": "/search/",
    "hawkstone-sarasota": "/search/",
    "hillwood-preserve-bradenton": "/search/",
    "homes-by-towne-sarasota-lakewood-ranch": "/search/",
    "homes-by-westbay-sarasota-manatee": "/search/",
    "inspiration-at-watercolor-place-bradenton": "/search/",
    "john-cannon-homes-sarasota-lakewood-ranch": "/search/",
    "kb-home-parrish": "/search/",
    "kingfisher-estates-at-waterside-lakewood-ranch": "/search/",
    "kolter-homes-cresswind-lakewood-ranch": "/search/",
    "lake-club-lakewood-ranch": "/search/",
    "lakeview-crossing-sarasota": "/search/",
    "lakewood-ranch": "/search/",
    "lakewood-ranch-55-plus": "/search/",
    "leasebacks": "/search/",
    "lee-wetherington-homes-sarasota-manatee": "/search/",
    "legacy-groves-nokomis": "/search/",
    "legacy-preserve-parrish": "/search/",
    "legends-bay-bradenton": "/search/",
    "legends-cove-bradenton": "/search/",
    "lennar-sarasota-lakewood-ranch": "/search/",
    "longleaf-at-grand-park-sarasota": "/search/",
    "longmeadow-at-north-river-ranch": "/search/",
    "luxury": "/search/",
    "mattamy-homes-parrish-bradenton": "/search/",
    "medallion-home-bradenton-parrish-sarasota": "/search/",
    "mi-homes-sarasota-manatee": "/search/",
    "monarch-acres-lakewood-ranch": "/search/",
    "monterey-at-lakewood-ranch": "/search/",
    "neal-communities-sarasota-lakewood-ranch": "/search/",
    "neal-signature-homes-lakewood-ranch-bradenton": "/search/",
    "new-construction": "/search/",
    "new-lakewood-ranch": "/search/",
    "new-sarasota-manatee": "/search/",
    "oakfield-lakes-parrish": "/search/",
    "oakfield-trails-parrish": "/search/",
    "oasis-at-longwood-run-sarasota": "/search/",
    "palm-grove-lakewood-ranch": "/search/",
    "perry-homes-sarasota-lakewood-ranch": "/search/",
    "prosperity-lakes-active-adult-parrish": "/search/",
    "prosperity-lakes-parrish": "/search/",
    "pulte-del-webb-divosta-sarasota-lakewood-ranch": "/search/",
    "reagan-landing-bradenton": "/search/",
    "reflection-villas-at-watercolor-place-bradenton": "/search/",
    "resort-style": "/search/",
    "river-preserve-estates-parrish": "/search/",
    "riversong-parrish": "/search/",
    "ryan-homes-bradenton-parrish": "/search/",
    "rye-crossing-parrish": "/search/",
    "rye-ranch-parrish": "/search/",
    "sageleaf-at-grand-park-sarasota": "/search/",
    "sam-rodgers-homes-sarasota": "/search/",
    "sanctuary-cove-parrish": "/search/",
    "sandpiper-pointe": "/search/",
    "seaflower-bradenton": "/search/",
    "seaire-parrish": "/search/",
    "shellstone-at-waterside-lakewood-ranch": "/search/",
    "simplydwell-homes-parrish-sarasota": "/search/",
    "soleta-golf-club-myakka-city": "/search/",
    "star-farms-at-lakewood-ranch": "/search/",
    "stillwater-at-lakewood-ranch": "/search/",
    "stock-luxury-homes-lakewood-ranch": "/search/",
    "stonebridge-iii-sarasota": "/search/",
    "talon-preserve-nokomis": "/search/",
    "taylor-morrison-sarasota-lakewood-ranch": "/search/",
    "the-forest-at-hi-hat-ranch-sarasota": "/search/",
    "the-gardens-at-bay-street-sarasota": "/search/",
    "the-islands-on-the-manatee-river-parrish": "/search/",
    "the-isles-at-lakewood-ranch": "/search/",
    "the-laurels-parrish": "/search/",
    "the-towns-at-firethorn-parrish": "/search/",
    "the-towns-at-skye-ranch-sarasota": "/search/",
    "the-towns-at-tiburon-nokomis": "/search/",
    "the-willows-parrish": "/search/",
    "tiburon-nokomis": "/search/",
    "tideline-bradenton": "/search/",
    "toll-brothers-sarasota-lakewood-ranch": "/search/",
    "vicenza-north-venice": "/search/",
    "vistera-of-venice": "/search/",
    "waterbury-park-lakewood-ranch": "/search/",
    "waterfront": "/search/",
    "wellen-park": "/search/",
    "wellen-park-ashcombe": "/search/",
    "wellen-park-boca-royale": "/search/",
    "wellen-park-brightmore": "/search/",
    "wellen-park-edgewater": "/search/",
    "wellen-park-esplanade": "/search/",
    "wellen-park-esplanade-condos": "/search/",
    "wellen-park-everly": "/search/",
    "wellen-park-golf-country-club": "/search/",
    "wellen-park-lakespur": "/search/",
    "wellen-park-madera": "/search/",
    "wellen-park-oakbend": "/search/",
    "wellen-park-palmera": "/search/",
    "wellen-park-sunstone": "/search/",
    "wellen-park-sunstone-lakeside": "/search/",
    "wellen-park-westlake": "/search/",
    "wild-blue-at-waterside-lakewood-ranch": "/search/",
    "wildleaf-at-north-river-ranch": "/search/",
    "william-ryan-homes-parrish": "/search/",
    "windward-lakewood-ranch": "/search/",
    "windwater-parrish": "/search/",
    "woodland-preserve-parrish": "/search/"
  },
  "params": {
    "aqua-bradenton": "community=aqua-bradenton",
    "arbour-lake-preserve-sarasota": "community=arbour-lake-preserve-sarasota",
    "area-anna-maria-island": "area=anna-maria-island",
    "area-bird-key": "area=bird-key",
    "area-casey-key": "area=casey-key",
    "area-country-club-east-lakewood-ranch": "area=country-club-east-lakewood-ranch",
    "area-englewood": "area=englewood",
    "area-lakewood-ranch": "area=lakewood-ranch",
    "area-lido-st-armands": "area=lido-st-armands",
    "area-longboat-key": "area=longboat-key",
    "area-palmer-ranch": "area=palmer-ranch",
    "area-parrish": "area=parrish",
    "area-sapphire-shores-mainland-bayfront": "area=sapphire-shores-mainland-bayfront",
    "area-sarasota": "area=sarasota",
    "area-sarasota-manatee": "area=sarasota-manatee",
    "area-siesta-key": "area=siesta-key",
    "area-skye-ranch": "area=skye-ranch",
    "area-snell-isle": "area=snell-isle",
    "area-south-tampa-davis-islands": "area=south-tampa-davis-islands",
    "area-the-lake-club-lakewood-ranch": "area=the-lake-club-lakewood-ranch",
    "area-wellen-park": "area=wellen-park",
    "area-west-of-the-trail": "area=west-of-the-trail",
    "artisan-at-watercolor-place-bradenton": "community=artisan-at-watercolor-place-bradenton",
    "ashton-woods-parrish": "new=1&builder=ashton-woods-parrish",
    "bella-lago-parrish": "community=bella-lago-parrish",
    "braden-pointe-bradenton": "community=braden-pointe-bradenton",
    "broadleaf-parrish": "community=broadleaf-parrish",
    "bungalow-walk-at-waterside-lakewood-ranch": "community=bungalow-walk-at-waterside-lakewood-ranch",
    "canoe-creek-parrish": "community=canoe-creek-parrish",
    "cassata-lakes-venice": "community=cassata-lakes-venice",
    "cassia-at-skye-ranch-sarasota": "community=cassia-at-skye-ranch-sarasota",
    "coddington-bradenton": "community=coddington-bradenton",
    "creeks-edge-at-twin-rivers-parrish": "community=creeks-edge-at-twin-rivers-parrish",
    "creekside-at-rutland-ranch-parrish": "community=creekside-at-rutland-ranch-parrish",
    "crescent-creek-at-north-river-ranch-parrish": "community=crescent-creek-at-north-river-ranch-parrish",
    "cresswind-lakewood-ranch": "community=cresswind-lakewood-ranch",
    "crosswind-ranch-parrish": "community=crosswind-ranch-parrish",
    "david-weekley-homes-sarasota-lakewood-ranch": "new=1&builder=david-weekley-homes-sarasota-lakewood-ranch",
    "deer-park-parrish": "community=deer-park-parrish",
    "del-webb-catalina-lakewood-ranch": "community=del-webb-catalina-lakewood-ranch",
    "del-webb-sunchase-parrish": "community=del-webb-sunchase-parrish",
    "dr-horton-sarasota-lakewood-ranch": "new=1&builder=dr-horton-sarasota-lakewood-ranch",
    "dream-finders-homes-lakewood-ranch": "new=1&builder=dream-finders-homes-lakewood-ranch",
    "eastlyn-bradenton": "community=eastlyn-bradenton",
    "emerald-landing-at-waterside-lakewood-ranch": "community=emerald-landing-at-waterside-lakewood-ranch",
    "encore-at-rye-ranch-parrish": "community=encore-at-rye-ranch-parrish",
    "esplanade-at-azario-lakewood-ranch": "community=esplanade-at-azario-lakewood-ranch",
    "esplanade-at-cammaray-lakewood-ranch": "community=esplanade-at-cammaray-lakewood-ranch",
    "esplanade-at-skye-ranch-sarasota": "community=esplanade-at-skye-ranch-sarasota",
    "evercreek-at-lakewood-ranch": "community=evercreek-at-lakewood-ranch",
    "explore-by-del-webb-north-river-ranch": "community=explore-by-del-webb-north-river-ranch",
    "firethorn-parrish": "community=firethorn-parrish",
    "gladstone-park-villas-sarasota": "community=gladstone-park-villas-sarasota",
    "golf": "section=golf",
    "golf-boca-royale": "section=golf&community=boca-royale",
    "golf-calusa": "section=golf&community=calusa",
    "golf-esplanade-lwr": "section=golf&community=esplanade-lwr",
    "golf-heritage-oaks": "section=golf&community=heritage-oaks",
    "golf-lakewood-national": "section=golf&community=lakewood-national",
    "golf-lakewood-ranch-country-club": "section=golf&community=lakewood-ranch-country-club",
    "golf-laurel-oak": "section=golf&community=laurel-oak",
    "golf-longboat-key-club": "section=golf&community=longboat-key-club",
    "golf-plantation": "section=golf&community=plantation",
    "golf-ritz-carlton-members-club": "section=golf&community=ritz-carlton-members-club",
    "golf-the-concession": "section=golf&community=the-concession",
    "golf-the-founders-club": "section=golf&community=the-founders-club",
    "golf-the-meadows": "section=golf&community=the-meadows",
    "golf-the-oaks-club": "section=golf&community=the-oaks-club",
    "golf-tpc-prestancia": "section=golf&community=tpc-prestancia",
    "golf-university-park": "section=golf&community=university-park",
    "golf-venice-golf-country-club": "section=golf&community=venice-golf-country-club",
    "golf-wellen-park-golf-country-club": "section=golf&community=wellen-park-golf-country-club",
    "gracewater-at-sarasota": "community=gracewater-at-sarasota",
    "grand-palm-venice": "community=grand-palm-venice",
    "grand-park-sarasota": "community=grand-park-sarasota",
    "grandura-sarasota": "community=grandura-sarasota",
    "hampton-lakes-sarasota": "community=hampton-lakes-sarasota",
    "hawkstone-sarasota": "community=hawkstone-sarasota",
    "hillwood-preserve-bradenton": "community=hillwood-preserve-bradenton",
    "homes-by-towne-sarasota-lakewood-ranch": "new=1&builder=homes-by-towne-sarasota-lakewood-ranch",
    "homes-by-westbay-sarasota-manatee": "new=1&builder=homes-by-westbay-sarasota-manatee",
    "inspiration-at-watercolor-place-bradenton": "community=inspiration-at-watercolor-place-bradenton",
    "john-cannon-homes-sarasota-lakewood-ranch": "new=1&builder=john-cannon-homes-sarasota-lakewood-ranch",
    "kb-home-parrish": "new=1&builder=kb-home-parrish",
    "kingfisher-estates-at-waterside-lakewood-ranch": "community=kingfisher-estates-at-waterside-lakewood-ranch",
    "kolter-homes-cresswind-lakewood-ranch": "new=1&builder=kolter-homes-cresswind-lakewood-ranch",
    "lake-club-lakewood-ranch": "community=lake-club-lakewood-ranch",
    "lakeview-crossing-sarasota": "community=lakeview-crossing-sarasota",
    "lakewood-ranch": "area=lakewood-ranch",
    "lakewood-ranch-55-plus": "area=lakewood-ranch&age_qualified=1",
    "lee-wetherington-homes-sarasota-manatee": "new=1&builder=lee-wetherington-homes-sarasota-manatee",
    "legacy-groves-nokomis": "community=legacy-groves-nokomis",
    "legacy-preserve-parrish": "community=legacy-preserve-parrish",
    "legends-bay-bradenton": "community=legends-bay-bradenton",
    "legends-cove-bradenton": "community=legends-cove-bradenton",
    "lennar-sarasota-lakewood-ranch": "new=1&builder=lennar-sarasota-lakewood-ranch",
    "longleaf-at-grand-park-sarasota": "community=longleaf-at-grand-park-sarasota",
    "longmeadow-at-north-river-ranch": "community=longmeadow-at-north-river-ranch",
    "mattamy-homes-parrish-bradenton": "new=1&builder=mattamy-homes-parrish-bradenton",
    "medallion-home-bradenton-parrish-sarasota": "new=1&builder=medallion-home-bradenton-parrish-sarasota",
    "mi-homes-sarasota-manatee": "new=1&builder=mi-homes-sarasota-manatee",
    "monarch-acres-lakewood-ranch": "community=monarch-acres-lakewood-ranch",
    "monterey-at-lakewood-ranch": "community=monterey-at-lakewood-ranch",
    "neal-communities-sarasota-lakewood-ranch": "new=1&builder=neal-communities-sarasota-lakewood-ranch",
    "neal-signature-homes-lakewood-ranch-bradenton": "new=1&builder=neal-signature-homes-lakewood-ranch-bradenton",
    "new-lakewood-ranch": "new=1&area=lakewood-ranch",
    "new-sarasota-manatee": "new=1&area=sarasota-manatee",
    "oakfield-lakes-parrish": "community=oakfield-lakes-parrish",
    "oakfield-trails-parrish": "community=oakfield-trails-parrish",
    "oasis-at-longwood-run-sarasota": "community=oasis-at-longwood-run-sarasota",
    "palm-grove-lakewood-ranch": "community=palm-grove-lakewood-ranch",
    "perry-homes-sarasota-lakewood-ranch": "new=1&builder=perry-homes-sarasota-lakewood-ranch",
    "prosperity-lakes-active-adult-parrish": "community=prosperity-lakes-active-adult-parrish",
    "prosperity-lakes-parrish": "community=prosperity-lakes-parrish",
    "pulte-del-webb-divosta-sarasota-lakewood-ranch": "new=1&builder=pulte-del-webb-divosta-sarasota-lakewood-ranch",
    "reagan-landing-bradenton": "community=reagan-landing-bradenton",
    "reflection-villas-at-watercolor-place-bradenton": "community=reflection-villas-at-watercolor-place-bradenton",
    "river-preserve-estates-parrish": "community=river-preserve-estates-parrish",
    "riversong-parrish": "community=riversong-parrish",
    "ryan-homes-bradenton-parrish": "new=1&builder=ryan-homes-bradenton-parrish",
    "rye-crossing-parrish": "community=rye-crossing-parrish",
    "rye-ranch-parrish": "community=rye-ranch-parrish",
    "sageleaf-at-grand-park-sarasota": "community=sageleaf-at-grand-park-sarasota",
    "sam-rodgers-homes-sarasota": "new=1&builder=sam-rodgers-homes-sarasota",
    "sanctuary-cove-parrish": "community=sanctuary-cove-parrish",
    "sandpiper-pointe": "community=sandpiper-pointe",
    "seaflower-bradenton": "community=seaflower-bradenton",
    "seaire-parrish": "community=seaire-parrish",
    "shellstone-at-waterside-lakewood-ranch": "community=shellstone-at-waterside-lakewood-ranch",
    "simplydwell-homes-parrish-sarasota": "new=1&builder=simplydwell-homes-parrish-sarasota",
    "soleta-golf-club-myakka-city": "community=soleta-golf-club-myakka-city",
    "star-farms-at-lakewood-ranch": "community=star-farms-at-lakewood-ranch",
    "stillwater-at-lakewood-ranch": "community=stillwater-at-lakewood-ranch",
    "stock-luxury-homes-lakewood-ranch": "new=1&builder=stock-luxury-homes-lakewood-ranch",
    "stonebridge-iii-sarasota": "community=stonebridge-iii-sarasota",
    "talon-preserve-nokomis": "community=talon-preserve-nokomis",
    "taylor-morrison-sarasota-lakewood-ranch": "new=1&builder=taylor-morrison-sarasota-lakewood-ranch",
    "the-forest-at-hi-hat-ranch-sarasota": "community=the-forest-at-hi-hat-ranch-sarasota",
    "the-gardens-at-bay-street-sarasota": "community=the-gardens-at-bay-street-sarasota",
    "the-islands-on-the-manatee-river-parrish": "community=the-islands-on-the-manatee-river-parrish",
    "the-isles-at-lakewood-ranch": "community=the-isles-at-lakewood-ranch",
    "the-laurels-parrish": "community=the-laurels-parrish",
    "the-towns-at-firethorn-parrish": "community=the-towns-at-firethorn-parrish",
    "the-towns-at-skye-ranch-sarasota": "community=the-towns-at-skye-ranch-sarasota",
    "the-towns-at-tiburon-nokomis": "community=the-towns-at-tiburon-nokomis",
    "the-willows-parrish": "community=the-willows-parrish",
    "tiburon-nokomis": "community=tiburon-nokomis",
    "tideline-bradenton": "community=tideline-bradenton",
    "toll-brothers-sarasota-lakewood-ranch": "new=1&builder=toll-brothers-sarasota-lakewood-ranch",
    "vicenza-north-venice": "community=vicenza-north-venice",
    "vistera-of-venice": "community=vistera-of-venice",
    "waterbury-park-lakewood-ranch": "community=waterbury-park-lakewood-ranch",
    "wellen-park": "area=wellen-park",
    "wellen-park-ashcombe": "area=wellen-park&community=ashcombe",
    "wellen-park-boca-royale": "area=wellen-park&community=boca-royale",
    "wellen-park-brightmore": "area=wellen-park&community=brightmore",
    "wellen-park-edgewater": "area=wellen-park&community=edgewater",
    "wellen-park-esplanade": "area=wellen-park&community=esplanade",
    "wellen-park-esplanade-condos": "area=wellen-park&community=esplanade-condos",
    "wellen-park-everly": "area=wellen-park&community=everly",
    "wellen-park-golf-country-club": "area=wellen-park&community=golf-country-club",
    "wellen-park-lakespur": "area=wellen-park&community=lakespur",
    "wellen-park-madera": "area=wellen-park&community=madera",
    "wellen-park-oakbend": "area=wellen-park&community=oakbend",
    "wellen-park-palmera": "area=wellen-park&community=palmera",
    "wellen-park-sunstone": "area=wellen-park&community=sunstone",
    "wellen-park-sunstone-lakeside": "area=wellen-park&community=sunstone-lakeside",
    "wellen-park-westlake": "area=wellen-park&community=westlake",
    "wild-blue-at-waterside-lakewood-ranch": "community=wild-blue-at-waterside-lakewood-ranch",
    "wildleaf-at-north-river-ranch": "community=wildleaf-at-north-river-ranch",
    "william-ryan-homes-parrish": "new=1&builder=william-ryan-homes-parrish",
    "windward-lakewood-ranch": "community=windward-lakewood-ranch",
    "windwater-parrish": "community=windwater-parrish",
    "woodland-preserve-parrish": "community=woodland-preserve-parrish"
  },
  "pages": {
    "/areas/anna-maria-island/": {
      "key": "area-anna-maria-island",
      "kind": "area"
    },
    "/areas/bird-key/": {
      "key": "area-bird-key",
      "kind": "area"
    },
    "/areas/casey-key/": {
      "key": "area-casey-key",
      "kind": "area"
    },
    "/areas/country-club-east-lakewood-ranch/": {
      "key": "area-country-club-east-lakewood-ranch",
      "kind": "area"
    },
    "/areas/englewood/": {
      "key": "area-englewood",
      "kind": "area"
    },
    "/areas/lakewood-ranch/": {
      "key": "area-lakewood-ranch",
      "kind": "area"
    },
    "/areas/lido-st-armands/": {
      "key": "area-lido-st-armands",
      "kind": "area"
    },
    "/areas/longboat-key/": {
      "key": "area-longboat-key",
      "kind": "area"
    },
    "/areas/palmer-ranch/": {
      "key": "area-palmer-ranch",
      "kind": "area"
    },
    "/areas/parrish/": {
      "key": "area-parrish",
      "kind": "area"
    },
    "/areas/sapphire-shores-mainland-bayfront/": {
      "key": "area-sapphire-shores-mainland-bayfront",
      "kind": "area"
    },
    "/areas/sarasota/": {
      "key": "area-sarasota",
      "kind": "area"
    },
    "/areas/siesta-key/": {
      "key": "area-siesta-key",
      "kind": "area"
    },
    "/areas/skye-ranch/": {
      "key": "area-skye-ranch",
      "kind": "area"
    },
    "/areas/snell-isle/": {
      "key": "area-snell-isle",
      "kind": "area"
    },
    "/areas/south-tampa-davis-islands/": {
      "key": "area-south-tampa-davis-islands",
      "kind": "area"
    },
    "/areas/the-lake-club-lakewood-ranch/": {
      "key": "area-the-lake-club-lakewood-ranch",
      "kind": "area"
    },
    "/areas/wellen-park/brightmore/": {
      "key": "wellen-park-brightmore",
      "kind": "area"
    },
    "/areas/wellen-park/builders-and-communities/": {
      "key": "area-wellen-park",
      "kind": "area"
    },
    "/areas/wellen-park/edgewater/": {
      "key": "wellen-park-edgewater",
      "kind": "area"
    },
    "/areas/wellen-park/esplanade-condos/": {
      "key": "wellen-park-esplanade-condos",
      "kind": "area"
    },
    "/areas/wellen-park/": {
      "key": "area-wellen-park",
      "kind": "area"
    },
    "/areas/wellen-park/is-wellen-park-in-north-port/": {
      "key": "area-wellen-park",
      "kind": "area"
    },
    "/areas/wellen-park/madera/": {
      "key": "wellen-park-madera",
      "kind": "area"
    },
    "/areas/west-of-the-trail/": {
      "key": "area-west-of-the-trail",
      "kind": "area"
    },
    "/blog/longboat-key-club-membership/": {
      "key": "golf-longboat-key-club",
      "kind": "golf"
    },
    "/boca-royale-golf-and-country-club-englewood-homes/": {
      "key": "golf-boca-royale",
      "kind": "golf"
    },
    "/calusa-country-club-lakewood-ranch-homes/": {
      "key": "golf-calusa",
      "kind": "golf"
    },
    "/esplanade-golf-and-country-club-lakewood-ranch-homes/": {
      "key": "golf-esplanade-lwr",
      "kind": "golf"
    },
    "/heritage-oaks-golf-and-country-club-homes/": {
      "key": "golf-heritage-oaks",
      "kind": "golf"
    },
    "/lakewood-national-golf-club-homes/": {
      "key": "golf-lakewood-national",
      "kind": "golf"
    },
    "/lakewood-ranch-country-club-homes/": {
      "key": "golf-lakewood-ranch-country-club",
      "kind": "golf"
    },
    "/lakewood-ranch-golf-communities/": {
      "key": "golf",
      "kind": "golf"
    },
    "/laurel-oak-country-club-homes/": {
      "key": "golf-laurel-oak",
      "kind": "golf"
    },
    "/meadows-country-club-sarasota-homes/": {
      "key": "golf-the-meadows",
      "kind": "golf"
    },
    "/new-homes/aqua-bradenton/": {
      "key": "aqua-bradenton",
      "kind": "community"
    },
    "/new-homes/arbour-lake-preserve-sarasota/": {
      "key": "arbour-lake-preserve-sarasota",
      "kind": "community"
    },
    "/new-homes/artisan-at-watercolor-place-bradenton/": {
      "key": "artisan-at-watercolor-place-bradenton",
      "kind": "community"
    },
    "/new-homes/ashton-woods-parrish/": {
      "key": "ashton-woods-parrish",
      "kind": "builder"
    },
    "/new-homes/bella-lago-parrish/": {
      "key": "bella-lago-parrish",
      "kind": "community"
    },
    "/new-homes/braden-pointe-bradenton/": {
      "key": "braden-pointe-bradenton",
      "kind": "community"
    },
    "/new-homes/broadleaf-parrish/": {
      "key": "broadleaf-parrish",
      "kind": "community"
    },
    "/new-homes/bungalow-walk-at-waterside-lakewood-ranch/": {
      "key": "bungalow-walk-at-waterside-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/canoe-creek-parrish/": {
      "key": "canoe-creek-parrish",
      "kind": "community"
    },
    "/new-homes/cassata-lakes-venice/": {
      "key": "cassata-lakes-venice",
      "kind": "community"
    },
    "/new-homes/cassia-at-skye-ranch-sarasota/": {
      "key": "cassia-at-skye-ranch-sarasota",
      "kind": "community"
    },
    "/new-homes/coddington-bradenton/": {
      "key": "coddington-bradenton",
      "kind": "community"
    },
    "/new-homes/creeks-edge-at-twin-rivers-parrish/": {
      "key": "creeks-edge-at-twin-rivers-parrish",
      "kind": "community"
    },
    "/new-homes/creekside-at-rutland-ranch-parrish/": {
      "key": "creekside-at-rutland-ranch-parrish",
      "kind": "community"
    },
    "/new-homes/crescent-creek-at-north-river-ranch-parrish/": {
      "key": "crescent-creek-at-north-river-ranch-parrish",
      "kind": "community"
    },
    "/new-homes/cresswind-lakewood-ranch/": {
      "key": "cresswind-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/crosswind-ranch-parrish/": {
      "key": "crosswind-ranch-parrish",
      "kind": "community"
    },
    "/new-homes/david-weekley-homes-sarasota-lakewood-ranch/": {
      "key": "david-weekley-homes-sarasota-lakewood-ranch",
      "kind": "builder"
    },
    "/new-homes/deer-park-parrish/": {
      "key": "deer-park-parrish",
      "kind": "community"
    },
    "/new-homes/del-webb-catalina-lakewood-ranch/": {
      "key": "del-webb-catalina-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/del-webb-sunchase-parrish/": {
      "key": "del-webb-sunchase-parrish",
      "kind": "community"
    },
    "/new-homes/dr-horton-sarasota-lakewood-ranch/": {
      "key": "dr-horton-sarasota-lakewood-ranch",
      "kind": "builder"
    },
    "/new-homes/dream-finders-homes-lakewood-ranch/": {
      "key": "dream-finders-homes-lakewood-ranch",
      "kind": "builder"
    },
    "/new-homes/eastlyn-bradenton/": {
      "key": "eastlyn-bradenton",
      "kind": "community"
    },
    "/new-homes/emerald-landing-at-waterside-lakewood-ranch/": {
      "key": "emerald-landing-at-waterside-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/encore-at-rye-ranch-parrish/": {
      "key": "encore-at-rye-ranch-parrish",
      "kind": "community"
    },
    "/new-homes/esplanade-at-azario-lakewood-ranch/": {
      "key": "esplanade-at-azario-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/esplanade-at-cammaray-lakewood-ranch/": {
      "key": "esplanade-at-cammaray-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/esplanade-at-skye-ranch-sarasota/": {
      "key": "esplanade-at-skye-ranch-sarasota",
      "kind": "community"
    },
    "/new-homes/evercreek-at-lakewood-ranch/": {
      "key": "evercreek-at-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/explore-by-del-webb-north-river-ranch/": {
      "key": "explore-by-del-webb-north-river-ranch",
      "kind": "community"
    },
    "/new-homes/firethorn-parrish/": {
      "key": "firethorn-parrish",
      "kind": "community"
    },
    "/new-homes/gladstone-park-villas-sarasota/": {
      "key": "gladstone-park-villas-sarasota",
      "kind": "community"
    },
    "/new-homes/gracewater-at-sarasota/": {
      "key": "gracewater-at-sarasota",
      "kind": "community"
    },
    "/new-homes/grand-palm-venice/": {
      "key": "grand-palm-venice",
      "kind": "community"
    },
    "/new-homes/grand-park-sarasota/": {
      "key": "grand-park-sarasota",
      "kind": "community"
    },
    "/new-homes/grandura-sarasota/": {
      "key": "grandura-sarasota",
      "kind": "community"
    },
    "/new-homes/hampton-lakes-sarasota/": {
      "key": "hampton-lakes-sarasota",
      "kind": "community"
    },
    "/new-homes/hawkstone-sarasota/": {
      "key": "hawkstone-sarasota",
      "kind": "community"
    },
    "/new-homes/hillwood-preserve-bradenton/": {
      "key": "hillwood-preserve-bradenton",
      "kind": "community"
    },
    "/new-homes/homes-by-towne-sarasota-lakewood-ranch/": {
      "key": "homes-by-towne-sarasota-lakewood-ranch",
      "kind": "builder"
    },
    "/new-homes/homes-by-westbay-sarasota-manatee/": {
      "key": "homes-by-westbay-sarasota-manatee",
      "kind": "builder"
    },
    "/new-homes/inspiration-at-watercolor-place-bradenton/": {
      "key": "inspiration-at-watercolor-place-bradenton",
      "kind": "community"
    },
    "/new-homes/john-cannon-homes-sarasota-lakewood-ranch/": {
      "key": "john-cannon-homes-sarasota-lakewood-ranch",
      "kind": "builder"
    },
    "/new-homes/kb-home-parrish/": {
      "key": "kb-home-parrish",
      "kind": "builder"
    },
    "/new-homes/kingfisher-estates-at-waterside-lakewood-ranch/": {
      "key": "kingfisher-estates-at-waterside-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/kolter-homes-cresswind-lakewood-ranch/": {
      "key": "kolter-homes-cresswind-lakewood-ranch",
      "kind": "builder"
    },
    "/new-homes/lakeview-crossing-sarasota/": {
      "key": "lakeview-crossing-sarasota",
      "kind": "community"
    },
    "/new-homes/lee-wetherington-homes-sarasota-manatee/": {
      "key": "lee-wetherington-homes-sarasota-manatee",
      "kind": "builder"
    },
    "/new-homes/legacy-groves-nokomis/": {
      "key": "legacy-groves-nokomis",
      "kind": "community"
    },
    "/new-homes/legacy-preserve-parrish/": {
      "key": "legacy-preserve-parrish",
      "kind": "community"
    },
    "/new-homes/legends-bay-bradenton/": {
      "key": "legends-bay-bradenton",
      "kind": "community"
    },
    "/new-homes/legends-cove-bradenton/": {
      "key": "legends-cove-bradenton",
      "kind": "community"
    },
    "/new-homes/lennar-sarasota-lakewood-ranch/": {
      "key": "lennar-sarasota-lakewood-ranch",
      "kind": "builder"
    },
    "/new-homes/longleaf-at-grand-park-sarasota/": {
      "key": "longleaf-at-grand-park-sarasota",
      "kind": "community"
    },
    "/new-homes/longmeadow-at-north-river-ranch/": {
      "key": "longmeadow-at-north-river-ranch",
      "kind": "community"
    },
    "/new-homes/mattamy-homes-parrish-bradenton/": {
      "key": "mattamy-homes-parrish-bradenton",
      "kind": "builder"
    },
    "/new-homes/medallion-home-bradenton-parrish-sarasota/": {
      "key": "medallion-home-bradenton-parrish-sarasota",
      "kind": "builder"
    },
    "/new-homes/mi-homes-sarasota-manatee/": {
      "key": "mi-homes-sarasota-manatee",
      "kind": "builder"
    },
    "/new-homes/monarch-acres-lakewood-ranch/": {
      "key": "monarch-acres-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/monterey-at-lakewood-ranch/": {
      "key": "monterey-at-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/neal-communities-sarasota-lakewood-ranch/": {
      "key": "neal-communities-sarasota-lakewood-ranch",
      "kind": "builder"
    },
    "/new-homes/neal-signature-homes-lakewood-ranch-bradenton/": {
      "key": "neal-signature-homes-lakewood-ranch-bradenton",
      "kind": "builder"
    },
    "/new-homes/oakfield-lakes-parrish/": {
      "key": "oakfield-lakes-parrish",
      "kind": "community"
    },
    "/new-homes/oakfield-trails-parrish/": {
      "key": "oakfield-trails-parrish",
      "kind": "community"
    },
    "/new-homes/oasis-at-longwood-run-sarasota/": {
      "key": "oasis-at-longwood-run-sarasota",
      "kind": "community"
    },
    "/new-homes/palm-grove-lakewood-ranch/": {
      "key": "palm-grove-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/perry-homes-sarasota-lakewood-ranch/": {
      "key": "perry-homes-sarasota-lakewood-ranch",
      "kind": "builder"
    },
    "/new-homes/prosperity-lakes-active-adult-parrish/": {
      "key": "prosperity-lakes-active-adult-parrish",
      "kind": "community"
    },
    "/new-homes/prosperity-lakes-parrish/": {
      "key": "prosperity-lakes-parrish",
      "kind": "community"
    },
    "/new-homes/pulte-del-webb-divosta-sarasota-lakewood-ranch/": {
      "key": "pulte-del-webb-divosta-sarasota-lakewood-ranch",
      "kind": "builder"
    },
    "/new-homes/reagan-landing-bradenton/": {
      "key": "reagan-landing-bradenton",
      "kind": "community"
    },
    "/new-homes/reflection-villas-at-watercolor-place-bradenton/": {
      "key": "reflection-villas-at-watercolor-place-bradenton",
      "kind": "community"
    },
    "/new-homes/river-preserve-estates-parrish/": {
      "key": "river-preserve-estates-parrish",
      "kind": "community"
    },
    "/new-homes/riversong-parrish/": {
      "key": "riversong-parrish",
      "kind": "community"
    },
    "/new-homes/ryan-homes-bradenton-parrish/": {
      "key": "ryan-homes-bradenton-parrish",
      "kind": "builder"
    },
    "/new-homes/rye-crossing-parrish/": {
      "key": "rye-crossing-parrish",
      "kind": "community"
    },
    "/new-homes/rye-ranch-parrish/": {
      "key": "rye-ranch-parrish",
      "kind": "community"
    },
    "/new-homes/sageleaf-at-grand-park-sarasota/": {
      "key": "sageleaf-at-grand-park-sarasota",
      "kind": "community"
    },
    "/new-homes/sam-rodgers-homes-sarasota/": {
      "key": "sam-rodgers-homes-sarasota",
      "kind": "builder"
    },
    "/new-homes/sanctuary-cove-parrish/": {
      "key": "sanctuary-cove-parrish",
      "kind": "community"
    },
    "/new-homes/sandpiper-pointe/": {
      "key": "sandpiper-pointe",
      "kind": "community"
    },
    "/new-homes/seaflower-bradenton/": {
      "key": "seaflower-bradenton",
      "kind": "community"
    },
    "/new-homes/seaire-parrish/": {
      "key": "seaire-parrish",
      "kind": "community"
    },
    "/new-homes/shellstone-at-waterside-lakewood-ranch/": {
      "key": "shellstone-at-waterside-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/simplydwell-homes-parrish-sarasota/": {
      "key": "simplydwell-homes-parrish-sarasota",
      "kind": "builder"
    },
    "/new-homes/soleta-golf-club-myakka-city/": {
      "key": "soleta-golf-club-myakka-city",
      "kind": "community"
    },
    "/new-homes/star-farms-at-lakewood-ranch/": {
      "key": "star-farms-at-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/stillwater-at-lakewood-ranch/": {
      "key": "stillwater-at-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/stock-luxury-homes-lakewood-ranch/": {
      "key": "stock-luxury-homes-lakewood-ranch",
      "kind": "builder"
    },
    "/new-homes/stonebridge-iii-sarasota/": {
      "key": "stonebridge-iii-sarasota",
      "kind": "community"
    },
    "/new-homes/talon-preserve-nokomis/": {
      "key": "talon-preserve-nokomis",
      "kind": "community"
    },
    "/new-homes/taylor-morrison-sarasota-lakewood-ranch/": {
      "key": "taylor-morrison-sarasota-lakewood-ranch",
      "kind": "builder"
    },
    "/new-homes/the-forest-at-hi-hat-ranch-sarasota/": {
      "key": "the-forest-at-hi-hat-ranch-sarasota",
      "kind": "community"
    },
    "/new-homes/the-gardens-at-bay-street-sarasota/": {
      "key": "the-gardens-at-bay-street-sarasota",
      "kind": "community"
    },
    "/new-homes/the-islands-on-the-manatee-river-parrish/": {
      "key": "the-islands-on-the-manatee-river-parrish",
      "kind": "community"
    },
    "/new-homes/the-isles-at-lakewood-ranch/": {
      "key": "the-isles-at-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/the-laurels-parrish/": {
      "key": "the-laurels-parrish",
      "kind": "community"
    },
    "/new-homes/the-towns-at-firethorn-parrish/": {
      "key": "the-towns-at-firethorn-parrish",
      "kind": "community"
    },
    "/new-homes/the-towns-at-skye-ranch-sarasota/": {
      "key": "the-towns-at-skye-ranch-sarasota",
      "kind": "community"
    },
    "/new-homes/the-towns-at-tiburon-nokomis/": {
      "key": "the-towns-at-tiburon-nokomis",
      "kind": "community"
    },
    "/new-homes/the-willows-parrish/": {
      "key": "the-willows-parrish",
      "kind": "community"
    },
    "/new-homes/tiburon-nokomis/": {
      "key": "tiburon-nokomis",
      "kind": "community"
    },
    "/new-homes/tideline-bradenton/": {
      "key": "tideline-bradenton",
      "kind": "community"
    },
    "/new-homes/toll-brothers-sarasota-lakewood-ranch/": {
      "key": "toll-brothers-sarasota-lakewood-ranch",
      "kind": "builder"
    },
    "/new-homes/vicenza-north-venice/": {
      "key": "vicenza-north-venice",
      "kind": "community"
    },
    "/new-homes/vistera-of-venice/": {
      "key": "vistera-of-venice",
      "kind": "community"
    },
    "/new-homes/waterbury-park-lakewood-ranch/": {
      "key": "waterbury-park-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/wild-blue-at-waterside-lakewood-ranch/": {
      "key": "wild-blue-at-waterside-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/wildleaf-at-north-river-ranch/": {
      "key": "wildleaf-at-north-river-ranch",
      "kind": "community"
    },
    "/new-homes/william-ryan-homes-parrish/": {
      "key": "william-ryan-homes-parrish",
      "kind": "builder"
    },
    "/new-homes/windward-lakewood-ranch/": {
      "key": "windward-lakewood-ranch",
      "kind": "community"
    },
    "/new-homes/windwater-parrish/": {
      "key": "windwater-parrish",
      "kind": "community"
    },
    "/new-homes/woodland-preserve-parrish/": {
      "key": "woodland-preserve-parrish",
      "kind": "community"
    },
    "/plantation-golf-and-country-club-venice-homes/": {
      "key": "golf-plantation",
      "kind": "golf"
    },
    "/ritz-carlton-members-club-sarasota/": {
      "key": "golf-ritz-carlton-members-club",
      "kind": "golf"
    },
    "/sarasota-golf-course-homes/": {
      "key": "golf",
      "kind": "golf"
    },
    "/the-concession-golf-club-homes/": {
      "key": "golf-the-concession",
      "kind": "golf"
    },
    "/the-founders-club-sarasota-homes/": {
      "key": "golf-the-founders-club",
      "kind": "golf"
    },
    "/the-oaks-club-osprey-homes/": {
      "key": "golf-the-oaks-club",
      "kind": "golf"
    },
    "/tpc-prestancia-homes/": {
      "key": "golf-tpc-prestancia",
      "kind": "golf"
    },
    "/university-park-country-club-homes/": {
      "key": "golf-university-park",
      "kind": "golf"
    },
    "/venice-golf-and-country-club-homes/": {
      "key": "golf-venice-golf-country-club",
      "kind": "golf"
    },
    "/wellen-park-golf-and-country-club-homes/": {
      "key": "golf-wellen-park-golf-country-club",
      "kind": "golf"
    }
  },
  "grid": {
    "enabled": false,
    "after": ".tablewrap",
    "mount": null
  }
};
