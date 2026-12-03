# Lead capture (joemillslagle.com)

`leadform_wire.py` adds the lead captures to the generated site: the /whats-my-sarasota-home-worth/ page, the relay-posting new-listing and off-market alert form (replacing the old text-Joe form on area pages, added to the end of blog, reviews and home pages), nav/footer/home links, `css/leadform.css`, `js/jm-leadform.js`, a sitemap entry.

`build_pages.py` regenerates the pages and would drop these edits, so after running it, run:

    python3 leadform/leadform_wire.py

(from the repo root; idempotent). Forms post to https://joemillslagle-leads.netlify.app/.netlify/functions/lead, which creates the lead in Follow Up Boss with tags `Home valuation` / `Listing alerts` + `joemillslagle.com`. The existing leaseback form (/leasebacks/#listings, `js/lead-form.js`) is untouched.
