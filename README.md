# Hedrad Multi-Page Website Prototype

A responsive static multi-page prototype for **Hedrad** (Structural Integrated Panels Pvt. Ltd., Bengaluru), populated with content, imagery, icons, embedded project videos, and brochure assets from [hedrad.in](https://hedrad.in/).

## Pages
- `index.html` — Home (hero slider, *The Power to Build*, products, EcoWasp summary, project highlights, process)
- `solutions.html` — Housing, ReadyComb (Airpad), CustomComb & Industrial Packaging
- `technology.html` — EcoWasp technology, material testing & resilience, panel variants, Bison Board specs, joinery
- `projects.html` — Built projects gallery (7 projects) & embedded YouTube walkthroughs
- `about.html` — Innovation Gene, Hedrad Ethos, Team, CSR Airpad initiative & Partners
- `faq.html` — 13-question interactive FAQ accordion
- `downloads.html` — `HEDRAD-Flyer.pdf` download & brochure preview
- `contact.html` — Contact details, demo enquiry form & Domlur office map
- `stool.html` — Honeycomb foldable stool concept page

## Run locally
Open `index.html` directly in a browser, or run a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Notes before publishing
- The enquiry form is a front-end demo only and is not connected to an email or CRM backend.
- `assets/images/usp-honeycomb-studio.jpg` is a custom AI-generated studio cutaway image replacing the low-resolution collage from `hedrad.in`.
- `assets/pdf/new_pdf/HEDRAD.pdf` returned 404 on `hedrad.in`, so `downloads.html` currently provides the `HEDRAD.png` cover preview with an email request link.
- `hedrad.in` does not have dedicated Honeycomb Stool photography, pricing, or specs; confirm those before publishing `stool.html`.
- Verify all technical specs, phone numbers, email addresses, and media licensing with Hedrad prior to live deployment.
