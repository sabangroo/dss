// =============================================================
//  Shared layout builder — Division of Soil Science, SKUAST-K
// -------------------------------------------------------------
//  Every page keeps its own content. This script refreshes the
//  shared parts (head links, header + mega-menu, footer) that sit
//  between these markers in each .html file:
//     <!-- @head -->   ... <!-- /@head -->
//     <!-- @header --> ... <!-- /@header -->
//     <!-- @footer --> ... <!-- /@footer -->
//
//  To change the menu, edit NAV below and run:
//     node tools/build.mjs
// =============================================================
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const IMG = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const SITE = {
  name: "Division of Soil Science",
  university: "Sher-e-Kashmir University of Agricultural Sciences & Technology of Kashmir",
  short: "SKUAST-Kashmir",
  address: ["Division of Soil Science", "SKUAST-Kashmir, Shalimar Campus", "Srinagar, Jammu & Kashmir – 190025"],
  phone: "+91-7006851971",
  email: "sshod@skuastkashmir.ac.in",
};

// ---- Main navigation (tabs + hover panels) ------------------
export const NAV = [
  { key: "home", label: "Home", href: "index.html" },
  {
    key: "about", label: "About", href: "about/index.html",
    intro: "Who we are, where we are and what drives our work on the soils of Kashmir.",
    feature: { img: "photo-1623612175509-30e97f5aa195", title: "Welcome to the Division", text: "A message from the Head of the Division.", href: "about/welcome-message.html" },
    links: [
      ["Welcome Message", "about/welcome-message.html", "A note from the Head of the Division."],
      ["Location", "about/location.html", "Find us on the Shalimar campus, Srinagar."],
      ["Contacts", "about/contacts.html", "Phone, email and office directory."],
      ["News", "about/news.html", "Latest happenings in the Division."],
      ["Publications", "about/publications.html", "Books, bulletins and newsletters."],
      ["Alumni", "about/alumni.html", "Stay connected with the Division."],
      ["Jobs and Assistantships", "about/jobs.html", "Open positions, JRF/SRF and fellowships."],
      ["Mission", "about/mission.html", "Our vision, mission and mandate."],
      ["History", "about/history.html", "Our journey since the founding of SKUAST-K."],
      ["Seminars", "academics/seminars.html", "Departmental and invited seminars."],
    ],
  },
  {
    key: "people", label: "People", href: "people/index.html",
    intro: "Meet the faculty, scientists, staff and students who make up the Division.",
    feature: { img: "photo-1642952273588-ed6fa28870ac", title: "Our Faculty", text: "Expertise across soil fertility, chemistry, pedology and geoinformatics.", href: "people/faculty.html" },
    links: [
      ["Faculty", "people/faculty.html", "Teaching and research faculty."],
      ["Staff", "people/staff.html", "Technical and administrative staff."],
      ["Postdoctoral Associates", "people/postdocs.html", "Early-career researchers."],
      ["Graduate Students", "people/graduate-students.html", "M.Sc. and Ph.D. scholars."],
      ["Affiliate/Courtesy Faculty", "people/affiliate-faculty.html", "Faculty from partner divisions."],
      ["Visiting Professors, Scholars, Scientists", "people/visiting-scholars.html", "Guests of the Division."],
      ["Emeritus Faculty", "people/emeritus.html", "Retired faculty who shaped the Division."],
    ],
  },
  {
    key: "academics", label: "Academics", href: "academics/index.html",
    intro: "Undergraduate teaching and M.Sc./Ph.D. programmes in Soil Science.",
    feature: { img: "photo-1758270704262-ecc82b23dc37", title: "Graduate Studies", text: "M.Sc. and Ph.D. in Soil Science — admissions, courses and research.", href: "academics/graduate-studies.html" },
    links: [
      ["On-Campus Undergraduate Courses", "academics/undergraduate-courses.html", "Soil science courses in B.Sc. programmes."],
      ["On-Campus Graduate Courses", "academics/graduate-courses.html", "M.Sc. and Ph.D. course catalogue."],
      ["Graduate Studies", "academics/graduate-studies.html", "Admission, requirements and advising."],
      ["Undergraduate Studies", "academics/undergraduate-studies.html", "Soil science for B.Sc. students."],
      ["Graduate Certificates", "academics/graduate-certificates.html", "Short certificate programmes."],
      ["Funding Opportunities", "academics/funding.html", "Fellowships and scholarships."],
      ["Academic Forms", "academics/forms.html", "Downloadable academic forms."],
      ["Student Resources", "academics/student-resources.html", "Library, software and support."],
      ["Seminars", "academics/seminars.html", "Seminar schedule and guidelines."],
      ["Research Forum", "research/research-forum.html", "Student research presentations."],
      ["Experiential Learning Laboratory", "academics/experiential-learning-lab.html", "Hands-on learning units."],
    ],
  },
  {
    key: "research", label: "Research", href: "research/index.html",
    intro: "Solving soil, water and nutrient challenges of temperate Himalayan agriculture.",
    feature: { img: "photo-1630959305790-4c956ce6c0b6", title: "Program Areas", text: "Six thematic areas that frame our research.", href: "research/program-areas.html" },
    links: [
      ["Program Areas", "research/program-areas.html", "Our thematic research areas."],
      ["Research", "research/projects.html", "Ongoing and completed projects."],
      ["Research Forum", "research/research-forum.html", "Annual student research forum."],
      ["Research Publications", "research/publications.html", "Peer-reviewed research output."],
      ["Seminars", "academics/seminars.html", "Research seminars and talks."],
    ],
  },
  {
    key: "extension", label: "Extension", href: "extension/index.html",
    intro: "Taking soil science to farmers' fields across the Kashmir valley.",
    feature: { img: "photo-1620901433789-1d2f85a93653", title: "Soil Testing Lab", text: "Soil and water testing with Soil Health Card advisories.", href: "extension/soil-testing-lab.html" },
    links: [
      ["Extension Soil Testing Lab", "extension/soil-testing-lab.html", "Soil and water testing services."],
      ["Nutrient Management", "extension/nutrient-management.html", "Balanced and integrated nutrition."],
      ["Water Quality and Agriculture", "extension/water-quality.html", "Irrigation water quality."],
      ["Extension Publications / PoP", "extension/publications.html", "Package of Practices and leaflets."],
      ["Events", "extension/events.html", "Field days, camps and melas."],
      ["Short Courses and Trainings", "extension/trainings.html", "Capacity building programmes."],
    ],
  },
  {
    key: "innovation", label: "Innovation", href: "innovation/index.html",
    intro: "Technologies, digital tools and partnerships that turn research into impact.",
    feature: { img: "photo-1713952160156-bb59cac789a9", title: "Digital Tools", text: "Geospatial soil information and decision-support tools.", href: "innovation/digital-tools.html" },
    links: [
      ["Technologies Developed", "innovation/technologies.html", "Farmer-ready technologies."],
      ["Patents & Copyrights", "innovation/patents.html", "Intellectual property."],
      ["Digital Tools & Apps", "innovation/digital-tools.html", "Maps, apps and decision support."],
      ["Startups & Agri-Entrepreneurship", "innovation/startups.html", "Incubation and skilling."],
      ["Collaborations & MoUs", "innovation/collaborations.html", "National and international partners."],
    ],
  },
  {
    key: "facilities", label: "Facilities", href: "facilities/index.html",
    intro: "Laboratories, geospatial infrastructure and the soil museum.",
    feature: { img: "photo-1446776811953-b23d57bd21aa", title: "RS & GL Lab", text: "Remote Sensing & Geoinformatics Laboratory.", href: "facilities/rs-gl-lab.html" },
    links: [
      ["Laboratories", "facilities/laboratories.html", "10 laboratories and 42+ instruments."],
      ["Analytical Services", "facilities/lab-services.html", "Soil, plant, water, food and mineral testing."],
      ["Sample Submission", "facilities/sample-submission.html", "Sampling guidelines and submission form."],
      ["Fee Schedule", "facilities/fee-schedule.html", "Test packages, turnaround and fees."],
      ["Remote Sensing & Geoinformatics Lab", "facilities/rs-gl-lab.html", "Geospatial analysis and soil mapping."],
      ["Soil Information System", "facilities/soil-information-system.html", "Online soil and land resource maps of J&K."],
      ["Soil Museum", "facilities/soil-museum.html", "Soil monoliths of J&K."],
    ],
  },
];

const chev = `<svg class="chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`;

export function header(r, active) {
  const items = NAV.map((n) => {
    const isActive = n.key === active ? " active" : "";
    if (!n.links) {
      return `<li class="nav-item${isActive}"><div class="nav-row"><a class="nav-link" href="${r}${n.href}">${n.label}</a></div></li>`;
    }
    const id = `mega-${n.key}`;
    const links = n.links.map(([t, h]) => `<li><a href="${r}${h}">${t}</a></li>`).join("");
    const f = n.feature;
    return `<li class="nav-item has-mega${isActive}">
        <div class="nav-row"><a class="nav-link" href="${r}${n.href}" aria-haspopup="true">${n.label} ${chev}</a><button class="sub-toggle" aria-expanded="false" aria-controls="${id}" aria-label="Show ${n.label} pages"><svg viewBox="0 0 10 10"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button></div>
        <div class="mega" id="${id}">
          <div class="mega-inner">
            <div class="mega-intro"><h3>${n.label}</h3><p>${n.intro}</p><a class="more" href="${r}${n.href}">Explore ${n.label} &rarr;</a></div>
            <ul class="mega-links">${links}</ul>
            <a class="mega-feature" href="${r}${f.href}"><img src="${IMG(f.img, 560)}" alt="" loading="lazy"><strong>${f.title}</strong><span>${f.text}</span></a>
          </div>
        </div>
      </li>`;
  }).join("\n      ");

  return `<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="topbar">
    <div class="container">
      <a class="brand" href="${r}index.html" aria-label="Division of Soil Science home">
        <span class="brand-badge"><img src="${r}assets/img/skuast-logo.jpg" alt="SKUAST-Kashmir logo"></span>
        <span class="brand-text"><strong>SKUAST<span class="sep">|</span>KASHMIR</strong><span>Sher-e-Kashmir University of Agricultural Sciences &amp; Technology</span></span>
      </a>
      <div class="topbar-right">
        <button class="icon-btn search-open" aria-label="Search the site"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>
        <button class="icon-btn menu-toggle" aria-expanded="false" aria-controls="mainnav">MENU<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h18M3 12h18M3 17h18"/></svg></button>
      </div>
    </div>
  </div>
  <nav class="mainnav" id="mainnav" aria-label="Main">
    <ul class="nav-list">
      ${items}
    </ul>
  </nav>
  <div class="title-band">
    <p class="band-title">Division of Soil Science</p>
    <p class="band-sub">Faculty of Horticulture &middot; Sher-e-Kashmir University of Agricultural Sciences &amp; Technology of Kashmir</p>
  </div>
</header>
<div class="search-overlay" role="dialog" aria-modal="true" aria-label="Search">
  <button class="icon-btn search-close" aria-label="Close search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
  <div class="search-box">
    <label for="site-search">Search this site</label>
    <input id="site-search" type="search" placeholder="Type to search pages…" autocomplete="off">
    <ul class="search-results"></ul>
  </div>
</div>`;
}

const icons = {
  facebook: `<path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z"/>`,
  x: `<path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/>`,
  youtube: `<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15V9l5.8 3-5.8 3z"/>`,
  linkedin: `<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4V9.5z"/>`,
};

export function footer(r) {
  const social = Object.entries(icons)
    .map(([k, p]) => `<a href="#" aria-label="${k[0].toUpperCase() + k.slice(1)}"><svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg></a>`).join("");
  const modified = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  return `<div class="footer-accent"></div>
<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand"><img src="${r}assets/img/skuast-logo.jpg" alt=""><div><strong>Division of Soil Science</strong><span>SKUAST-Kashmir</span></div></div>
      <div class="social">${social}</div>
    </div>
    <div class="footer-cols">
      <div><h2>Contact</h2><address><strong>${SITE.address[0]}</strong><br>${SITE.address[1]}<br>${SITE.address[2]}<br>${SITE.phone}<br><a href="mailto:${SITE.email}">${SITE.email}</a></address></div>
      <div><h2>Mandate</h2><ul><li><a href="${r}academics/index.html">Teaching</a></li><li><a href="${r}research/index.html">Research</a></li><li><a href="${r}extension/index.html">Extension</a></li><li><a href="${r}innovation/index.html">Innovation</a></li></ul></div>
      <div><h2>Information</h2><ul><li><a href="https://skuastkashmir.ac.in" target="_blank" rel="noopener">SKUAST-Kashmir</a></li><li><a href="https://icar.org.in" target="_blank" rel="noopener">ICAR</a></li><li><a href="https://soilhealth.dac.gov.in" target="_blank" rel="noopener">Soil Health Card Portal</a></li><li><a href="https://bhuvan.nrsc.gov.in" target="_blank" rel="noopener">Bhuvan Geoportal (ISRO)</a></li><li><a href="${r}about/jobs.html">Careers</a></li></ul></div>
      <div><h2>Quick Links</h2><ul><li><a href="${r}academics/graduate-studies.html">Admissions</a></li><li><a href="${r}extension/soil-testing-lab.html">Get Your Soil Tested</a></li><li><a href="${r}facilities/rs-gl-lab.html">RS &amp; GL Lab</a></li><li><a href="${r}facilities/soil-museum.html">Soil Museum</a></li><li><a href="${r}about/contacts.html">Feedback</a></li></ul></div>
    </div>
    <div class="footer-bottom"><span>&copy; ${new Date().getFullYear()} Division of Soil Science, Sher-e-Kashmir University of Agricultural Sciences &amp; Technology of Kashmir</span><span>Last modified: ${modified}</span></div>
  </div>
</footer>
<button class="back-top" aria-label="Back to top"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 15l6-6 6 6"/></svg></button>`;
}

// ?v=<hash> changes whenever the file changes, so browsers fetch the new version
const assetVer = (rel) => crypto.createHash("md5").update(fs.readFileSync(path.join(ROOT, rel))).digest("hex").slice(0, 8);

export function head(r) {
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="${r}assets/img/skuast-logo.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}assets/css/style.css?v=${assetVer("assets/css/style.css")}">`;
}

// ---- Apply to every page ------------------------------------
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return ["tools", "assets", "node_modules", ".git"].includes(e.name) ? [] : walk(p);
    return e.name.endsWith(".html") ? [p] : [];
  });
}

function replaceBlock(html, name, content) {
  const re = new RegExp(`<!-- @${name} -->[\\s\\S]*?<!-- /@${name} -->`);
  return html.replace(re, `<!-- @${name} -->\n${content}\n<!-- /@${name} -->`);
}

export function build() {
  const files = walk(ROOT);
  for (const file of files) {
    const rel = path.relative(ROOT, file).split(path.sep);
    const r = "../".repeat(rel.length - 1);
    const section = rel.length > 1 ? rel[0] : "home";
    let html = fs.readFileSync(file, "utf8");
    html = replaceBlock(html, "head", head(r));
    html = replaceBlock(html, "header", header(r, section));
    html = replaceBlock(html, "footer", footer(r));
    fs.writeFileSync(file, html);
  }
  console.log(`Layout refreshed in ${files.length} pages.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) build();
