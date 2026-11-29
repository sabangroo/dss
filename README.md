# Division of Soil Science — SKUAST-Kashmir website

A static website made of plain HTML, CSS and JS. It needs no framework and no build step to view.

## View it
Open `index.html` in a browser, or run a local server from this folder:

```
python -m http.server 5510
```
Then open http://localhost:5510.

## Structure
```
index.html                 Home page
about/ people/ academics/ research/ extension/ innovation/ facilities/
                           One folder per menu tab; index.html is the tab's landing page
people/faculty/            One profile page per faculty member (generated)
assets/css/style.css       All styles (colours are set in :root at the top)
assets/js/site.js          Hover panels, mobile menu, search, carousel
assets/img/                Logos, placeholder avatar, gallery/ (images from the review presentations)
tools/build.mjs            Menu, header and footer, shared by every page
tools/data.mjs             Faculty, laboratories, services and fee schedule data
tools/scholar.json         Recent publications captured from Google Scholar profiles
tools/publications.json    Recent publications from OpenAlex (used where Scholar has none)
tools/generate.mjs         Builds the generated pages from the data files
```

## Editing
- **Most pages:** edit the HTML between `<main>` and `</main>` in that page's file.
- **Generated pages:** edit `tools/data.mjs`, then run `node tools/generate.mjs`. Don't edit these pages'
  HTML directly, because the next run overwrites them:
  - `people/faculty.html` and every page in `people/faculty/`
  - `facilities/index.html`, `laboratories.html`, `lab-services.html`, `sample-submission.html`, `fee-schedule.html`, `soil-information-system.html`
  - `research/projects.html` and `research/publications.html`
- **Faculty photos:** put the image in `assets/img/faculty/` (create the folder), set `photo: "file.jpg"` for that
  person in `tools/data.mjs`, and run the generator.
- **Fees:** fill in the last value of each row in `FEES` in `tools/data.mjs` (for example `"₹ 300"`) and run the generator.
- **Menu, header, footer, contact details:** edit `NAV` / `SITE` in `tools/build.mjs`, then run
  `node tools/build.mjs`. This rewrites the marked `@head`, `@header` and `@footer` blocks in every page.
  Don't edit those blocks by hand. `generate.mjs` runs this step too.

## Before going live: replace or confirm
- Faculty specializations marked `TODO` in `tools/data.mjs` were inferred from the review presentations.
- Faculty photos, emails and phone numbers. Profiles without an email show the Division office.
- No Google Scholar profile found yet for Dr. Uzma Bashir. Her page links to a Scholar search instead.
- Fee schedule amounts (currently "—").
- Staff, student, affiliate and emeritus pages, news, events and other sample content.
- Stock photos come from Unsplash and load from the web. Swap them for real photos of the Division.
