// =============================================================
//  Page generator — Division of Soil Science, SKUAST-K
// -------------------------------------------------------------
//  Builds pages from tools/data.mjs and tools/publications.json:
//    people/faculty.html, people/faculty/<name>.html
//    facilities/index.html, laboratories.html, lab-services.html,
//    sample-submission.html, fee-schedule.html,
//    soil-information-system.html, research/projects.html
//  Then refreshes the shared header/footer on every page.
//
//  Run:  node tools/generate.mjs
// =============================================================
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { NAV, SITE, IMG, build } from "./build.mjs";
import { FACULTY, LABS, NAME_TO_SLUG, SERVICES, FEES } from "./data.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OPENALEX = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/publications.json"), "utf8"));
const SCHOLAR = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/scholar.json"), "utf8")).works;
const normT = (t) => t.toLowerCase().replace(/[^a-z]/g, "").slice(0, 45);
// Recent publications: Google Scholar profile first, then OpenAlex; DOI added where titles match.
function recentPubs(slug, max = 8) {
  const oa = OPENALEX[slug] || [];
  const byTitle = Object.fromEntries(oa.map((w) => [normT(w.title), w]));
  const seen = new Set();
  const list = [];
  for (const [year, title, authors, venue, cid] of SCHOLAR[slug] || []) {
    const k = normT(title); if (seen.has(k)) continue; seen.add(k);
    list.push({ year, title, authors, venue, doi: byTitle[k]?.doi || null, link: `https://scholar.google.com/citations?view_op=view_citation&hl=en&citation_for_view=${cid}`, src: "scholar" });
  }
  for (const w of oa) {
    const k = normT(w.title); if (seen.has(k)) continue; seen.add(k);
    list.push({ ...w, src: "openalex" });
  }
  return list.sort((a, b) => b.year - a.year).slice(0, max);
}
const esc = (s) => String(s ?? "").replace(/&(?!amp;|lt;|gt;|quot;|#)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const attr = (s) => esc(s).replace(/"/g, "&quot;");
const ico = (d) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${d}</svg>`;
const scholarIcon = `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3zm-6 10.2V17l6 3.3 6-3.3v-3.8l-6 3.3-6-3.3z"/></svg>`;
const mailIcon = ico('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>');
const phoneIcon = ico('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>');
const webIcon = ico('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>');

// ---------- page shell ----------
function page(file, { title, crumbs, body, desc, script = "" }) {
  const depth = file.split("/").length - 1;
  const r = "../".repeat(depth);
  const trail = [`<a href="${r}index.html">Home</a>`, ...crumbs.map(([t, h]) => (h ? `<a href="${r}${h}">${t}</a>` : `<span>${t}</span>`))]
    .join('<span aria-hidden="true">/</span>');
  const html = `<!doctype html>
<html lang="en">
<head>
<!-- @head -->
<!-- /@head -->
<title>${esc(title.replace(/&amp;/g, "&"))} – Division of Soil Science, SKUAST-Kashmir</title>
<meta name="description" content="${attr(desc || `${title} — Division of Soil Science, Sher-e-Kashmir University of Agricultural Sciences and Technology of Kashmir.`)}">
</head>
<body>
<!-- @header -->
<!-- /@header -->

<main id="main">
  <div class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">${trail}</nav>
    <div class="page">
${body.replace(/@\//g, r).trim()}
    </div>
  </div>
</main>

<!-- @footer -->
<!-- /@footer -->
<script src="${r}assets/js/site.js"></script>
${script}
</body>
</html>
`;
  const out = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

const checks = (items) => `<ul class="check-list">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const empty = (t = "Details will be added soon.") => `<p class="empty">${t}</p>`;
const table = (heads, rows, cls = "") =>
  `<div class="table-wrap"><table class="${cls}"><thead><tr>${heads.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const personLink = (name) => (NAME_TO_SLUG[name] ? `<a href="@/people/faculty/${NAME_TO_SLUG[name]}.html">${name}</a>` : name);
const plainName = (n) => n.replace(/^Dr\.\s*/, "");
const scholarSearch = (n) => `https://scholar.google.com/citations?view_op=search_authors&mauthors=${encodeURIComponent(plainName(n) + " SKUAST")}`;
// ?v=<hash> changes whenever the photo file changes, so browsers never show a stale copy
const fileVer = (rel) => crypto.createHash("md5").update(fs.readFileSync(path.join(ROOT, rel))).digest("hex").slice(0, 8);
const photoSrc = (f) => (f.photo ? `@/assets/img/faculty/${f.photo}?v=${fileVer(`assets/img/faculty/${f.photo}`)}` : "@/assets/img/avatar.svg");
const order = [...FACULTY].sort((a, b) => (b.head ? 1 : 0) - (a.head ? 1 : 0) || plainName(a.name).localeCompare(plainName(b.name)));
const surname = (n) => plainName(n).split(" ").pop().toLowerCase();

// ---------- citation ----------
function cite(w, f) {
  const sn = surname(f.name);
  const parts = Array.isArray(w.authors) ? w.authors : w.authors.split(/,\s*/);
  let au = parts.filter((a) => a && a !== "...").slice(0, 6);
  const more = parts.length > 6 || parts.includes("...");
  const fi = plainName(f.name)[0].toLowerCase();
  const isSelf = (a) => {
    const t = a.trim().split(/\s+/);
    const last = t[t.length - 1].toLowerCase();
    if (sn === "mujtaba" && /aezum|mujtaba/i.test(a)) return true;
    if (sn === "rasool" && /^SR Dar$|Shahnawaz/i.test(a)) return true;
    return last === sn && t[0][0].toLowerCase() === fi;
  };
  au = au.map((a) => (isSelf(a) ? `<strong>${esc(a)}</strong>` : esc(a)));
  if (more) au.push("et al.");
  const title = esc(w.title).replace(/^[A-Z\s\-–,:()]{25,}$/, (t) => t.charAt(0) + t.slice(1).toLowerCase());
  const venue = esc(w.venue).replace(/,\s*\d{4}$/, "");
  const link = w.doi
    ? ` <a href="${w.doi}" target="_blank" rel="noopener">${w.doi.replace("https://doi.org/", "doi:")}</a>`
    : w.link ? ` <a href="${w.link}" target="_blank" rel="noopener">Google Scholar</a>` : "";
  return `${au.join(", ")} (${w.year}). ${title}. <em>${venue}</em>.${link}`;
}

// =============================================================
// Faculty profiles
// =============================================================
for (const f of FACULTY) {
  const scholar = f.scholar
    ? `<a class="btn" href="${f.scholar}" target="_blank" rel="noopener">${scholarIcon} Google Scholar profile</a>`
    : `<a class="btn btn-ghost" href="${scholarSearch(f.name)}" target="_blank" rel="noopener">${scholarIcon} Search on Google Scholar</a>`;
  const email = f.email || SITE.email;
  const phone = f.phone || SITE.phone;
  const p = f.pubs;
  const pubs = recentPubs(f.slug);
  const fromScholar = (SCHOLAR[f.slug] || []).length > 0;

  const sections = [
    ["specialization", "Specialization"], ["research", "Research"], ["teaching", "Teaching"],
    ["extension", "Extension"], ["innovation", "Innovation"], ["gallery", "Gallery"], ["contact", "Contact"],
  ];

  const body = `
<div class="profile-head">
  <img class="profile-photo" src="${photoSrc(f)}" alt="Photo of ${attr(f.name)}">
  <div class="profile-id">
    <h1 class="profile-name">${f.name}</h1>
    <p class="profile-rank">${f.rank} · Division of Soil Science</p>
    <div class="profile-tags">${f.specialization.map((s) => `<span class="tag">${s}</span>`).join("")}</div>
    <ul class="profile-quick">
      <li>${mailIcon}<a href="mailto:${email}">${email}</a>${f.email ? "" : ' <small>(Division office)</small>'}</li>
      <li>${phoneIcon}${phone}</li>
      ${f.website ? `<li>${webIcon}<a href="${f.website}" target="_blank" rel="noopener">${f.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a></li>` : ""}
    </ul>
    <div class="profile-actions">${scholar}<a class="btn btn-ghost" href="#contact">Contact</a></div>
  </div>
</div>

<nav class="profile-nav" aria-label="Profile sections"><ul>${sections.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join("")}</ul></nav>

<section class="profile-section" id="specialization">
  <h2>Specialization</h2>
  <p class="lead">${f.bio}</p>
  <h3>Areas of expertise</h3>${checks(f.specialization)}
  ${f.roles?.length ? `<h3>Responsibilities</h3>${checks(f.roles)}` : ""}
  ${f.awards?.length ? `<h3>Awards &amp; recognition</h3>${checks(f.awards)}` : ""}
</section>

<section class="profile-section" id="research">
  <h2>Research</h2>
  <h3>Projects</h3>
  ${f.projects.length ? `<ul class="project-list">${f.projects.map((x) => `<li><strong>${esc(x.title)}</strong><span>${[esc(x.agency), x.period, x.role === "PI" ? "Principal Investigator" : x.role].filter(Boolean).join(" · ")}</span></li>`).join("")}</ul>` : empty("Project details will be added soon.")}

  <h3>Publications</h3>
  <div class="stats stats-6">
    <div class="stat"><b>${p.papers || "—"}</b><span>Research papers</span></div>
    <div class="stat"><b>${p.highIF || "—"}</b><span>High-impact papers</span></div>
    <div class="stat"><b>${p.reviews || "—"}</b><span>Review papers</span></div>
    <div class="stat"><b>${p.books || "—"}</b><span>Books</span></div>
    <div class="stat"><b>${p.chapters || "—"}</b><span>Book chapters</span></div>
    <div class="stat"><b>${p.booklets || "—"}</b><span>Extension booklets</span></div>
  </div>
  <h4>Recent publications</h4>
  ${pubs.length ? `<ol class="pub-list">${pubs.map((w) => `<li>${cite(w, f)}</li>`).join("")}</ol>` : empty("Recent publications will be added soon.")}
  <p class="source-note">${fromScholar ? "Recent publications from Google Scholar and OpenAlex (an open index of scholarly journals)." : "Recent publications compiled from OpenAlex, an open index of scholarly journals."} For the complete list see ${f.scholar ? `the <a href="${f.scholar}" target="_blank" rel="noopener">Google Scholar profile</a>` : `<a href="${scholarSearch(f.name)}" target="_blank" rel="noopener">Google Scholar</a>`}.</p>

  ${f.bookList?.length ? `<h4>Books authored / edited (${f.bookList.length})</h4><ol class="pub-list" reversed>${[...f.bookList].reverse().map(([year, authors, title, publisher]) => `<li>${esc(authors)}${year ? ` (${year})` : ""}. <em>${esc(title)}</em>.${publisher ? ` ${esc(publisher)}.` : ""}</li>`).join("")}</ol>` : ""}

  <h3>Project staff</h3>
  ${f.projectStaff?.length ? `<ul class="item-list">${f.projectStaff.map(([n, d]) => `<li><strong>${esc(n)}</strong><span>${esc(d)}</span></li>`).join("")}</ul>` : empty("Project staff (JRF, SRF, Research Associates) will be listed here.")}
</section>

<section class="profile-section" id="teaching">
  <h2>Teaching</h2>
  <div class="grid-2">
    <div><h3>Courses taught</h3>${f.teachingCourses?.length ? checks(f.teachingCourses) : empty("Course list will be added soon.")}</div>
    <div><h3>Student guidance</h3>${f.teaching.length ? `<ul class="item-list">${f.teaching.map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join("")}</ul>` : empty("M.Sc. and Ph.D. students guided will be listed here.")}</div>
  </div>
  <h3>Trainings &amp; capacity building</h3>
  ${f.trainings.length ? `<ul class="item-list">${f.trainings.map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join("")}</ul>` : empty()}
</section>

<section class="profile-section" id="extension">
  <h2>Extension</h2>
  ${f.extension.length ? `<ul class="item-list">${f.extension.map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join("")}</ul>` : f.lectures?.length || f.pamphlets?.length ? "" : empty()}
  ${f.lectures?.length ? `<h3>Lectures delivered</h3>${table(["Title", "Programme / venue", "Date"], f.lectures.map((r) => r.map(esc)))}` : ""}
  ${f.pamphlets?.length ? `<h3>Pamphlets published</h3>${checks(f.pamphlets.map(esc))}` : ""}
</section>

<section class="profile-section" id="innovation">
  <h2>Innovation</h2>
  ${f.innovation.length ? `<div class="grid-2">${f.innovation.map(([t, d]) => `<div class="box accent"><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>` : empty()}
</section>

<section class="profile-section" id="gallery">
  <h2>Gallery</h2>
  ${f.gallery.length ? `<div class="gallery gallery-captions">${f.gallery.map(([img, cap]) => `<figure><a href="@/assets/img/gallery/${img}" target="_blank"><img src="@/assets/img/gallery/${img}" alt="${attr(cap)}" loading="lazy"></a><figcaption>${cap}</figcaption></figure>`).join("")}</div>` : empty("Photographs will be added soon.")}
</section>

<section class="profile-section" id="contact">
  <h2>Contact</h2>
  <div class="grid-2">
    <dl class="contact-card">
      <dt>Email</dt><dd><a href="mailto:${email}">${email}</a>${f.email ? "" : " (Division office)"}</dd>
      <dt>Phone</dt><dd>${phone}</dd>
      <dt>Office</dt><dd>${SITE.address.join("<br>")}</dd>
      ${f.website ? `<dt>Website</dt><dd><a href="${f.website}" target="_blank" rel="noopener">${f.website}</a></dd>` : ""}
      <dt>Google Scholar</dt><dd>${f.scholar ? `<a href="${f.scholar}" target="_blank" rel="noopener">Profile</a>` : `<a href="${scholarSearch(f.name)}" target="_blank" rel="noopener">Search</a>`}</dd>
    </dl>
    <div class="box"><h3>Prospective students</h3><p>Interested in M.Sc. or Ph.D. research in this area? Email with your CV and a short statement of research interests.</p><p><a class="btn" href="mailto:${email}?subject=${encodeURIComponent("Enquiry for " + f.name)}">Send an email</a></p></div>
  </div>
</section>
<p style="margin-top:30px"><a class="link-underline" href="@/people/faculty.html">&larr; All faculty</a></p>`;

  page(`people/faculty/${f.slug}.html`, {
    title: f.name,
    crumbs: [["People", "people/index.html"], ["Faculty", "people/faculty.html"], [f.name]],
    body,
    desc: `${f.name}, ${f.rank}, Division of Soil Science, SKUAST-Kashmir — ${f.specialization.join(", ")}.`,
  });
}

// ---- faculty list ----
page("people/faculty.html", {
  title: "Faculty",
  crumbs: [["People", "people/index.html"], ["Faculty"]],
  body: `<h1 class="page-title">Faculty</h1>
<div class="people-grid">
${order.map((f) => `<a class="person person-link" href="@/people/faculty/${f.slug}.html"><img src="${photoSrc(f)}" alt="Photo of ${attr(f.name)}"><h3>${f.name}</h3><span class="role">${f.rank}</span><span class="area">${f.specialization.slice(0, 2).join(", ")}</span><span class="extra">View profile &rarr;</span></a>`).join("\n")}
</div>`,
});

// =============================================================
// Facilities
// =============================================================
const facNav = NAV.find((n) => n.key === "facilities");
const facImgs = { "facilities/laboratories.html": "@/assets/img/gallery/lab-instrument.jpg", "facilities/lab-services.html": "@/assets/img/gallery/lab-analysis.jpg",
  "facilities/sample-submission.html": IMG("photo-1642952273588-ed6fa28870ac", 600), "facilities/fee-schedule.html": IMG("photo-1532187863486-abf9dbad1b69", 600),
  "facilities/rs-gl-lab.html": "@/assets/img/gallery/rsgl-training-room.jpg", "facilities/soil-information-system.html": "@/assets/img/gallery/sis-map.jpg",
  "facilities/soil-museum.html": IMG("photo-1564399579883-451a5d44ec08", 600) };
page("facilities/index.html", {
  title: "Facilities", crumbs: [["Facilities"]],
  body: `<h1 class="page-title">Facilities</h1>
<p class="lead prose">Under HADP Project 19 — “Soil &amp; Land Resource Information System, Soil Health and Land Use Planning” — the Division has built an advanced multi-disciplinary analytical facility of 10 laboratories and 42+ instruments, alongside the Remote Sensing &amp; Geoinformatics Lab, the Soil Information System and the Soil Museum.</p>
<div class="link-cards" style="margin-top:34px">${facNav.links.map(([t, h, d]) => `<a class="link-card" href="@/${h}"><img src="${facImgs[h]}" alt="" loading="lazy"><div class="lc-body"><strong>${t}</strong><span>${d}</span></div></a>`).join("")}</div>`,
});

// ---- laboratories ----
page("facilities/laboratories.html", {
  title: "Laboratories", crumbs: [["Facilities", "facilities/index.html"], ["Laboratories"]],
  body: `<h1 class="page-title">Laboratories</h1>
<div class="grid-2" style="align-items:center">
  <div class="prose">
    <p class="lead">The Division's <strong>Advanced Multi-Disciplinary Analytical Research Facility</strong>, established under HADP Project 19, brings together 10 specialised laboratories for elemental analysis, organic chemistry, soil physics, microbiology, remote sensing, nanotechnology and more.</p>
    <p>The facility supports teaching and research, and offers analytical services to farmers, government departments, industry and researchers.</p>
  </div>
  <img src="@/assets/img/gallery/lab-instrument.jpg" alt="Analytical instrument in the laboratory" style="width:100%;aspect-ratio:16/10;object-fit:cover">
</div>
<div class="stats">
  <div class="stat"><b>10</b><span>Laboratories</span></div>
  <div class="stat"><b>42+</b><span>Instruments</span></div>
  <div class="stat"><b>25+</b><span>Research domains</span></div>
  <div class="stat"><b>4</b><span>Mandates served</span></div>
</div>
<div class="grid-3">
  <a class="box action-box" href="@/facilities/lab-services.html"><h3>Analytical Services</h3><p>What we test — soil, plant, water, food, fertilizer, minerals and maps.</p><span>View services &rarr;</span></a>
  <a class="box action-box accent" href="@/facilities/sample-submission.html"><h3>Submit Samples</h3><p>Sampling guidelines and the sample submission form.</p><span>Submission form &rarr;</span></a>
  <a class="box action-box" href="@/facilities/fee-schedule.html"><h3>Fee Schedule</h3><p>Test packages, turnaround times and fees.</p><span>View fees &rarr;</span></a>
</div>

<h2 class="section-h">Laboratory directory</h2>
<div class="lab-list">
${LABS.map((l) => `<details class="lab" id="${l.id}">
  <summary><span class="lab-code">${l.code}</span><span class="lab-name">${l.name} <small>(${l.short})</small></span><span class="lab-count">${l.instruments.length} instruments</span></summary>
  <div class="lab-body">
    <p class="lead">${l.purpose}</p>
    <h3 class="lab-h">Instruments</h3>
    <ul class="check-list lab-instruments">${l.instruments.map(([a]) => `<li>${a}</li>`).join("")}</ul>
  </div>
</details>`).join("\n")}
</div>`,
});

// ---- services ----
const labById = Object.fromEntries(LABS.map((l) => [l.id, l]));
page("facilities/lab-services.html", {
  title: "Analytical Services", crumbs: [["Facilities", "facilities/index.html"], ["Analytical Services"]],
  body: `<h1 class="page-title">Analytical Services</h1>
<p class="lead prose">Our laboratories offer testing and analytical services to farmers, orchardists, government departments, industry, consultants and researchers. Choose a sample type below to see what we analyse.</p>
<div class="service-grid">
${SERVICES.map(([t, d, labs]) => `<div class="service"><h3>${t}</h3><p>${d}</p><p class="service-labs">${labs.map((id) => `<a href="@/facilities/laboratories.html#${id}">${labById[id].short}</a>`).join(" · ")}</p></div>`).join("")}
</div>

<h2 class="section-h">How it works</h2>
<ol class="steps">
  <li><strong>Choose your tests</strong><span>Pick a package from the <a href="@/facilities/fee-schedule.html">fee schedule</a>, or contact us for custom analysis.</span></li>
  <li><strong>Collect &amp; label samples</strong><span>Follow the <a href="@/facilities/sample-submission.html#guidelines">sampling guidelines</a> for soil, plant or water.</span></li>
  <li><strong>Fill the submission form</strong><span>Complete the <a href="@/facilities/sample-submission.html#form">sample submission form</a> and send it with your samples.</span></li>
  <li><strong>Receive your report</strong><span>Results with interpretation and recommendations by email or in person.</span></li>
</ol>

<div class="grid-2" style="margin-top:36px">
  <div class="box"><h3>Who we serve</h3>${checks(["Farmers and orchardists", "Departments of Agriculture, Horticulture and Public Health Engineering", "Pollution control and environmental agencies", "Food processors, exporters and agri-input companies", "Consultants, engineers and EIA agencies", "Students and researchers"])}</div>
  <div class="box accent"><h3>Quality</h3><p>Analyses follow standard methods (ICAR, BIS, APHA, ISO and AOAC where applicable) with reference materials and duplicate checks. The facility is working towards NABL accreditation.</p><h3>Turnaround</h3><p>Most routine tests are reported within 5–10 working days of receipt; advanced instrumental analyses may take longer.</p></div>
</div>
<p class="center" style="margin-top:36px"><a class="btn-outline" href="@/facilities/sample-submission.html">Submit Samples</a></p>`,
});

// ---- sample submission ----
const testOptions = FEES.map((g) => `<fieldset class="test-group"><legend>${g.group}</legend>${g.rows.map(([code, name, params]) => `<label class="check test-opt"><input type="checkbox" name="tests" value="${code} – ${attr(name)}"><span><b>${code}</b> ${name}<small class="test-params">${params}</small></span></label>`).join("")}</fieldset>`).join("");
page("facilities/sample-submission.html", {
  title: "Sample Submission", crumbs: [["Facilities", "facilities/index.html"], ["Sample Submission"]],
  body: `<h1 class="page-title">Sample Submission</h1>
<p class="lead prose">Good results start with a good sample. Follow the guidelines below, fill in the submission form, and bring or send your samples to the laboratory.</p>

<h2 class="section-h" id="guidelines">Sampling guidelines</h2>
<div class="grid-3">
  <div class="box"><h3>Soil</h3><ol><li>Sample after harvest, before applying fertilizer or manure.</li><li>Take 8–10 sub-samples in a zig-zag across a uniform field.</li><li>Use a V-shaped cut to 0–15 cm (field crops) or 0–30 and 30–60 cm (orchards).</li><li>Mix, reduce to about 500 g, air-dry in shade.</li><li>Pack in a clean cloth or polythene bag.</li></ol></div>
  <div class="box"><h3>Plant / leaf</h3><ol><li>Sample the recommended leaf for the crop and stage (for apple, mid-shoot leaves in July–August).</li><li>Collect 50–100 healthy leaves from 20–25 trees.</li><li>Rinse in clean water, shade-dry.</li><li>Pack in a paper bag — not polythene.</li></ol></div>
  <div class="box"><h3>Water</h3><ol><li>Use a clean 1-litre plastic bottle.</li><li>Rinse the bottle three times with the water to be tested.</li><li>Fill completely and cap tightly.</li><li>Deliver within 24 hours; keep cool for drinking-water tests.</li></ol></div>
</div>
<div class="grid-2" style="margin-top:24px">
  <div class="callout" style="margin:0"><h3>Labelling</h3><p>Label every bag or bottle with the sample ID used on the form, your name, the field or source, and the sampling date. Use a waterproof marker or put a label inside the bag as well.</p></div>
  <div class="callout" style="margin:0"><h3>Delivery</h3><p>Bring samples to the Soil Testing Laboratory, Division of Soil Science, SKUAST-Kashmir, Shalimar, Srinagar – 190025, Monday to Saturday, 10:00 AM – 4:00 PM. Samples may also be sent by courier with a printed copy of the form.</p></div>
</div>

<h2 class="section-h" id="form">Sample submission form</h2>
<p class="muted no-print">Fill in the form, then print it (or save as PDF) and send it with your samples. You can also email the details to the laboratory. Nothing is stored on this website.</p>
<form class="submit-form" id="submitForm" novalidate>
  <div class="print-only print-head"><strong>Division of Soil Science, SKUAST-Kashmir</strong><br>Sample Submission Form</div>
  <fieldset><legend>1. Client details</legend>
    <div class="form-grid">
      <div><label for="f-name">Name *</label><input id="f-name" name="name" required></div>
      <div><label for="f-org">Organisation / Department</label><input id="f-org" name="organisation"></div>
      <div><label for="f-phone">Phone *</label><input id="f-phone" name="phone" type="tel" required></div>
      <div><label for="f-email">Email</label><input id="f-email" name="email" type="email"></div>
      <div class="full"><label for="f-addr">Address</label><input id="f-addr" name="address"></div>
      <div><label for="f-district">District</label><input id="f-district" name="district"></div>
      <div><label for="f-type">Client type</label><select id="f-type" name="clientType"><option>Farmer / Orchardist</option><option>Government department</option><option>Industry / Company</option><option>Researcher / Student</option><option>Other</option></select></div>
    </div>
  </fieldset>
  <fieldset><legend>2. Sample information</legend>
    <div class="form-grid">
      <div><label for="f-stype">Sample type *</label><select id="f-stype" name="sampleType"><option>Soil</option><option>Plant / Leaf</option><option>Water</option><option>Fertilizer / Manure / Compost</option><option>Food / Produce</option><option>Rock / Mineral / Material</option><option>Other</option></select></div>
      <div><label for="f-date">Sampling date</label><input id="f-date" name="samplingDate" type="date"></div>
      <div><label for="f-crop">Crop grown</label><input id="f-crop" name="cropGrown"></div>
      <div><label for="f-crop2">Crop to be grown</label><input id="f-crop2" name="cropNext"></div>
    </div>
    <div class="table-wrap"><table class="sample-table"><thead><tr><th>#</th><th>Sample ID</th><th>Field / Location</th><th>Depth / Part</th><th>Notes</th><th class="no-print"></th></tr></thead><tbody id="sampleRows"></tbody></table></div>
    <button type="button" class="btn btn-ghost no-print" id="addRow">+ Add sample</button>
  </fieldset>
  <fieldset><legend>3. Tests requested</legend><div class="test-groups">${testOptions}</div>
    <div class="form-grid" style="margin-top:12px"><div class="full"><label for="f-other">Other tests / instructions</label><textarea id="f-other" name="otherTests" rows="2"></textarea></div></div>
  </fieldset>
  <fieldset><legend>4. Report</legend>
    <div class="form-grid">
      <div><label for="f-report">Send report by</label><select id="f-report" name="reportBy"><option>Email</option><option>Collect in person</option><option>Post</option></select></div>
      <div><label for="f-pay">Payment</label><select id="f-pay" name="payment"><option>At the laboratory</option><option>Online transfer</option><option>Department / project billing</option></select></div>
      <div class="full"><label class="check"><input type="checkbox" id="f-agree" required> I confirm the information above is correct and agree to the laboratory's terms.</label></div>
    </div>
  </fieldset>
  <div class="print-only print-sign"><span>Signature: ____________________</span><span>For office use — Lab No.: __________ Received on: __________</span></div>
  <div class="form-actions no-print">
    <button type="button" class="btn" id="printForm">Print / Save as PDF</button>
    <button type="button" class="btn btn-ghost" id="emailForm">Email to laboratory</button>
    <span class="form-msg" id="formMsg" role="status"></span>
  </div>
</form>`,
  script: `<script>
(function(){
  var rows=document.getElementById('sampleRows'), n=0;
  function addRow(){ n++; var tr=document.createElement('tr'); tr.innerHTML='<td>'+n+'</td><td><input name="sid" aria-label="Sample ID '+n+'"></td><td><input name="sloc" aria-label="Location '+n+'"></td><td><input name="sdepth" aria-label="Depth '+n+'"></td><td><input name="snote" aria-label="Notes '+n+'"></td><td class="no-print"><button type="button" class="row-del" aria-label="Remove sample '+n+'">&times;</button></td>'; rows.appendChild(tr); }
  for(var i=0;i<3;i++) addRow();
  document.getElementById('addRow').onclick=addRow;
  rows.addEventListener('click',function(e){ if(e.target.classList.contains('row-del') && rows.children.length>1){ e.target.closest('tr').remove(); [].forEach.call(rows.children,function(tr,i){tr.firstChild.textContent=i+1;}); n=rows.children.length; } });
  var form=document.getElementById('submitForm'), msg=document.getElementById('formMsg');
  function valid(){ var bad=[].filter.call(form.querySelectorAll('[required]'),function(el){ return el.type==='checkbox'? !el.checked : !el.value.trim(); }); bad.forEach(function(el){el.classList.add('invalid');}); if(bad.length){ msg.textContent='Please fill in the required fields (marked *) and tick the confirmation.'; bad[0].focus(); return false;} msg.textContent=''; return true; }
  form.addEventListener('input',function(e){ e.target.classList.remove('invalid'); });
  document.getElementById('printForm').onclick=function(){ if(valid()) window.print(); };
  document.getElementById('emailForm').onclick=function(){
    if(!valid()) return; var f=new FormData(form), L=[];
    ['name','organisation','phone','email','address','district','clientType','sampleType','samplingDate','cropGrown','cropNext','reportBy','payment'].forEach(function(k){ if(f.get(k)) L.push(k.replace(/([A-Z])/g,' $1').replace(/^./,function(c){return c.toUpperCase();})+': '+f.get(k)); });
    L.push('','Tests: '+(f.getAll('tests').join('; ')||'-')); if(f.get('otherTests')) L.push('Other: '+f.get('otherTests'));
    L.push('','Samples:'); [].forEach.call(rows.children,function(tr,i){ var v=[].map.call(tr.querySelectorAll('input'),function(x){return x.value;}); if(v.join('').trim()) L.push((i+1)+'. '+v.filter(Boolean).join(' | ')); });
    location.href='mailto:${SITE.email}?subject='+encodeURIComponent('Sample submission – '+f.get('name'))+'&body='+encodeURIComponent(L.join('\\n'));
  };
})();
</script>`,
});

// ---- fee schedule ----
page("facilities/fee-schedule.html", {
  title: "Fee Schedule", crumbs: [["Facilities", "facilities/index.html"], ["Fee Schedule"]],
  body: `<h1 class="page-title">Fee Schedule</h1>
<p class="lead prose">Test packages offered by the Division's laboratories. Fees are per sample. Choose the package codes on the <a href="@/facilities/sample-submission.html#form">sample submission form</a>.</p>
<div class="callout"><h3>Fees</h3><p>The fee schedule is being finalised by the University. Where a fee is not shown, please contact the laboratory at <a href="mailto:${SITE.email}">${SITE.email}</a> for current rates. Bulk, departmental and project rates are available on request.</p></div>
${FEES.map((g) => `<h2 class="section-h">${g.group}</h2>${table(["Code", "Package", "Parameters", "Turnaround", "Fee (₹)"], g.rows.map(([c, n, p, t, fee]) => [`<span class="code-pill">${c}</span>`, `<strong>${n}</strong>`, p, t, fee || "—"]), "fee-table")}`).join("")}
<h2 class="section-h">Notes</h2>
${checks(["Turnaround times are in working days from receipt of samples and payment.", "Custom analyses on advanced instruments (ICP-MS, LC-MS, GC-MS/MS, XRD and others) are quoted on request.", "Training programmes on analytical instruments are offered separately — see <a href=\"@/extension/trainings.html\">Short Courses and Trainings</a>.", "Fees and taxes are as per University rules in force on the date of submission."])}
<p class="center" style="margin-top:30px"><a class="btn-outline" href="@/facilities/sample-submission.html">Submit Samples</a></p>`,
});

// ---- SIS ----
page("facilities/soil-information-system.html", {
  title: "Soil Information System", crumbs: [["Facilities", "facilities/index.html"], ["Soil Information System"]],
  body: `<h1 class="page-title">Soil Information System (SIS)</h1>
<div class="grid-2" style="align-items:center">
  <div class="prose">
    <p class="lead">The Soil Information System is an online, map-based platform that brings together soil, land-use and terrain data for Jammu &amp; Kashmir. It was developed under HADP Project 19 and the J&amp;K Soil &amp; Land Resource Information System, led by <a href="@/people/faculty/shabir-ahmed-bangroo.html">Dr. Shabir Ahmed Bangroo</a>.</p>
    <p><a class="btn" href="https://sis.eartheyein.com" target="_blank" rel="noopener">Open the SIS portal &nearr;</a></p>
  </div>
  <img src="@/assets/img/gallery/sis-map.jpg" alt="Soil Information System web interface showing a map of Kashmir" style="width:100%;border:1px solid var(--line)">
</div>
<div class="stats">
  <div class="stat"><b>6000+</b><span>Soil sample data points</span></div>
  <div class="stat"><b>20+</b><span>Parameters per sample</span></div>
  <div class="stat"><b>3500+</b><span>Additional HADP samples</span></div>
  <div class="stat"><b>All</b><span>Districts with LULC maps</span></div>
</div>
<div class="grid-2">
  <div><h2 class="section-h" style="margin-top:0">What you can explore</h2>${checks(["Soil organic carbon (SOC) maps at multiple depths", "Soil erosion maps — past, present and future", "Land use / land cover maps for all districts of J&amp;K", "Land suitability maps for planning", "Topographic variables — slope, aspect and DEM", "Legacy soil maps of agricultural fields"])}</div>
  <div><h2 class="section-h" style="margin-top:0">Tools</h2>${checks(["Area selection, layer panel and legend", "Dynamic basemap, opacity control and measurement tools", "3D view and layer comparison", "Statistics and data download", "Integrated weather forecast and regional advisory"])}</div>
</div>
<h2 class="section-h">Live map</h2>
<div class="embed-wrap"><iframe src="https://sis.eartheyein.com" title="Soil Information System — live map" loading="lazy" allow="geolocation; fullscreen"></iframe></div>
<p class="muted">If the map does not load here, <a href="https://sis.eartheyein.com" target="_blank" rel="noopener">open the SIS portal in a new tab</a>.</p>
<h2 class="section-h">National Soil Mapping Programme</h2>
<p class="prose">The SIS contributes to the National Soil Mapping Programme (NSMP), launched in 2025 under the Digital Agriculture Mission.</p>
`,
});

// =============================================================
// Research projects (all faculty)
// =============================================================
const allProj = FACULTY.flatMap((f) => f.projects.map((p) => ({ ...p, f })));
const endYear = (p) => (/ongoing/i.test(p.period) ? 9999 : Number("20" + (p.period.match(/–(\d{2})$/) || [])[1]) || 0);
const ongoing = allProj.filter((p) => endYear(p) >= 2026).sort((a, b) => endYear(b) - endYear(a));
const done = allProj.filter((p) => p.period && endYear(p) < 2026).sort((a, b) => endYear(b) - endYear(a));
const undated = allProj.filter((p) => !p.period);
const projList = (list) => `<ul class="project-list">${list.map((p) => `<li><strong>${esc(p.title)}</strong><span>${[esc(p.agency), p.period, `${p.role && p.role !== "PI" ? esc(p.role) : "PI"}: <a href="@/people/faculty/${p.f.slug}.html">${p.f.name}</a>`].filter(Boolean).join(" · ")}</span></li>`).join("")}</ul>`;
page("research/projects.html", {
  title: "Research", crumbs: [["Research", "research/index.html"], ["Research"]],
  body: `<h1 class="page-title">Research Projects</h1>
<p class="lead prose">Faculty of the Division lead externally funded projects supported by the Government of J&amp;K, DST, DBT, ICAR, NABARD, SERB, the World Bank, BMGF and USAID.</p>
<div class="stats">
  <div class="stat"><b>${allProj.length}</b><span>Externally funded projects</span></div>
  <div class="stat"><b>${ongoing.length}</b><span>Ongoing</span></div>
  <div class="stat"><b>300+</b><span>Research publications</span></div>
  <div class="stat"><b>6 + 6</b><span>Patents granted + filed</span></div>
</div>
<h2 class="section-h">Ongoing projects</h2>
${projList(ongoing)}
<h2 class="section-h">Completed projects</h2>
${projList(done)}
${undated.length ? `<h2 class="section-h">Other projects</h2>\n${projList(undated)}` : ""}
<p class="muted">Projects span all six <a href="@/research/program-areas.html">program areas</a>. See individual <a href="@/people/faculty.html">faculty profiles</a> for details.</p>`,
});

// =============================================================
// Research publications — 2 latest per scientist (no repeats)
// =============================================================
{
  // 2 latest per scientist (no repeats), pooled into one list, newest first
  const listed = new Set();
  const pool = order.flatMap((f) => {
    const picks = recentPubs(f.slug, 50).filter((w) => !listed.has(normT(w.title))).slice(0, 2);
    picks.forEach((w) => listed.add(normT(w.title)));
    return picks.map((w) => ({ w, f }));
  });
  pool.sort((a, b) => b.w.year - a.w.year);
  page("research/publications.html", {
    title: "Research Publications", crumbs: [["Research", "research/index.html"], ["Research Publications"]],
    body: `<h1 class="page-title">Research Publications</h1>
<ol class="pub-list pub-pooled">${pool.map(({ w, f }) => `<li>${cite(w, f)}</li>`).join("")}</ol>
<div class="callout"><h3>Theses</h3><p>M.Sc. and Ph.D. theses of the Division are available through the University library and the <a href="https://krishikosh.egranth.ac.in" target="_blank" rel="noopener">KrishiKosh</a> repository.</p></div>`,
  });
}

console.log(`Generated ${FACULTY.length} faculty profiles and facilities/research pages.`);
build();
