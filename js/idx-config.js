/* IDX link map for joemillslagle.com. LIVE as of Dec 15, 2026; River Wilderness and Rosewood subdivision searches added Dec 17, 2026 (tested by Research Dec 16) (Lofty IDX at search.joemillslagle.com, Stellar MLS feed).
   Every listing / home-search link on the site carries data-idx-key="<section>" and a static href that matches this map.
   sections : section key -> the Lofty search URL for that section (https://search.joemillslagle.com/listing?condition=...). This is the ONE swap point.
              The condition is Lofty's own JSON filter: location (city / neighborhood / subdivision), price, propertytype, acres, newconstructiony/n,
              waterfronty/n, communityfeatures, lotdescription, adultcommunity. Sections that Lofty cannot filter exactly use the closest search (see sources.md).
   params   : unused now (was the pre-IDX placeholder query string).
   pages    : page path -> {key, kind} for every area, golf and builder/community page, so a listing grid can mount on each page without editing the HTML.
   grid     : OFF by default (enabled:false). idx-links.js re-applies this map to every a[data-idx-key] on load.
   Rules: links go only to search.joemillslagle.com; no competitor, agent or portal links; no Polk, Lee, North Port (except Wellen Park) or Naples searches. */
window.JM_IDX = {
  "placeholder": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%2C%22county%22%3A%5B%22Charlotte%2C%20FL%22%2C%22Hillsborough%2C%20FL%22%2C%22Pinellas%2C%20FL%22%2C%22Pasco%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
  "sections": {
    "new-north-port": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22North%20Port%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "new-punta-gorda": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Punta%20Gorda%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "new-port-charlotte": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Port%20Charlotte%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "new-charlotte-north-port": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22North%20Port%2C%20FL%22%2C%22Port%20Charlotte%2C%20FL%22%2C%22Punta%20Gorda%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "new-venice": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "new-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "new-englewood": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Englewood%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-osprey": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Osprey%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-nokomis": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Nokomis%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-venice": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-north-port": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22North%20Port%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-punta-gorda": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Punta%20Gorda%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-port-charlotte": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Port%20Charlotte%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-placida": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Placida%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-bocilla-island": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Palm%20Island%20Estates%2C%20Placida%2C%20FL%22%2C%22Palm%20Island%20Estate%2C%20Placida%2C%20FL%22%2C%22Palm%20Island%20Estates%20Un%201%2C%20Placida%2C%20FL%22%2C%22Palm%20Island%20Estates%20Un%203%2C%20Placida%2C%20FL%22%2C%22Palm%20Island%20Estates%20Un%204%2C%20Placida%2C%20FL%22%2C%22Palm%20Island%20Estates%20Unit%204%2C%20Placida%2C%20FL%22%2C%22Palm%20Island%20Estates%203Rd%20Add%2C%20Placida%2C%20FL%22%2C%22Beach%20Villas%20Bldg%2031%2C%20Placida%2C%20FL%22%2C%22Beach%20Villas%20Bldg%2032%2C%20Placida%2C%20FL%22%2C%22Beach%20Villas%20Bldg%2033%2C%20Placida%2C%20FL%22%2C%22Beach%20Villas%20Bldg%2034%2C%20Placida%2C%20FL%22%2C%22Beach%20Villas%20Bldg%2035%2C%20Placida%2C%20FL%22%2C%22Beach%20Villas%20Bldg%2037%2C%20Placida%2C%20FL%22%2C%22Blk%20A%201St%20Add%2C%20Placida%2C%20FL%22%2C%22Club%20Villas%2001%20At%20Palm%20Island%20R%2C%20Placida%2C%20FL%22%2C%22Colony%20Don%20Pedro%2C%20Placida%2C%20FL%22%2C%22Colony%20Don%20Pedro%20Ph%2002%2C%20Placida%2C%20FL%22%2C%22Colony%20Don%20Pedro%20Ph%2003%2C%20Placida%2C%20FL%22%2C%22Don%20Pedro%20Beach%2C%20Placida%2C%20FL%22%2C%22Hidden%20Cove%20Estates%2C%20Placida%2C%20FL%22%2C%22Hel-Lew-Ah%20Isles%2C%20Placida%2C%20FL%22%2C%22Island%20Harbor%20Bch%20Club%20Sec%2001%2C%20Placida%2C%20FL%22%2C%22Island%20Harbor%20Beach%20Club%20Sec%2001%2C%20Placida%2C%20FL%22%2C%22Palm%20Island%20Condo%20Village%2002%2C%20Placida%2C%20FL%22%2C%22Palm%20Island%20Village%20Bldg%2005%2C%20Placida%2C%20FL%22%2C%22Palm%20Island%20Village%20Bldg%2008%2C%20Placida%2C%20FL%22%2C%22Palm%20Island%20Village%20Ph%2002%2C%20Placida%2C%20FL%22%2C%22Pointe%20Bocilla%20Land%20Condo%2C%20Placida%2C%20FL%22%2C%22Bocilla%20Beach%20Bay%20Land%20Condo%2C%20Placida%2C%20FL%22%2C%22Sabal%20Palm%20Point%2C%20Placida%2C%20FL%22%2C%22Seaside%2001%20Land%20Condo%2C%20Placida%2C%20FL%22%2C%22Seaside%2002%20Land%20Condo%2C%20Placida%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22price%22%3A%221000000%2C%22%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-rotonda-west": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Rotonda%20West%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-boca-grande": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Boca%20Grande%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "punta-gorda-waterfront": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Punta%20Gorda%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22waterfronty%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "55-plus": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22adultcommunity%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "luxury-3m": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%2C%22North%20Port%2C%20FL%22%2C%22Port%20Charlotte%2C%20FL%22%2C%22Punta%20Gorda%2C%20FL%22%2C%22Rotonda%20West%2C%20FL%22%2C%22Placida%2C%20FL%22%2C%22Boca%20Grande%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22price%22%3A%223000000%2C%22%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "condo-1m": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22propertytype%22%3A%5B%22Condo%22%5D%2C%22price%22%3A%221000000%2C%22%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "condo-townhome": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22propertytype%22%3A%5B%22Condo%22%2C%22Townhouse%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "family-sfh": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22propertytype%22%3A%5B%22Single%20Family%20Home%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-waterside": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Bungalow%20Walk%20Lakewood%20Ranch%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Bungalow%20Walk%20Lakewood%20Ranch%20Neighborhood%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Emerald%20Landing%20Waterside%2C%20Sarasota%2C%20FL%22%2C%22Emerald%20Landing%20At%20Waterside%2C%20Sarasota%2C%20FL%22%2C%22Shellstone%20At%20Waterside%2C%20Sarasota%2C%20FL%22%2C%22Shellstone%20At%20Waterside%20Phases%201A%20%26%201C%2C%20Sarasota%2C%20FL%22%2C%22Wild%20Blue%20At%20Waterside%2C%20Sarasota%2C%20FL%22%2C%22Wild%20Blue%20At%20Waterside%20Phase%202B%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "acreage-10": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22acres%22%3A%2210%2C%22%2C%22propertytype%22%3A%5B%22Single%20Family%20Home%22%2C%22Vacant%20Land%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "acreage-20": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22acres%22%3A%2220%2C%22%2C%22propertytype%22%3A%5B%22Single%20Family%20Home%22%2C%22Vacant%20Land%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-1m": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22lotdescription%22%3A%5B%22On%20Golf%20Course%22%5D%2C%22price%22%3A%221000000%2C%22%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "acreage": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22acres%22%3A%225%2C%22%2C%22propertytype%22%3A%5B%22Single%20Family%20Home%22%2C%22Vacant%20Land%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "all": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%2C%22county%22%3A%5B%22Charlotte%2C%20FL%22%2C%22Hillsborough%2C%20FL%22%2C%22Pinellas%2C%20FL%22%2C%22Pasco%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "aqua-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "arbour-lake-preserve-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-anna-maria-island": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Anna%20Maria%20Island%2C%20Anna%20Maria%2C%20FL%22%2C%22Anna%20Maria%20Island%2C%20Holmes%20Beach%2C%20FL%22%2C%22Anna%20Maria%20Island%2C%20Bradenton%20Beach%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-bird-key": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22Bird%20Key%2C%20Sarasota%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Bird%20Key%20Sub%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-casey-key": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22Casey%20Key%2C%20Nokomis%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Casey%20Key%2C%20Osprey%2C%20FL%22%2C%22Casey%20Key%2C%20Nokomis%2C%20FL%22%2C%22Palms%2FCasey%20Key%2C%20Osprey%2C%20FL%22%2C%22North%20Casey%20Key%2C%20Osprey%2C%20FL%22%2C%22Bellacina%2FCasey%20Key%2C%20Nokomis%2C%20FL%22%2C%22Bellacina%20At%20Casey%20Key%2C%20Nokomis%2C%20FL%22%2C%22Bellac1Na%20By%20Casey%20Key%2C%20Nokomis%2C%20FL%22%2C%22Bellacina%20By%20Casey%20Key%20Ph%204%2C%20Nokomis%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-country-club-east-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22Lakewood%20Ranch%20Country%20Club%20East%2C%20Bradenton%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Country%20Club%20East%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Country%20Club%20East%20At%20Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Country%20Club%20East%20At%20Lak%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Country%20Club%20East%20At%20Lakewood%20Ranch%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Country%20Club%20East%20At%20Lakewd%20Rnch%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Country%20Club%20East%20At%20Lakewd%20Rnch%20Vv1%2C%20Bradenton%2C%20FL%22%2C%22Country%20Club%20East%20At%20Lakewd%20Ranch%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Country%20Club%20East%20At%20Lakewood%20Ranch%20Oo1%262%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Country%20Club%20East%20At%20Lakewd%20Rnch%20Vv2%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Country%20Club%20East%20At%20Lakewd%20Rnch%20Vv1%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Country%20Club%20East%20At%20Lakewd%20Rnch%20Rr%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Country%20Club%20East%20At%20Lakewd%20Rnch%20Pp%2C%20Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-englewood": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Englewood%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-lido-st-armands": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22Lido%20Key%2C%20Sarasota%2C%20FL%22%2C%22St.%20Armands%2C%20Sarasota%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Rosewood%20Residences%20Lido%20Key%2C%20Sarasota%2C%20FL%22%2C%22Park%20Residences%20Of%20Lido%20Key%2C%20Sarasota%2C%20FL%22%2C%22St%20Armands%20Div%2FJohn%20Ringling%2C%20Sarasota%2C%20FL%22%2C%22Saint%20Armands%20Div%20John%20Ringling%20Estates%2C%20Sarasota%2C%20FL%22%2C%22St%20Armands%20Div%2FJohn%20Ringling%20E%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-longboat-key": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Longboat%20Key%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-palmer-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22Palmer%20Club%20on%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Palmer%20Square%20West%20on%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Palmer%20Square%20East%20on%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Palmer%20Ranch%2C%20Vamo%2C%20FL%22%2C%22Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Stoneybrook%20at%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Pinestone%20on%20Palmer%20Ranch%2C%20Vamo%2C%20FL%22%2C%22Serenade%20on%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Botanica%20on%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Arielle%20on%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22The%20Isles%20on%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Village%20Grand%20on%20Palmer%20Ranch%2C%20Vamo%2C%20FL%22%2C%22Stonebridge%20on%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22The%20Hamptons%20on%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Esplanade%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Cobblestone%20On%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Pinestone%20At%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Botanica%20On%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Serenade%20On%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Stoneybrook%20At%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Esplanade%20On%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Legacy%20Estates%20On%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Promenade%2FPalmer%20Ranch%20Ph%201%2C%20Sarasota%2C%20FL%22%2C%22Promenade%2FPalmer%20Ranch%20Ph%202%2C%20Sarasota%2C%20FL%22%2C%22Cobblestone%2FPalmer%20Ranch%20Ph%202%2C%20Sarasota%2C%20FL%22%2C%22Talon%20Preserve%20On%20Palmer%20Ranch%2C%20Nokomis%2C%20FL%22%2C%22Sunrise%20Preserve%20At%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Arbor%20Lakes%20On%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Promenade%20Estates%20On%20Palmer%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-sapphire-shores-mainland-bayfront": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22Indian%20Beach%20%2F%20Sapphire%20Shores%2C%20Sarasota%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Sapphire%20Shores%20Resub%2C%20Sarasota%2C%20FL%22%2C%22Sapphire%20Shores%2C%20Sarasota%2C%20FL%22%2C%22Indian%20Beach%20-%20Sapphire%20Shores%2C%20Sarasota%2C%20FL%22%2C%22Indian%20Beach-Sapphire%20Shores%2C%20Sarasota%2C%20FL%22%2C%22Sapphire%20Shores%20Resub%20Blk%20M%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-sarasota-manatee": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-siesta-key": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Siesta%20Key%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Siesta%20Key%20Village%2C%20Siesta%20Key%2C%20FL%22%2C%22Siesta%20Key%2C%20Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20Siesta%20Key%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Siesta%20Key%2C%20Sarasota%2C%20FL%22%2C%22Siesta%20Beach%2C%20Siesta%20Key%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-skye-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Skye%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Esplanade%20Skye%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Skye%20Ranch%20Neighborhood%20Two%2C%20Sarasota%2C%20FL%22%2C%22Skye%20Ranch%20Nbrhd%20Five%2C%20Sarasota%2C%20FL%22%2C%22Skye%20Ranch%20Neighborhood%20One%2C%20Sarasota%2C%20FL%22%2C%22Esplanade%20At%20Skye%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Skye%20Ranch%20Nbrhd%20Three%2C%20Sarasota%2C%20FL%22%2C%22Skye%20Ranch%20Nbrhd%204%20North%2C%20Sarasota%2C%20FL%22%2C%22Skye%20Ranch%20Neighborhood%20Two%20Townhomes%2C%20Sarasota%2C%20FL%22%2C%22Skye%20Ranch%20Nbrhd%20Two%2C%20Cassia%2C%20Sarasota%2C%20FL%22%2C%22Skye%20Ranch%20Nbrhd%202%20Twnhms%2C%20Sarasota%2C%20FL%22%2C%22Skye%20Ranch%20Nbrhd%20Two%20Twnhms%2C%20Sarasota%2C%20FL%22%2C%22Skye%20Ranch%20Nbrhd%202%2C%20Sarasota%2C%20FL%22%2C%22Skye%20Ranch%20Nbrhd%203%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-snell-isle": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Snell%20Isle%20Brightwaters%2C%20St%20Petersburg%2C%20FL%22%2C%22Snell%20Isle%20Shores%2C%20St%20Petersburg%2C%20FL%22%2C%22Snell%20Isle%20Brightbay%2C%20St%20Petersburg%2C%20FL%22%2C%22Snell%20Isle%20Shores%20Add%2C%20St%20Petersburg%2C%20FL%22%2C%22Snell%20Isle%20Pt%20Of%20Brightsides%2C%20St%20Petersburg%2C%20FL%22%2C%22Snell%20Isle%20Brightwaters%20Sec%202%2C%20St%20Petersburg%2C%20FL%22%2C%22Snell%20Isle%20Brightwaters%20Sec%201%20Rep%2C%20St%20Petersburg%2C%20FL%22%2C%22Snell%20Isle%20Rev%20Rep%20Brightsides%20Unit%205%2C%20St%20Petersburg%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-south-tampa-davis-islands": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22South%20Tampa%2C%20Tampa%2C%20FL%22%2C%22Davis%20Islands%2C%20Tampa%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Davis%20Islands%2C%20Tampa%2C%20FL%22%2C%22Davis%20Islands%20Pb10%20Pg52%20To%2057%2C%20Tampa%2C%20FL%22%2C%22Davis%20Islands%20Rep%20Of%20Pt%20O%2C%20Tampa%2C%20FL%22%2C%22Davis%20Islands%20Pb10%20Pg52%20To%2057%20And%20Pb17%20Pg5%20To%209%2C%20Tampa%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-the-lake-club-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22The%20Lake%20Club%2C%20Bradenton%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Lake%20Club%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lake%20Club%20-%20Genoa%2C%20Bradenton%2C%20FL%22%2C%22Lake%20Club%20Ph%20I%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-wellen-park": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Antigua%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Oakbend%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20G%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Sunstone%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Antigua%20In%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20And%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%20Phase%202%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phase%202A%2C%20Venice%2C%20FL%22%2C%22Palmera%2FWellen%20Park%20Ph%201A%201B%201C%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%201D%2C%20Venice%2C%20FL%22%2C%223502%20-%20Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Brightmore%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Pt%20Ph%201A-%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Park%20Ph%201A-1C%2C%20Venice%2C%20FL%22%2C%22Everly%2C%20Venice%2C%20FL%22%2C%22Lakespur%2C%20Venice%2C%20FL%22%2C%22Lakespur%2FWellen%20Park%20Ph%203%2C%20Venice%2C%20FL%22%2C%22Sunstone%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Phase%202%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Ph%201A%20%26%201B%2C%20Venice%2C%20FL%22%2C%22Esplanade%20At%20Wellen%20Park%2C%20Englewood%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "area-west-of-the-trail": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22West%20Of%20The%20Trail%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "artisan-at-watercolor-place-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Watercolor%20Place%2C%20Bradenton%2C%20FL%22%2C%22Watercolor%20Place%20Condo%2C%20Bradenton%2C%20FL%22%2C%22Watercolor%20Place%20I%2C%20Bradenton%2C%20FL%22%2C%22Watercolor%20Place%20Ph%20Ii%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "ashton-woods-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "beachfront": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Longboat%20Key%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lido%20Key%2C%20Sarasota%2C%20FL%22%2C%22St.%20Armands%2C%20Sarasota%2C%20FL%22%2C%22Casey%20Key%2C%20Nokomis%2C%20FL%22%2C%22Siesta%20Key%2C%20Sarasota%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Casey%20Key%2C%20Osprey%2C%20FL%22%2C%22Casey%20Key%2C%20Nokomis%2C%20FL%22%2C%22North%20Casey%20Key%2C%20Osprey%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22waterfronty%2Fn%22%3A%5B%22Yes%22%5D%2C%22price%22%3A%221000000%2C%22%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "bella-lago-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Bella%20Lago%2C%20Parrish%2C%20FL%22%2C%22Bella%20Lago%20Ph%20I%2C%20Parrish%2C%20FL%22%2C%22Bella%20Lago%20Ph%20Ie%20%26%20Iib%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "braden-pointe-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Braden%20Pointe%2C%20Bradenton%2C%20FL%22%2C%22Braden%20Pointe%20Ph%20Ii%20%26%20Iii%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "broadleaf-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Broadleaf%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "bungalow-walk-at-waterside-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Bungalow%20Walk%20Lakewood%20Ranch%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Bungalow%20Walk%20Lakewood%20Ranch%20Neighborhood%2C%20Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "canoe-creek-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Canoe%20Creek%2C%20Parrish%2C%20FL%22%2C%22Canoe%20Creek%20Iv%2C%20Parrish%2C%20FL%22%2C%22Canoe%20Creek%20Phase%20Iv%2C%20Parrish%2C%20FL%22%2C%22Canoe%20Creek%20Ph%20Iii%2C%20Parrish%2C%20FL%22%2C%22Canoe%20Creek%20Ph%20Iv%2C%20Parrish%2C%20FL%22%2C%22Canoe%20Creek%20Ph%20I%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "cassata-lakes-venice": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Cassata%20Lakes%2C%20Nokomis%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "cassia-at-skye-ranch-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Cassia%20At%20Skye%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "coddington-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Coddington%2C%20Bradenton%2C%20FL%22%2C%22Coddington%20Ph%20Ii%2C%20Bradenton%2C%20FL%22%2C%22Coddington%20Ph%20I%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "creeks-edge-at-twin-rivers-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Creeks%20Edge%20At%20Twin%2C%20Parrish%2C%20FL%22%2C%22Creeks%20Edge%20At%20Twin%20Rivers%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "creekside-at-rutland-ranch-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Creekside%20At%20Rutland%20Ranch%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "crescent-creek-at-north-river-ranch-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "cresswind-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Cresswind%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Cresswind%20Ph%20Iii%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Cresswind%20Ph%20Ii%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Cresswind%20Lakewood%20Ranch%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Cresswind%20Ph%20I%20Subph%20A%20%26%20B%2C%20Bradenton%2C%20FL%22%2C%22Cresswind%20Ph%20Ii%20Subph%20A%2C%20B%20%26%20C%2C%20Bradenton%2C%20FL%22%2C%22Cresswind%20Ph%20I%20Subph%20A%20%26%20B%2C%20Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "crosswind-ranch-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Crosswind%20Ranch%2C%20Parrish%2C%20FL%22%2C%22Crosswind%20Ranch%20Ph%20Iii%2C%20Parrish%2C%20FL%22%2C%22Crosswind%20Ranch%20Ph%20Ia%2C%20Parrish%2C%20FL%22%2C%22Crosswind%20Ranch%20Ph%20Ib%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "david-weekley-homes-sarasota-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "deer-park-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Deer%20Park%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "del-webb-catalina-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Del%20Webb%20Catalina%20At%20Lakewood%20Ranch%2C%20Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "del-webb-sunchase-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Del%20Webb%20Sunchase%2C%20Parrish%2C%20FL%22%2C%22Del%20Webb%20Sunchase%20Ph%201%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "dr-horton-sarasota-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "dream-finders-homes-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "eastlyn-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Eastlyn%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "emerald-landing-at-waterside-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Emerald%20Landing%20Waterside%2C%20Sarasota%2C%20FL%22%2C%22Emerald%20Landing%20At%20Waterside%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "encore-at-rye-ranch-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "equestrian": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Myakka%20City%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Duette%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Sarasota%2C%20FL%22%2C%22Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22acres%22%3A%225%2C%22%2C%22propertytype%22%3A%5B%22Single%20Family%20Home%22%2C%22Vacant%20Land%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "esplanade-at-azario-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Esplanade%20At%20Azario%2C%20Bradenton%2C%20FL%22%2C%22Esplanade%20At%20Azario%20At%20Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Azario%20At%20Esplanade%2C%20Bradenton%2C%20FL%22%2C%22Azario%20Esplanade%2C%20Bradenton%2C%20FL%22%2C%22Azario%20Esplanade%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Azario%20Lakewood%20Ranch%2C%20Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "esplanade-at-cammaray-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "esplanade-at-skye-ranch-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Esplanade%20At%20Skye%20Ranch%2C%20Sarasota%2C%20FL%22%2C%22Esplanade%20Skye%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "evercreek-at-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "explore-by-del-webb-north-river-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "firethorn-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Firethorn%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "gated": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22communityfeatures%22%3A%5B%22Gated%20Community%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "gladstone-park-villas-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22lotdescription%22%3A%5B%22On%20Golf%20Course%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-boca-royale": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Boca%20Royale%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20Unit%2010%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20Ph%201%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20Un%2013%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20Ph%201%20Un%2014%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20Un%2012%20Ph%202%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20Ph%202%20%26%203%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20East%20Unit%2020%2C%20Englewood%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-calusa": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22lotdescription%22%3A%5B%22On%20Golf%20Course%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-esplanade-lwr": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Esplanade%20Golf%20%26%20Country%20Club%2C%20Bradenton%2C%20FL%22%2C%22Esplanade%20Golf%20%26%20Country%20Club%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Esplanade%20Golf%20And%20Country%20Club%2C%20Bradenton%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Esplanade%20Golf%20and%20Country%20Club%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-heritage-oaks": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Heritage%20Oaks%20Veranda%205%2C%20Sarasota%2C%20FL%22%2C%22Heritage%20Oaks%20Veranda%204%2C%20Sarasota%2C%20FL%22%2C%22Heritage%20Oaks%20Veranda%208%2C%20Sarasota%2C%20FL%22%2C%22Veranda%208%20At%20Heritage%20Oaks%2C%20Sarasota%2C%20FL%22%2C%22Veranda%205%20At%20Heritage%20Oaks%2C%20Sarasota%2C%20FL%22%2C%22Veranda%203%20At%20Heritage%20Oaks%2C%20Sarasota%2C%20FL%22%2C%22Veranda%202%20At%20Heritage%20Oaks%2C%20Sarasota%2C%20FL%22%2C%22Veranda%204%20At%20Heritage%20Oaks%2C%20Sarasota%2C%20FL%22%2C%22Veranda%207%20At%20Heritage%20Oaks%2C%20Sarasota%2C%20FL%22%2C%22Heritage%20Oaks%20Golf%20%26%20Country%20Club%2C%20Sarasota%2C%20FL%22%2C%22Veranda%201%20At%20Heritage%20Oaks%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-lakewood-national": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Lakewood%20National%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20National%20Golf%20Club%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20National%20Golf%20%26%20Country%20Club%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20National%20Coach%20Homes%20Iii%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20National%20Golf%20Culb%20Ph%20Ii%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20National%20Golf%20Club%20Ph%20I%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20National%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20National%20Ph%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-lakewood-ranch-country-club": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22Lakewood%20Ranch%20Country%20Club%2C%20Bradenton%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Lakewood%20Ranch%20Country%20Club%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20Ranch%20Country%20Club%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%20Country%20Club%20Village%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20Ranch%20Country%20Club%20Muirfield%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20Ranch%20Country%20Club%20Village%20H%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20Ranch%20Country%20Club%20Village%20R%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20Ranch%20Country%20Club%20Village%20I%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20Ranch%20Country%20Club%20Village%20J%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20Ranch%20Country%20Club%20Village%20West%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20Ranch%20Country%20Club%20Village%20Hh%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lakewood%20Ranch%20Country%20Club%20Village%20Q%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%20Country%20Club%20Village%20H%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%20Country%20Club%20Village%20Hh%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-laurel-oak": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22Laurel%20Oaks%2C%20Sarasota%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Laurel%20Oak%20Estates%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-longboat-key-club": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22Longboat%20Key%20Club%2C%20Longboat%20Key%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Longboat%20Key%20Club%20Unit%205%2C%20Longboat%20Key%2C%20FL%22%2C%22L%20Ambiance%20At%20Longboat%20Key%20Club%20Ph%2002%2C%20Longboat%20Key%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-plantation": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Plantation%2C%20Venice%2C%20FL%22%2C%22Clubside%20Villas%20At%20The%20Plantation%2C%20Venice%2C%20FL%22%2C%22Myrtle%20Trace%20At%20The%20Plantation%2C%20Venice%2C%20FL%22%2C%22Terrace%20Homes%20Of%20St.%20Andrews%20Park%20%40%20The%20Plantation%2C%20Venice%2C%20FL%22%2C%22Plantation%20The%2C%20Venice%2C%20FL%22%2C%22St%20Andrews%20Ests%2FPlantation%2C%20Venice%2C%20FL%22%2C%22Villas%2001%20St%20Andrews%20Park%20At%20Plantation%2C%20Venice%2C%20FL%22%2C%22Plantation%20Woods%2C%20Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-ritz-carlton-members-club": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Ritz-Carlton%20Residences%2C%20Sarasota%2C%20FL%22%2C%22Ritz-Carlton%20Residences%2C%20Sarasota%2C%20Sarasota%2C%20FL%22%2C%22Ritz%20Carlton%20Residences%20Sarasota%2C%20Sarasota%2C%20FL%22%2C%22The%20Ritz%20Carlton%20Residences%2C%20Sarasota%2C%20FL%22%2C%22Ritz-Carlton%20Residences%2C%20Sarasota%20Bay%2C%20Sarasota%2C%20FL%22%2C%22Ritz%20Carlton%20Residences%20Quay%20Sarasota%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-the-concession": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22The%20Concession%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-the-founders-club": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22The%20Founders%20Club%2C%20Sarasota%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Founders%20Club%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-the-meadows": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22The%20Meadows%2C%20The%20Meadows%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22The%20Highlands%20-%20The%20Meadows%2C%20Sarasota%2C%20FL%22%2C%22Oakley%20Green%20-%20The%20Highlands%20-%20The%20Meadows%2C%20Sarasota%2C%20FL%22%2C%22Penshurst%20Park%20-%20The%20Highlands%20-%20The%20Meadows%2C%20Sarasota%2C%20FL%22%2C%22Hadfield%20Greene%20-%20The%20Highlands%20-%20The%20Meadows%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-river-wilderness": "https://search.joemillslagle.com/listing?condition=%7B%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22location%22%3A%7B%22subdivision%22%3A%5B%22River%20Wilderness%2C%20Parrish%2C%20FL%22%2C%22River%20Wilderness%20Ph%20I%2C%20Parrish%2C%20FL%22%2C%22River%20Wilderness%20Ph%20I%20Tr%207%2C%20Parrish%2C%20FL%22%2C%22River%20Wilderness%20Ph%20Ii-A%2C%20Parrish%2C%20FL%22%2C%22River%20Wilderness%20Ph%20Ii-B%2C%20Parrish%2C%20FL%22%2C%22River%20Wilderness%20Ph%20Iii%20Sp%20B%2C%20Parrish%2C%20FL%22%2C%22River%20Wilderness%20Ph%20Iii%20Sp%20D-2%2C%20Parrish%2C%20FL%22%2C%22River%20Wilderness%20Ph%20Iii%20Sp%20D-1%20%26%20I%2C%20Parrish%2C%20FL%22%2C%22River%20Wilderness%20Ph%20Iii%20Sp%20E%2C%20F%20%26%20M%2C%20Parrish%2C%20FL%22%2C%22River%20Wilderness%20Ph%20Iii%20Sp%20H-2%2C%20Parrish%2C%20FL%22%2C%22River%20Wilderness%20Ph%20Iii%20Subph%20G-I%2C%20Parrish%2C%20FL%22%2C%22River%20Wilderness%20Ph%20Iii%20Subph%20G-2%2C%20Parrish%2C%20FL%22%2C%22Brookridge%20At%20River%20Wilderness%20Ph%20I%2C%20Parrish%2C%20FL%22%2C%22Cypress%20Glen%20At%20River%20Wilderness%20Ph%20Iv%2C%20Parrish%2C%20FL%22%5D%7D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "rosewood-residences-lido-key": "https://search.joemillslagle.com/listing?condition=%7B%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22location%22%3A%7B%22subdivision%22%3A%5B%22Rosewood%20Residences%20Lido%20Key%2C%20Sarasota%2C%20FL%22%5D%7D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-the-oaks-club": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22The%20Oaks%20Club%2C%20Osprey%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Meridian%20At%20The%20Oaks%20Preserve%2C%20Osprey%2C%20FL%22%2C%22Bishopscourt%20At%20The%20Oaks%20Preserve%2C%20Osprey%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-tpc-prestancia": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22Country%20Club%20of%20Sarasota%20%2F%20TPC%20Prestancia%2C%20Sarasota%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Prestancia%2C%20Sarasota%2C%20FL%22%2C%22Valencia%20At%20Prestancia%2C%20Sarasota%2C%20FL%22%2C%22Palmer%20Club%20At%20Prestancia%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-university-park": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22University%20Park%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22University%20Park%20Country%20Club%2C%20University%20Park%2C%20FL%22%2C%22University%20Park%20Country%20Club%2FHeathfield%2C%20University%20Park%2C%20FL%22%2C%22University%20Park%20Country%20Club%2FAlbemarle%2FAlbemarle%2C%20University%20Park%2C%20FL%22%2C%22University%20Park%20Country%20Club%2C%20Warwick%20Gardens%2C%20University%20Park%2C%20FL%22%2C%22University%20Park%20Country%20Club%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-venice-golf-country-club": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Venice%20Golf%20%26%20Cntry%20Club%2C%20Venice%2C%20FL%22%2C%22Venice%20Golf%20%26%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Venice%20Golf%20%26%20Country%20Club%20Uni%2C%20Venice%2C%20FL%22%2C%22Venice%20Golf%20%26%20Country%20Club%20Unit%202B%2C%20Venice%2C%20FL%22%2C%22Venice%20Golf%20%26%20Country%20Club%20Unit%2002B%2C%20Venice%2C%20FL%22%2C%22Venice%20Golf%20%26%20Cntry%20Club%20Un%20%23I%2C%20Venice%2C%20FL%22%2C%22Venice%20Golf%20%26%20Country%20Club%20Unit%203A3%2C%20Venice%2C%20FL%22%2C%22Venice%20Golf%20%26%20Country%20Club%20Unit%202-B%2C%20Venice%2C%20FL%22%2C%22Venice%20Golf%20%26%20Country%20Club%20Unit%2003A2%20Amd%2C%20Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "golf-wellen-park-golf-country-club": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Wellen%20Park%20Golf%20%26%20Cc%2C%20Bradenton%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20And%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%20Phase%202%2C%20Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "gracewater-at-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Gracewater%20At%20Sarasota%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "grand-palm-venice": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Grand%20Palm%2C%20Venice%2C%20FL%22%2C%22Grand%20Palm%20Ph%203A%2C%20Venice%2C%20FL%22%2C%22Grand%20Palm%20Ph%203Aa%2C%20Venice%2C%20FL%22%2C%22Grand%20Palm%20Ph%202C%2C%20Venice%2C%20FL%22%2C%22Grand%20Palm%20Ph%201C%2C%20Venice%2C%20FL%22%2C%22Grand%20Palm%20Ph%201A%2C%20Venice%2C%20FL%22%2C%22Grand%20Palm%20Ph%201B%2C%20Venice%2C%20FL%22%2C%22Grand%20Palm%20Ph%202Ab%20%26%202Ac%2C%20Venice%2C%20FL%22%2C%22Grand%20Palm%20Ph%201A%20A%2C%20Venice%2C%20FL%22%2C%22Grand%20Palm%20By%20Neal%20Communities%2C%20Venice%2C%20FL%22%2C%22Grand%20Palm%20Ph%203B%2C%20Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "grand-park-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Grand%20Park%2C%20Sarasota%2C%20FL%22%2C%22Grand%20Park%20Ph%20I%2C%20Sarasota%2C%20FL%22%2C%22Grand%20Park%20Ph%202%2C%20Sarasota%2C%20FL%22%2C%22Grand%20Park%20Phase%202%2C%20Sarasota%2C%20FL%22%2C%22Grand%20Park%20Ph%201%2C%20Sarasota%2C%20FL%22%2C%22Grand%20Park%20Phase%203%2C%20Sarasota%2C%20FL%22%2C%22Grand%20Park%20Phase%203A%20%26%203B%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "grandura-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Grandura%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "hampton-lakes-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Hampton%20Lakes%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "hawkstone-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Hawkstone%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "hillwood-preserve-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Hillwood%20Preserve%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "homes-by-towne-sarasota-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "homes-by-westbay-sarasota-manatee": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "inspiration-at-watercolor-place-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Watercolor%20Place%2C%20Bradenton%2C%20FL%22%2C%22Watercolor%20Place%20Condo%2C%20Bradenton%2C%20FL%22%2C%22Watercolor%20Place%20I%2C%20Bradenton%2C%20FL%22%2C%22Watercolor%20Place%20Ph%20Ii%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "john-cannon-homes-sarasota-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "kb-home-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "kingfisher-estates-at-waterside-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "kolter-homes-cresswind-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "lake-club-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22neighborhood%22%3A%5B%22The%20Lake%20Club%2C%20Bradenton%2C%20FL%22%5D%2C%22subdivision%22%3A%5B%22Lake%20Club%2C%20Lakewood%20Ranch%2C%20FL%22%2C%22Lake%20Club%20-%20Genoa%2C%20Bradenton%2C%20FL%22%2C%22Lake%20Club%20Ph%20I%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "lakeview-crossing-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Lakeview%20Crossing%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "lakewood-ranch-55-plus": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22adultcommunity%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "leasebacks": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%2C%22price%22%3A%221000000%2C%22%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "lee-wetherington-homes-sarasota-manatee": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "legacy-groves-nokomis": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Legacy%20Groves%2C%20Nokomis%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "legacy-preserve-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Legacy%20Preserve%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "legends-bay-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Legends%20Bay%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "legends-cove-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Legends%20Cove%2C%20Bradenton%2C%20FL%22%2C%22Legends%20Cove%20Ph%201%20A%20Condo%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "lennar-sarasota-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "longleaf-at-grand-park-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Longleaf%20At%20Grand%20Park%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "longmeadow-at-north-river-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "luxury": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%2C%22county%22%3A%5B%22Charlotte%2C%20FL%22%2C%22Hillsborough%2C%20FL%22%2C%22Pinellas%2C%20FL%22%2C%22Pasco%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22price%22%3A%221000000%2C%22%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "mattamy-homes-parrish-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "medallion-home-bradenton-parrish-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "mi-homes-sarasota-manatee": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "monarch-acres-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Monarch%20Acres%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "monterey-at-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "neal-communities-sarasota-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "neal-signature-homes-lakewood-ranch-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "new-construction": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "new-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "new-sarasota-manatee": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "oakfield-lakes-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Oakfield%20Lakes%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "oakfield-trails-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Oakfield%20Trails%20West%2C%20Parrish%2C%20FL%22%2C%22Oakfield%20Trails%2C%20Parrish%2C%20FL%22%2C%22Oakfield%20Trails%20Ph%20Ivb%2C%20Parrish%2C%20FL%22%2C%22Oakfield%20Trails%20Phase%20I%2C%20Parrish%2C%20FL%22%2C%22Oakfield%20Trails%20Ph%20Iiia%2C%20Iiib%20And%20Iiic%3B%20Lot%20436%3B%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "oasis-at-longwood-run-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Oasis%20At%20Longwood%20Run%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "palm-grove-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "perry-homes-sarasota-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "prosperity-lakes-active-adult-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Prosperity%20Lakes%20-%20Active%20Adult%2C%20Parrish%2C%20FL%22%2C%22Prosperity%20Lakes%20Active%20Adult%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "prosperity-lakes-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Prosperity%20Lakes%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "pulte-del-webb-divosta-sarasota-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "reagan-landing-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%224556%3B%20Reagan%20Landing%20---%20Prelim%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "reflection-villas-at-watercolor-place-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Watercolor%20Place%2C%20Bradenton%2C%20FL%22%2C%22Watercolor%20Place%20Condo%2C%20Bradenton%2C%20FL%22%2C%22Watercolor%20Place%20I%2C%20Bradenton%2C%20FL%22%2C%22Watercolor%20Place%20Ph%20Ii%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "resort-style": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%2C%22Sarasota%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Nokomis%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22price%22%3A%221000000%2C%22%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "river-preserve-estates-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22River%20Preserve%20Estates%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "riversong-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Riversong%20Ph%20I%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "ryan-homes-bradenton-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "rye-crossing-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Rye%20Crossing%2C%20Bradenton%2C%20FL%22%2C%22Rye%20Crossing%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "rye-ranch-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Rye%20Ranch%2C%20Parrish%2C%20FL%22%2C%22Rye%20Ranch%20Ph%20Ia1%20%26%20Ia2%2C%20Parrish%2C%20FL%22%2C%22Rye%20Ranch%20Ph%201A-1%2C%20Parrish%2C%20FL%22%2C%22Rye%20Ranch%20Ph%20Ia-1%20%26%20Ia-2%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "sageleaf-at-grand-park-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Sageleaf%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "sam-rodgers-homes-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "sanctuary-cove-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Sanctuary%20Cove%2C%20Palmetto%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "sandpiper-pointe": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Sandpiper%20Pointe%2C%20Englewood%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "seaflower-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Seaflower%2C%20Bradenton%2C%20FL%22%2C%22Seaflower%20Ph%20I%20Sub%20Ia%20%26%20Ib-1%2C%20Bradenton%2C%20FL%22%2C%22Seaflower%20Ph%20I%20Subph%20Ia%20And%20Ib-1%20Pb82%2F60%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "seaire-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Seaire%20-%20Parrish%20Lakes%2C%20Parrish%2C%20FL%22%2C%22Seaire%20-%20Parrish%20Lakes%20Ph%20Iiig%2C%20Parrish%2C%20FL%22%2C%22Seaire%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "shellstone-at-waterside-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Shellstone%20At%20Waterside%2C%20Sarasota%2C%20FL%22%2C%22Shellstone%20At%20Waterside%20Phases%201A%20%26%201C%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "simplydwell-homes-parrish-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%2C%22Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "soleta-golf-club-myakka-city": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Myakka%20City%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "star-farms-at-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Star%20Farms%2C%20Bradenton%2C%20FL%22%2C%22Star%20Farms%2C%20Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "stillwater-at-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "stock-luxury-homes-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "stonebridge-iii-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "talon-preserve-nokomis": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Talon%20Preserve%2C%20Nokomis%2C%20FL%22%2C%22Talon%20Preserve%20Ph%204%2C%20Nokomis%2C%20FL%22%2C%22Talon%20Preserve%20Ph%206%2C%20Nokomis%2C%20FL%22%2C%22Talon%20Preserve%20Ph%205B%2C%20Nokomis%2C%20FL%22%2C%22Talon%20Preserve%20Ph%202A%20%26%202B%2C%20Nokomis%2C%20FL%22%2C%22Talon%20Preserve%20Phs%203B%20%26%203C%2C%20Nokomis%2C%20FL%22%2C%22Talon%20Preserve%20On%20Palmer%20Ranch%2C%20Nokomis%2C%20FL%22%2C%22Talon%20Preserve%20Ph%201A%201B%20%26%201C%2C%20Nokomis%2C%20FL%22%2C%22Talon%20Preserve%20Ph%201A%20Tb%20%26%201C%2C%20Nokomis%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "taylor-morrison-sarasota-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "the-forest-at-hi-hat-ranch-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Forest%20At%20The%20Hi%20Hat%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "the-gardens-at-bay-street-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "the-islands-on-the-manatee-river-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "the-isles-at-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Isles%20At%20Lakewood%20Ranch%2C%20Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "the-laurels-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "the-towns-at-firethorn-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Firethorn%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "the-towns-at-skye-ranch-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22The%20Towns%20At%20Skye%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "the-towns-at-tiburon-nokomis": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Towns%20At%20Tiburon%2C%20Nokomis%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "the-willows-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "tiburon-nokomis": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Tiburon%2C%20Nokomis%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "tideline-bradenton": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Tideline%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "toll-brothers-sarasota-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "vicenza-north-venice": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Vicenza%2C%20Nokomis%2C%20FL%22%2C%22Vicenza%20Phase%202%2C%20Nokomis%2C%20FL%22%2C%22Vicenza%20Ph%202%2C%20Nokomis%2C%20FL%22%2C%22Vicenza%20Ph%201%2C%20Nokomis%2C%20FL%22%2C%22Vicenza%20Ph%202%2C%20North%20Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "vistera-of-venice": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Vistera%20Of%20Venice%2C%20Nokomis%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "waterbury-park-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Waterbury%20Park%20At%20Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "waterfront": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22waterfronty%2Fn%22%3A%5B%22Yes%22%5D%2C%22price%22%3A%221000000%2C%22%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Antigua%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Oakbend%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20G%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Sunstone%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Antigua%20In%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20And%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%20Phase%202%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phase%202A%2C%20Venice%2C%20FL%22%2C%22Palmera%2FWellen%20Park%20Ph%201A%201B%201C%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%201D%2C%20Venice%2C%20FL%22%2C%223502%20-%20Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Brightmore%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Pt%20Ph%201A-%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Park%20Ph%201A-1C%2C%20Venice%2C%20FL%22%2C%22Everly%2C%20Venice%2C%20FL%22%2C%22Lakespur%2C%20Venice%2C%20FL%22%2C%22Lakespur%2FWellen%20Park%20Ph%203%2C%20Venice%2C%20FL%22%2C%22Sunstone%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Phase%202%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Ph%201A%20%26%201B%2C%20Venice%2C%20FL%22%2C%22Esplanade%20At%20Wellen%20Park%2C%20Englewood%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-ashcombe": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Antigua%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Oakbend%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20G%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Sunstone%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Antigua%20In%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20And%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%20Phase%202%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phase%202A%2C%20Venice%2C%20FL%22%2C%22Palmera%2FWellen%20Park%20Ph%201A%201B%201C%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%201D%2C%20Venice%2C%20FL%22%2C%223502%20-%20Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Brightmore%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Pt%20Ph%201A-%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Park%20Ph%201A-1C%2C%20Venice%2C%20FL%22%2C%22Everly%2C%20Venice%2C%20FL%22%2C%22Lakespur%2C%20Venice%2C%20FL%22%2C%22Lakespur%2FWellen%20Park%20Ph%203%2C%20Venice%2C%20FL%22%2C%22Sunstone%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Phase%202%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Ph%201A%20%26%201B%2C%20Venice%2C%20FL%22%2C%22Esplanade%20At%20Wellen%20Park%2C%20Englewood%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-boca-royale": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Boca%20Royale%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20Unit%2010%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20Ph%201%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20Un%2013%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20Ph%201%20Un%2014%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20Un%2012%20Ph%202%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20Ph%202%20%26%203%2C%20Englewood%2C%20FL%22%2C%22Boca%20Royale%20East%20Unit%2020%2C%20Englewood%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-brightmore": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Brightmore%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Pt%20Ph%201A-%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Park%20Ph%201A-1C%2C%20Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-edgewater": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Antigua%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Oakbend%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20G%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Sunstone%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Antigua%20In%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20And%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%20Phase%202%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phase%202A%2C%20Venice%2C%20FL%22%2C%22Palmera%2FWellen%20Park%20Ph%201A%201B%201C%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%201D%2C%20Venice%2C%20FL%22%2C%223502%20-%20Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Brightmore%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Pt%20Ph%201A-%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Park%20Ph%201A-1C%2C%20Venice%2C%20FL%22%2C%22Everly%2C%20Venice%2C%20FL%22%2C%22Lakespur%2C%20Venice%2C%20FL%22%2C%22Lakespur%2FWellen%20Park%20Ph%203%2C%20Venice%2C%20FL%22%2C%22Sunstone%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Phase%202%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Ph%201A%20%26%201B%2C%20Venice%2C%20FL%22%2C%22Esplanade%20At%20Wellen%20Park%2C%20Englewood%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-esplanade": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Esplanade%20At%20Wellen%20Park%2C%20Englewood%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-esplanade-condos": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Esplanade%20At%20Wellen%20Park%2C%20Englewood%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-everly": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Everly%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%2C%20Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-golf-country-club": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Wellen%20Park%20Golf%20%26%20Cc%2C%20Bradenton%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20And%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%20Phase%202%2C%20Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-lakespur": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Lakespur%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%2C%20Venice%2C%20FL%22%2C%22Lakespur%2FWellen%20Park%20Ph%203%2C%20Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-madera": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Antigua%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Oakbend%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20G%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Sunstone%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Antigua%20In%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20And%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%20Phase%202%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phase%202A%2C%20Venice%2C%20FL%22%2C%22Palmera%2FWellen%20Park%20Ph%201A%201B%201C%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%201D%2C%20Venice%2C%20FL%22%2C%223502%20-%20Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Brightmore%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Pt%20Ph%201A-%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Park%20Ph%201A-1C%2C%20Venice%2C%20FL%22%2C%22Everly%2C%20Venice%2C%20FL%22%2C%22Lakespur%2C%20Venice%2C%20FL%22%2C%22Lakespur%2FWellen%20Park%20Ph%203%2C%20Venice%2C%20FL%22%2C%22Sunstone%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Phase%202%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Ph%201A%20%26%201B%2C%20Venice%2C%20FL%22%2C%22Esplanade%20At%20Wellen%20Park%2C%20Englewood%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-oakbend": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Oakbend%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-palmera": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Palmera%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phase%202A%2C%20Venice%2C%20FL%22%2C%22Palmera%2FWellen%20Park%20Ph%201A%201B%201C%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%201D%2C%20Venice%2C%20FL%22%2C%223502%20-%20Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%2C%20Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-sunstone": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Sunstone%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Sunstone%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Phase%202%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Ph%201A%20%26%201B%2C%20Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-sunstone-lakeside": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Sunstone%20Lakeside%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wellen-park-westlake": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Antigua%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%2FWellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Oakbend%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20G%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Sunstone%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Everly%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Antigua%20In%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Lakespur%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Cc%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20And%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%2C%20Venice%2C%20FL%22%2C%22Wellen%20Park%20Golf%20%26%20Country%20Club%20Phase%202%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phase%202A%2C%20Venice%2C%20FL%22%2C%22Palmera%2FWellen%20Park%20Ph%201A%201B%201C%2C%20Venice%2C%20FL%22%2C%22Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%201D%2C%20Venice%2C%20FL%22%2C%223502%20-%20Palmera%20At%20Wellen%20Park%20Phases%201A%2C%201B%2C%201C%20%26%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Lakeside%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Brightmore%20At%20Wellen%20Park%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Pt%20Ph%201A-%2C%20Venice%2C%20FL%22%2C%22Brightmore%2FWellen%20Park%20Ph%201A-1C%2C%20Venice%2C%20FL%22%2C%22Everly%2C%20Venice%2C%20FL%22%2C%22Lakespur%2C%20Venice%2C%20FL%22%2C%22Lakespur%2FWellen%20Park%20Ph%203%2C%20Venice%2C%20FL%22%2C%22Sunstone%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Phase%202%2C%20Venice%2C%20FL%22%2C%22Sunstone%20Village%20F5%20Ph%201A%20%26%201B%2C%20Venice%2C%20FL%22%2C%22Esplanade%20At%20Wellen%20Park%2C%20Englewood%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wild-blue-at-waterside-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Wild%20Blue%20At%20Waterside%2C%20Sarasota%2C%20FL%22%2C%22Wild%20Blue%20At%20Waterside%20Phase%202B%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wildleaf-at-north-river-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "william-ryan-homes-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "windward-lakewood-ranch": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Lakewood%20Ranch%2C%20FL%22%5D%2C%22neighborhood%22%3A%5B%22Lakewood%20Ranch%2C%20Bradenton%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22newconstructiony%2Fn%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "windwater-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Windwater%2C%20Parrish%2C%20FL%22%2C%22Windwater%20Ph%20Ia%20%26%20Ib%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "woodland-preserve-parrish": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22subdivision%22%3A%5B%22Woodland%20Preserve%2C%20Parrish%2C%20FL%22%2C%22Woodland%20Preserve%20Ph%20I-A%2C%20Parrish%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "price-1000000-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22price%22%3A%221000000%2C%22%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "price-2000000-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22price%22%3A%222000000%2C%22%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "price-5000000-sarasota": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22price%22%3A%225000000%2C%22%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wf-gulf-all": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%2C%22North%20Port%2C%20FL%22%2C%22Port%20Charlotte%2C%20FL%22%2C%22Punta%20Gorda%2C%20FL%22%2C%22Rotonda%20West%2C%20FL%22%2C%22Placida%2C%20FL%22%2C%22Boca%20Grande%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22waterfront%22%3A%5B%22Gulf%2FOcean%22%2C%22Beach%20Front%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wf-bay-all": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%2C%22North%20Port%2C%20FL%22%2C%22Port%20Charlotte%2C%20FL%22%2C%22Punta%20Gorda%2C%20FL%22%2C%22Rotonda%20West%2C%20FL%22%2C%22Placida%2C%20FL%22%2C%22Boca%20Grande%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22waterfront%22%3A%5B%22Bay%22%2C%22Bay%2FHarbor%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wf-intracoastal-all": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%2C%22North%20Port%2C%20FL%22%2C%22Port%20Charlotte%2C%20FL%22%2C%22Punta%20Gorda%2C%20FL%22%2C%22Rotonda%20West%2C%20FL%22%2C%22Placida%2C%20FL%22%2C%22Boca%20Grande%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22waterfront%22%3A%5B%22Intracoastal%20Waterway%22%2C%22Intracoastal%20Access%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wf-canal-all": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%2C%22North%20Port%2C%20FL%22%2C%22Port%20Charlotte%2C%20FL%22%2C%22Punta%20Gorda%2C%20FL%22%2C%22Rotonda%20West%2C%20FL%22%2C%22Placida%2C%20FL%22%2C%22Boca%20Grande%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22waterfront%22%3A%5B%22Canal%20-%20Saltwater%22%2C%22Salt%20Water%20Canal%22%2C%22Canal%22%2C%22Canal%20Front%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wf-lake-all": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%2C%22North%20Port%2C%20FL%22%2C%22Port%20Charlotte%2C%20FL%22%2C%22Punta%20Gorda%2C%20FL%22%2C%22Rotonda%20West%2C%20FL%22%2C%22Placida%2C%20FL%22%2C%22Boca%20Grande%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22waterfront%22%3A%5B%22Lake%22%2C%22Lakefront%22%2C%22Lake%20Front%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wf-gulf-bocagrande": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Boca%20Grande%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22waterfront%22%3A%5B%22Gulf%2FOcean%22%2C%22Beach%20Front%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "kw-dock-all": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%2C%22North%20Port%2C%20FL%22%2C%22Port%20Charlotte%2C%20FL%22%2C%22Punta%20Gorda%2C%20FL%22%2C%22Rotonda%20West%2C%20FL%22%2C%22Placida%2C%20FL%22%2C%22Boca%20Grande%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22keyword%22%3A%5B%22dock%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "kw-dock-waterfront-all": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%2C%22North%20Port%2C%20FL%22%2C%22Port%20Charlotte%2C%20FL%22%2C%22Punta%20Gorda%2C%20FL%22%2C%22Rotonda%20West%2C%20FL%22%2C%22Placida%2C%20FL%22%2C%22Boca%20Grande%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22waterfronty%2Fn%22%3A%5B%22Yes%22%5D%2C%22keyword%22%3A%5B%22dock%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "kw-boatlift-all": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%2C%22North%20Port%2C%20FL%22%2C%22Port%20Charlotte%2C%20FL%22%2C%22Punta%20Gorda%2C%20FL%22%2C%22Rotonda%20West%2C%20FL%22%2C%22Placida%2C%20FL%22%2C%22Boca%20Grande%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22keyword%22%3A%5B%22boat%20lift%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "kw-nobridge-all": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%2C%22North%20Port%2C%20FL%22%2C%22Port%20Charlotte%2C%20FL%22%2C%22Punta%20Gorda%2C%20FL%22%2C%22Rotonda%20West%2C%20FL%22%2C%22Placida%2C%20FL%22%2C%22Boca%20Grande%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22keyword%22%3A%5B%22no%20bridge%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "water-access-all": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Sarasota%2C%20FL%22%2C%22Siesta%20Key%2C%20FL%22%2C%22Longboat%20Key%2C%20FL%22%2C%22Lakewood%20Ranch%2C%20FL%22%2C%22Bradenton%2C%20FL%22%2C%22Parrish%2C%20FL%22%2C%22Venice%2C%20FL%22%2C%22Nokomis%2C%20FL%22%2C%22Osprey%2C%20FL%22%2C%22Englewood%2C%20FL%22%2C%22Anna%20Maria%2C%20FL%22%2C%22Holmes%20Beach%2C%20FL%22%2C%22Bradenton%20Beach%2C%20FL%22%2C%22University%20Park%2C%20FL%22%2C%22Palmetto%2C%20FL%22%2C%22Ellenton%2C%20FL%22%2C%22Myakka%20City%2C%20FL%22%2C%22Duette%2C%20FL%22%2C%22North%20Port%2C%20FL%22%2C%22Port%20Charlotte%2C%20FL%22%2C%22Punta%20Gorda%2C%20FL%22%2C%22Rotonda%20West%2C%20FL%22%2C%22Placida%2C%20FL%22%2C%22Boca%20Grande%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22wateraccess%22%3A%5B%22Yes%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wf-canal-puntagorda": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Punta%20Gorda%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22waterfront%22%3A%5B%22Canal%22%2C%22Canal%20Front%22%2C%22Canal%20-%20Saltwater%22%2C%22Salt%20Water%20Canal%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1",
    "wf-canal-portcharlotte": "https://search.joemillslagle.com/listing?condition=%7B%22location%22%3A%7B%22city%22%3A%5B%22Port%20Charlotte%2C%20FL%22%5D%7D%2C%22listingstatus%22%3A%5B%22Active%22%5D%2C%22purchasetype%22%3A%5B%22For%20Sale%22%5D%2C%22waterfront%22%3A%5B%22Canal%22%2C%22Canal%20Front%22%2C%22Canal%20-%20Saltwater%22%2C%22Salt%20Water%20Canal%22%5D%7D&uiConfig=%7B%7D&zoom=11&page=1"
  },
  "params": {},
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
    "/blackburn-point-bridge-casey-key-osprey/": {
      "key": "area-casey-key",
      "kind": "area"
    },
    "/the-well-sarasota-south-palm-condos/": {
      "key": "condo-1m",
      "kind": "community"
    },
    "/blog/cortez-marina-seafood-shack-surplus/": {
      "key": "area-anna-maria-island",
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
    "/river-wilderness-golf-and-country-club-parrish-homes/": {
      "key": "golf-river-wilderness",
      "kind": "golf"
    },
    "/rosewood-residences-lido-key-condos/": {
      "key": "rosewood-residences-lido-key",
      "kind": "community"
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
