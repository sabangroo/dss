// =============================================================
//  Data for generated pages — Division of Soil Science, SKUAST-K
// -------------------------------------------------------------
//  Faculty profiles, the faculty list, laboratories, services,
//  sample submission, fee schedule, SIS and research projects
//  are generated from this file. After editing, run:
//      node tools/generate.mjs
//
//  Source: Division Review 2026 presentations
//  (Soil_Division_Achievement.pptx, SKUAST_SoilScience_Lab_Presentation.pptx)
//  Items marked TODO need confirmation or details from the faculty member.
// =============================================================

// ---- Faculty ------------------------------------------------
// photo: put a file in assets/img/faculty/ and set e.g. photo: "javid-sofi.jpg"
// email / phone: leave "" to show the Division office instead
// scholar: Google Scholar profile URL; "" shows a Google Scholar search link instead (TODO add profile)
export const FACULTY = [
  {
    slug: "javid-a-sofi", scholar: "https://scholar.google.com/citations?user=h5uAyzsAAAAJ", name: "Dr. Javid A. Sofi", rank: "Head of the Department", head: true,
    photo: "javid-a-sofi.jpg", email: "ahmadsofi12@gmail.com", phone: "",
    specialization: ["Soil Fertility", "Nano-fertilizers", "Residue & Food Analysis"], // TODO confirm
    bio: "Dr. Javid A. Sofi heads the Division of Soil Science. His work on nano-nutrient formulations for apple has produced a filed patent.",
    projects: [],
    pubs: { papers: 34, highIF: 13, reviews: 5, books: 4, chapters: 5, booklets: 6 },
    teaching: [],
    trainings: [["Soil Testing Skills Development (Soil Testing Mini Lab)", "Coordinator · 1 week, two rounds"]],
    extension: [],
    innovation: [
      ["NPK nano-nutrient formulations for apple", "TEM-characterised formulations with published nutrient-release kinetics."],
      ["Ca-Sorbitol, Fe & Zn Glycine fertilizer", "Patent filed."],
    ],
    gallery: [],
  },
  {
    slug: "aziz-mujtaba", scholar: "https://scholar.google.com/citations?user=SBzOakUAAAAJ", name: "Dr. Aziz Mujtaba", rank: "Associate Professor",
    photo: "aziz-mujtaba.jpg", email: "mujtaba230@skuastkashmir.ac.in", phone: "+91-9906531155",
    specialization: ["Soil Microbiology", "Molecular Biology", "Biofertilizers"], // TODO confirm
    bio: "Dr. Aziz Mujtaba works on soil microbial communities, functional genes, enzyme activities and biofertilizer strains.",
    projects: [],
    pubs: { papers: 15, highIF: 5, reviews: 2, books: 3, chapters: 12, booklets: 6 },
    teaching: [],
    trainings: [["MSME programmes on Soil Science & Natural Resource Conservation", "2 programmes"]],
    extension: [["Mentor, private Soil Testing Laboratory entrepreneurs", "Shopian and Srinagar"]],
    innovation: [],
    gallery: [],
  },
  {
    slug: "inayat-mustafa-khan", scholar: "https://scholar.google.com/citations?user=qjXHB70AAAAJ", name: "Dr. Inayat Mustafa Khan", rank: "Professor",
    photo: "inayat-mustafa-khan.jpg", email: "khan_inayat@rediffmail.com", phone: "+91-9622820981",
    specialization: ["Environmental Soil Science", "Heavy Metal Remediation", "Water Quality"], // TODO confirm
    bio: "Dr. Inayat Mustafa Khan's research covers waste-water use in agriculture and low-cost adsorbents for removing heavy metals, and he leads one of the Division's largest farmer-training programmes.",
    projects: [
      { title: "Assessment of Waste-Water Use for Irrigation in Non-Edible Crops", agency: "J&K ST&IC, DST", budget: "₹8 Lakh", period: "Ongoing", role: "PI" },
    ],
    pubs: { papers: 36, highIF: 10, reviews: 9, books: 1, chapters: 8, booklets: 15 },
    teaching: [],
    trainings: [["MSME programmes on Soil Science & Natural Resource Conservation", "7 programmes"]],
    extension: [
      ["123 extension programmes", "80 farmer trainings, 22 rural-youth trainings and 18 extension-worker trainings"],
      ["Mentor, private Soil Testing Laboratory entrepreneurs", "Shopian and Srinagar"],
    ],
    innovation: [
      ["Keratin-based heavy-metal adsorbent", "Made from hair and feather; about 72% removal of Ni, Cr, Pb and Cd."],
      ["Acid-modified sawdust adsorbent", "About 68% removal of heavy metals; published internationally."],
    ],
    gallery: [],
  },
  {
    slug: "javid-a-bhat", scholar: "https://scholar.google.com/citations?user=diIx8UQAAAAJ", name: "Dr. Javid A. Bhat", rank: "Professor",
    photo: "javid-a-bhat.jpg", email: "bhatjavid@gmail.com", phone: "+91-9622007400",
    specialization: ["Soil, Water & Plant Analysis", "Analytical Instrumentation"], // TODO confirm
    bio: "Dr. Javid A. Bhat works on advanced soil, water and plant-tissue analysis and has coordinated DST-SERB training programmes on analytical instrumentation for soil health.",
    projects: [],
    pubs: { papers: 31, highIF: 8, reviews: 2, books: 0, chapters: 5, booklets: 8 },
    teaching: [],
    trainings: [
      ["Hi-End KARYASHALA (DST-SERB): Advanced Techniques in Soil, Water & Plant Tissue Testing", "Coordinator · 15 days"],
      ["Skill Internship VRITIKA (DST-SERB): Advanced Instrumentation for Soil Health", "Coordinator · 1 month"],
    ],
    extension: [],
    innovation: [],
    gallery: [],
  },
  {
    slug: "shabir-ahmed-bangroo", scholar: "https://scholar.google.com/citations?user=NmSSu54AAAAJ", name: "Dr. Shabir Ahmed Bangroo", rank: "Professor",
    photo: "shabir-ahmed-bangroo.jpg", email: "shabir@skuastkashmir.ac.in", phone: "+91-9906829798", website: "https://shabir.netlify.app/",
    specialization: ["Pedology", "Remote Sensing & GIS", "Digital Soil Mapping", "Soil Carbon"],
    roles: ["Nodal Officer, KESAR – SKUAST Kashmir", "Nodal Officer, RuDRA – SKUAST Kashmir", "Lead, Soil Information System (HADP Project 19)"],
    bio: "Dr. Shabir Ahmed Bangroo leads the J&K Soil & Land Resource Information System. His work spans digital soil mapping, land-use dynamics, carbon footprinting and satellite-based farm intelligence, and he founded the startup Farm Health Technology.",
    projects: [
      { title: "J&K Soil & Land Resource Information System (JKSLRI)", agency: "Govt. of J&K (UT)", budget: "₹42.50 Cr", period: "2023–28", role: "PI" },
      { title: "Digital Soil Health & Fertility Mapping for Real-Time Farmer Advisories", agency: "NABARD, GoI", budget: "₹145 Lakh", period: "2024–26", role: "PI" },
      { title: "Agricultural Land Use Dynamics – Carbon Emission & Soil Health", agency: "SERB-SURE, GoI", budget: "₹29 Lakh", period: "2023–26", role: "PI" },
      { title: "Task Force – Himalayan Agriculture (NMSHE)", agency: "DST, GoI", budget: "₹74 Lakh", period: "2021–26", role: "PI" },
      { title: "Mission Biotech-KISAN – Farmers Partner with Global Science", agency: "DBT, GoI", budget: "₹300 Lakh", period: "2019–23", role: "PI" },
      { title: "Carbon Footprinting – Life Cycle Assessment in Apple Orchards", agency: "NICRA, ICAR", budget: "₹28 Lakh", period: "2019–22", role: "PI" },
      { title: "Digital Data Mining – Spatial Distribution of Agricultural Resources", agency: "NAHEP-ICAR / World Bank", budget: "₹9 Lakh", period: "2022–23", role: "PI" },
    ],
    pubs: { papers: 63, highIF: 16, reviews: 9, books: 4, chapters: 14, booklets: 4 },
    teaching: [],
    trainings: [
      ["Natural Resources Management using RS & GIS (NAHEP & HADP)", "Course Director · 21 days · 2020, 2021, 2023, 2024 and 2025"],
      ["Remote Sensing & Geoinformatics Lab", "Regional coordination of the IIRS-ISRO Outreach Network; GIS/RS training for faculty and students"],
    ],
    extension: [["Soil Information System", "6000+ soil data points across J&K, published openly through the SIS web portal"]],
    innovation: [
      ["Farm Health Technology Pvt. Ltd. (faculty startup)", "₹9 Lakh NIDHI-PRAYAS funding · www.farmhealth.in"],
      ["Farm2i", "Satellite + AI farm management and decision-support app for apple growers"],
      ["WormTonic", "IoT-powered vermicompost flow machine"],
      ["Nitrofix (student startup, advisor)", "Hydrogel-based slow-release nitrogen fertilizer from apple biomass · ₹6 Lakh Mission Yuva"],
    ],
    awards: ["National Geospatial Emerging Faculty Fellow Award — IIT Bombay (2024)", "Excellence in Geospatial Education Award — Esri India (2024)"],
    gallery: [
      ["rsgl-training-room.jpg", "Training at the Remote Sensing & Geoinformatics Lab"],
      ["rsgis-course-poster.jpg", "21-day training on RS & GIS for natural resource management"],
      ["swat-workshop.jpg", "Workshop on SWAT and information-driven soil management"],
      ["isric-training.jpg", "Training on remote sensing in digital soil mapping"],
      ["sis-map.jpg", "Soil Information System web interface"],
      ["farm2i-2.jpg", "Farm2i app — crop health monitoring"],
      ["startup-news.jpg", "Startup recognition"],
      ["guelph-mou-news.jpg", "MoU with the University of Guelph, Canada"],
    ],
  },
  {
    slug: "shahnawaz-rasool", scholar: "https://scholar.google.com/citations?user=ZhFLi8EAAAAJ", name: "Dr. Shahnawaz Rasool", rank: "Associate Professor",
    photo: "shahnawaz-rasool.jpg", email: "srdarskuastk@gmail.com", phone: "+91-7006164196",
    specialization: ["Cropping Systems", "Nutrient Management", "Food Security"], // TODO confirm
    bio: "Dr. Shahnawaz Rasool has led large externally funded projects on food security for tribal farmers, protected cultivation of high-value horticultural crops and the international Cereal Systems Initiative for South Asia.",
    projects: [
      { title: "Technology Intervention for Food Security of Tribal Farmers", agency: "ICAR", budget: "₹568 Lakh", period: "2019–22", role: "PI" },
      { title: "Doubling Farmer Income — Protected Cultivation of High-Value Horticultural Crops", agency: "DST, GoI", budget: "₹41.8 Lakh", period: "2020–21", role: "PI" },
      { title: "Cereal Systems Initiative for South Asia (CSISA) — IRRI/CIMMYT", agency: "BMGF & USAID", budget: "₹100 Lakh", period: "2017–19", role: "PI" },
    ],
    pubs: { papers: 22, highIF: 12, reviews: 5, books: 0, chapters: 21, booklets: 4 },
    teaching: [], trainings: [], extension: [], innovation: [], gallery: [],
  },
  {
    slug: "shaista-nazir", scholar: "https://scholar.google.com/citations?user=7z3GOLAAAAAJ", name: "Dr. Shaista Nazir", rank: "Assistant Professor",
    photo: "shaista-nazir.jpg", email: "drshaista.shy@gmail.com", phone: "+91-7006679090",
    specialization: ["Soil Quality", "Natural Farming"], // TODO confirm
    bio: "Dr. Shaista Nazir studies soil quality and the impact of natural farming on soil health, crop yield and livelihoods, and coordinates national training programmes on soil quality analysis.",
    projects: [
      { title: "Evaluating Impact of Natural Farming on Soil Health, Crop Yield & Livelihoods", agency: "Dept. of Agriculture, GoI", budget: "₹22 Lakh", period: "Ongoing", role: "PI" },
    ],
    pubs: { papers: 39, highIF: 8, reviews: 4, books: 3, chapters: 10, booklets: 1 },
    teaching: [["Ph.D. advisee placed at ICAR-CRIDA, Hyderabad", "Student placement"]],
    trainings: [
      ["ANRF Karyashala: Soil Quality Analysis — Let's Know Our Soils", "Coordinator · 7 days"],
      ["MSME programmes on Soil Science & Natural Resource Conservation", "5 programmes"],
    ],
    extension: [], innovation: [], gallery: [],
  },
  {
    slug: "shakeel-ahmad-mir", scholar: "https://scholar.google.com/citations?user=ni-UHZIAAAAJ", name: "Dr. Shakeel Ahmad Mir", rank: "Professor",
    photo: "shakeel-ahmad-mir.jpg", email: "drshakeelsoils@skuastkashmir.ac.in", phone: "+91-7006163072",
    specialization: ["Soil Chemistry", "Nitrogen Dynamics", "Elemental Analysis"], // TODO confirm
    bio: "Dr. Shakeel Ahmad Mir's research covers nitrogen pollution of soil and water under rice cultivation and the development of liquid foliar fertilizers.",
    projects: [
      { title: "Assessment of N Pollution in Soil & Water due to Rice Cultivation", agency: "J&K DST", budget: "₹8.0 Lakh", period: "Ongoing", role: "PI" },
    ],
    pubs: { papers: 46, highIF: 11, reviews: 8, books: 1, chapters: 4, booklets: 1 },
    teaching: [], trainings: [], extension: [],
    innovation: [
      ["NPKS liquid foliar fertilizer", "Multi-nutrient liquid foliar fertilizer for plants."],
      ["Humic acid synthesis", "From various feedstocks (in progress)."],
    ],
    gallery: [],
  },
  {
    slug: "subhash-chand", scholar: "https://scholar.google.com/citations?user=iKxgAIUAAAAJ", name: "Dr. Subhash Chand", rank: "Professor",
    photo: "subhash-chand.jpg", email: "subhashchandm1@gmail.com", phone: "+91-6375841444",
    specialization: ["Soil Science"], // TODO add specialization
    bio: "Dr. Subhash Chand is a Professor of Soil Science and the Division's most prolific author of books, with 28 books to his credit.",
    projects: [],
    pubs: { papers: 9, highIF: 1, reviews: 2, books: 28, chapters: 0, booklets: 6 },
    teaching: [], trainings: [], extension: [], innovation: [], gallery: [],
  },
  {
    slug: "uzma-bashir", scholar: "", name: "Dr. Uzma Bashir", rank: "Professor",
    photo: "uzma-bashir.jpg", email: "ruzmass@gmail.com", phone: "+91-9596224602",
    specialization: ["Soil Test Crop Response (STCR)", "Soil Fertility"], // TODO confirm
    bio: "Dr. Uzma Bashir works on soil test–based fertilizer recommendations under the ICAR All India Coordinated Research Project on Soil Test Crop Response.",
    projects: [
      { title: "ICAR-AICRP on Soil Test Crop Response (STCR)", agency: "ICAR-IISS, Bhopal", budget: "₹35 Lakh", period: "Ongoing", role: "PI" },
    ],
    pubs: { papers: 14, highIF: 2, reviews: 1, books: 0, chapters: 0, booklets: 10 },
    teaching: [],
    trainings: [["Soil Testing Skills Development (Soil Testing Mini Lab)", "Coordinator · 1 week, two rounds"]],
    extension: [["Mentor, private Soil Testing Laboratory entrepreneurs", "Shopian and Srinagar"]],
    innovation: [],
    gallery: [],
  },
];

// ---- Laboratories (HADP Project 19 facility) -----------------
// members: names as given in the lab presentation
export const LABS = [
  {
    id: "aetal", code: "Lab 01", name: "Advanced Elemental & Trace Analysis Laboratory", short: "AETAL",
    purpose: "Quantification of metals, metalloids and nutrients across environmental, geological and biological matrices.",
    instruments: [
      ["Atomic Absorption Spectrophotometer (AAS)", "Flame & graphite furnace; 70+ elements at ppb–ppm levels"],
      ["ICP – Mass Spectrometer (ICP-MS)", "Ultra-trace multi-element & isotopic analysis; ppt-level detection"],
      ["ICP – Optical Emission Spectrometer (ICP-OES)", "Simultaneous multi-element analysis of major & trace elements"],
      ["MP-AES (Microwave Plasma AES)", "N₂ plasma; sub-ppb multi-element; low running cost; no combustible gases"],
      ["CHNSO Elemental Analyser (planned 2026)", "Flash combustion; simultaneous C, H, N, S, O; TOC/TIC"],
      ["UV-Visible Spectrophotometer", "Colorimetric assays; water quality indices"],
      ["Ion Chromatograph", "Anions (F⁻, Cl⁻, NO₃⁻, SO₄²⁻, PO₄³⁻) and cations"],
    ],
    capabilities: ["Soil organic carbon by direct combustion (Dumas)", "C:N ratio for organic matter quality", "Multi-element soil nutrition (Ca, Mg, K, Fe, Mn, Zn, B)", "Heavy metal profiling in soil, water, food and sediment", "Fluoride, nitrate, arsenic and sulphate in drinking water"],
    head: "Dr. Shakeel A. Mir", members: ["Dr. Shabir A. Bangroo", "Dr. M. H. Chesti", "Dr. Uzma Bashir", "Dr. Shaista Nazir", "Dr. Shahnawaz Rasool"],
  },
  {
    id: "ocral", code: "Lab 02", name: "Organic Chemistry & Residue Analysis Laboratory", short: "OCRAL",
    purpose: "Detection and quantification of pesticide residues, pharmaceuticals, metabolites and organic pollutants.",
    instruments: [
      ["GC – Tandem Mass Spectrometer (GC-MS/MS)", "300+ pesticide residues; VOCs; environmental pollutants; aroma compounds"],
      ["High Performance Liquid Chromatograph (HPLC)", "Phenolics, vitamins, antibiotics, dyes; UV/DAD/fluorescence detection"],
      ["Liquid Chromatograph – Mass Spectrometer (LC-MS)", "Metabolomics; pharmaceutical analysis; peptide identification"],
    ],
    capabilities: ["Pesticide MRL compliance for export produce", "Food adulterant and mycotoxin analysis", "Metabolomics of saffron, walnut and apple", "Antibiotic residues in water and soil"],
    head: "Dr. Javid A. Sofi", members: ["Dr. Amir Hussain", "Dr. Shakeel A. Mir", "Dr. Shahnawaz Rasool", "Dr. Shabir A. Bangroo", "Dr. Adil"],
  },
  {
    id: "mcsl", code: "Lab 03", name: "Materials Characterisation & Spectroscopy Laboratory", short: "MCSL",
    purpose: "Crystal structure, mineral identity, surface chemistry and optical properties of soils, rocks and nanomaterials.",
    instruments: [
      ["X-Ray Diffractometer (XRD)", "Crystal phase ID; mineralogy; Scherrer crystallite size (1–100 nm)"],
      ["Fourier Transform Infrared Spectrometer (FTIR)", "Functional groups; clay mineral fingerprinting; organic matter"],
      ["UV-Visible Spectrophotometer (optical mode)", "Surface plasmon resonance; optical bandgap"],
      ["Spectroradiometer", "Reflectance spectra 350–2500 nm; spectral library creation"],
    ],
    capabilities: ["Clay mineralogy (kaolinite, smectite, illite)", "Nanomaterial synthesis confirmation", "Soil organic matter quality indices", "Remote sensing spectral ground truth"],
    head: "Dr. Shabir A. Bangroo", members: ["Dr. Javid A. Bhat", "Dr. Shakeel A. Mir", "Dr. Javid A. Sofi", "Dr. Abid Hussain"],
  },
  {
    id: "rsgl", code: "Lab 04", name: "Remote Sensing & Geoinformatics Laboratory", short: "RSGL",
    purpose: "Landscape-scale spatial analysis for agriculture, environment, disaster risk and climate adaptation.",
    instruments: [
      ["Spectroradiometer (field & lab)", "In-situ canopy, soil and water reflectance; satellite ground truth"],
      ["Remote sensing software suite (ERDAS / ENVI)", "Image processing; classification; change detection"],
      ["GIS software suite (ArcGIS / QGIS)", "Spatial modelling; watershed analysis; land use mapping"],
      ["GPS & field data acquisition units", "Ground control points; georeferenced soil sampling"],
      ["Image processing workstations", "High-performance raster/vector analysis"],
    ],
    capabilities: ["Digital soil mapping", "Crop stress and yield estimation", "Glacier retreat and snow cover mapping", "Landslide susceptibility mapping", "Flood inundation and drought monitoring"],
    head: "Dr. Shabir A. Bangroo", members: ["Dr. Shazia Ramzan", "Dr. Javid A. Bhat", "Dr. M. Iqbal Bhat"],
  },
  {
    id: "sphpl", code: "Lab 05", name: "Soil Physics & Hydraulic Properties Laboratory", short: "SPHPL",
    purpose: "Characterisation of soil water retention, hydraulic conductivity, texture and pore structure.",
    instruments: [
      ["PARIO automated particle size analyser", "Full particle-size curve 1–63 µm; ISP+ method; unattended operation"],
      ["HYPROP", "Soil water characteristic (moisture release) curves; ASTM D6836"],
      ["KSAT", "Saturated hydraulic conductivity; falling/constant head"],
      ["TEROS 31 tensiometer", "Point water potential –85 to +50 kPa"],
      ["Soil moisture release apparatus", "Pressure plate / hanging water column"],
    ],
    capabilities: ["Runoff and infiltration modelling inputs", "Unsaturated hydraulic conductivity curves", "Soil pore size distribution", "Landslide pore-pressure modelling"],
    head: "Dr. Mohd Ayub Bhat", members: ["Dr. Rihana Rasool", "Dr. Sartaj", "Dr. M. H. Chesti"],
  },
  {
    id: "smmbl", code: "Lab 06", name: "Soil Microbiology & Molecular Biology Laboratory", short: "SMMBL",
    purpose: "Community profiling, functional gene quantification, enzyme activity, biocontrol and biofertilizer research.",
    instruments: [
      ["Thermal Cycler – PCR", "16S rRNA, ITS and functional genes (nifH, amoA, ARGs)"],
      ["Gel Documentation System", "Band visualisation; fragment sizing; DNA quality"],
      ["Laminar Flow Cabinet (Class II, BSL-2)", "Aseptic culture work and microbial isolation"],
      ["Refrigerated Centrifuge", "Cell harvest; DNA/protein extraction"],
      ["Microbiological incubators (BOD, shaker)", "Controlled growth; enzyme assays; bioassays"],
      ["Deep Freezer (–80 °C)", "Culture and DNA archiving"],
      ["Spectrophotometer (OD / enzymatic)", "Microbial enumeration; urease and dehydrogenase assays"],
    ],
    capabilities: ["Soil microbiome profiling (16S rRNA amplicon)", "Antibiotic resistance gene mapping", "Biofertilizer strain characterisation", "Nanotoxicity bioassays"],
    head: "Dr. Aziz Mujtaba", members: ["Dr. Javid A. Sofi", "Dr. Uzma Bashir", "Dr. Shabir A. Bangroo", "Dr. Subhash Chand"],
  },
  {
    id: "ngsl", code: "Lab 07", name: "Nanotechnology & Green Synthesis Laboratory", short: "NGSL",
    purpose: "Synthesis and characterisation of metal and metal-oxide nanoparticles for nano-agri, nano-remediation and biosensors.",
    instruments: [
      ["XRD", "Crystallite size and phase confirmation of AgNP, ZnO, TiO₂, Fe₃O₄"],
      ["FTIR", "Capping agent and surface functionalisation"],
      ["UV-Vis Spectrophotometer", "SPR peaks; optical bandgap"],
      ["ICP-MS / AAS", "Elemental purity; dissolution kinetics"],
      ["HPLC / LC-MS", "Loading efficiency; release kinetics"],
      ["PCR / Gel documentation", "Nanotoxicity effects on microbial DNA"],
      ["Centrifuge, sonicator, hot-plate stirrers", "Synthesis, dispersion and separation"],
    ],
    capabilities: ["Green synthesis using Kashmir plant extracts", "Nano-fertilizer and nano-pesticide carriers", "Heavy metal nano-remediation (nZVI, biochar)", "Colorimetric nano-biosensors for As, Pb, Hg"],
    head: "Dr. Javid A. Sofi", members: ["Dr. Shakeel A. Mir", "Dr. Mumtaz", "Dr. Shabir A. Bangroo"],
  },
  {
    id: "ewql", code: "Lab 08", name: "Environmental & Water Quality Laboratory", short: "EWQL",
    purpose: "Monitoring of heavy metals, anions, organic pollutants and microbial contaminants in water, soil and air.",
    instruments: [
      ["Ion Chromatograph", "F⁻, Cl⁻, NO₂⁻, NO₃⁻, SO₄²⁻, PO₄³⁻ in water, soil extracts and air"],
      ["ICP-MS", "As, Pb, Cd, Hg, Cr, Se, U at ppt levels"],
      ["AAS", "Cu, Zn, Fe, Mn, Ni, Co, Ca, Mg"],
      ["GC-MS/MS", "Organochlorines, PAHs, PCBs, VOCs"],
      ["UV-Vis Spectrophotometer", "COD, turbidity, water quality indices"],
      ["TEROS 31 tensiometer", "Vadose-zone contamination studies"],
      ["PCR system", "Waterborne pathogen eDNA; coliform markers"],
    ],
    capabilities: ["Drinking water safety compliance (BIS / WHO)", "Industrial effluent characterisation", "Agricultural runoff pollution profiling", "Groundwater arsenic and fluoride mapping"],
    head: "Dr. Inayat Mustafa Khan", members: ["Dr. Uzma Bashir", "Dr. Javid A. Bhat", "Dr. S. Raina", "Dr. Subhash Chand"],
  },
  {
    id: "fnal", code: "Lab 09", name: "Food & Nutraceutical Analysis Laboratory", short: "FNAL",
    purpose: "Food safety testing, bioactive compound profiling, authenticity verification and nutritional characterisation.",
    instruments: [
      ["HPLC (UV, DAD, fluorescence)", "Vitamins, carotenoids, phenolics, mycotoxins"],
      ["LC-MS", "Metabolomics; food authenticity"],
      ["GC-MS/MS", "Pesticide residues; aroma and fatty acid profiling"],
      ["FTIR", "Rapid adulteration screening of honey, oil and spices"],
      ["CHNSO Elemental Analyser", "Protein by Dumas method; C, N, S in food and feed"],
      ["MP-AES", "Mineral profiling (Fe, Zn, Ca, Mg, K, B, Si)"],
      ["UV-Vis Spectrophotometer", "Antioxidant capacity (DPPH, FRAP); colour; Brix"],
    ],
    capabilities: ["Saffron authentication and grading (ISO 3632)", "Walnut, apple and cherry nutritional profiling", "Pesticide MRL testing for export", "Nutraceutical and functional food development"],
    head: "Dr. Javid A. Sofi", members: ["Dr. Muzaffar A. Malik", "Dr. Shabir A. Bangroo", "Dr. Shakeel A. Mir", "Dr. Inayat Mustafa Khan"],
  },
  {
    id: "gml", code: "Lab 10", name: "Geochemistry & Mineralogy Laboratory", short: "GML",
    purpose: "Rock and mineral characterisation, soil genesis, sediment analysis and geological survey support.",
    instruments: [
      ["XRD", "Mineral phase identification; clay mineral quantification"],
      ["FTIR", "Clay mineral fingerprinting"],
      ["ICP-MS (isotopic mode)", "Isotope ratios; sediment provenance"],
      ["ICP-OES", "Major element geochemistry"],
      ["CHNSO Elemental Analyser", "TOC, TIC, C:N in sediments and paleosols"],
      ["PARIO", "Sediment and loess particle size distribution"],
      ["AAS", "Trace metal geochemistry"],
    ],
    capabilities: ["Quaternary sediment characterisation", "Soil parent material and genesis studies", "Mineral weathering sequences", "Geological hazard material analysis"],
    head: "Dr. Shabir A. Bangroo", members: ["Dr. Muzaffar A. Malik", "Dr. Javid A. Sofi", "Dr. M. Iqbal Bhat", "Dr. Shaista Nazir", "Dr. Adil"],
  },
];

// Map lab-presentation spellings to faculty profile slugs
export const NAME_TO_SLUG = {
  "Dr. Shakeel A. Mir": "shakeel-ahmad-mir", "Dr. Shabir A. Bangroo": "shabir-ahmed-bangroo", "Dr. Uzma Bashir": "uzma-bashir",
  "Dr. Shaista Nazir": "shaista-nazir", "Dr. Shahnawaz Rasool": "shahnawaz-rasool", "Dr. Javid A. Sofi": "javid-a-sofi",
  "Dr. Javid A. Bhat": "javid-a-bhat", "Dr. Aziz Mujtaba": "aziz-mujtaba", "Dr. Subhash Chand": "subhash-chand",
  "Dr. Inayat Mustafa Khan": "inayat-mustafa-khan",
};

// ---- Analytical services (by sample type) --------------------
export const SERVICES = [
  ["Soil", "Soil Health Card analysis (pH, EC, OC, N, P, K, S, Zn, Fe, Mn, Cu, B), complete macro- and micronutrient profiling, soil organic carbon by combustion, texture (PARIO), water retention (HYPROP), hydraulic conductivity (KSAT), clay mineralogy (XRD) and biological health (microbial biomass, enzymes).", ["aetal", "sphpl", "mcsl", "smmbl"]],
  ["Plant tissue & leaf", "Leaf and tissue nutrient analysis for orchards and field crops, multi-element profiling by MP-AES / ICP-OES, total N and protein (CHNSO).", ["aetal", "fnal"]],
  ["Water", "Irrigation water suitability (EC, pH, SAR, RSC, anions, heavy metals), drinking water testing against BIS 10500 / WHO parameters, lake and river monitoring, waterborne pathogen eDNA.", ["ewql", "aetal"]],
  ["Fertilizers, manures & compost", "Nutrient content verification of chemical and organic fertilizers, compost and vermicompost quality, microbial profiling of biofertilizers.", ["aetal", "smmbl"]],
  ["Food, spices & produce", "Pesticide residue (MRL) testing for export, saffron grading (ISO 3632), adulteration screening, mycotoxins, mineral and nutritional labelling analysis.", ["fnal", "ocral"]],
  ["Environmental & effluent", "Industrial effluent compliance (CPCB / J&K PCB parameters), heavy metals in soils and sediments, PAHs and organic pollutants, air particulate metals.", ["ewql", "ocral"]],
  ["Minerals, rocks & materials", "XRD phase identification, FTIR functional groups, major and trace element geochemistry, nanoparticle characterisation packages.", ["gml", "mcsl", "ngsl"]],
  ["Geospatial & mapping", "Land use / land cover maps, watershed delineation, soil and fertility maps, disaster risk mapping, crop area estimation.", ["rsgl"]],
];

// ---- Fee schedule ---------------------------------------------
// price: set to a string such as "₹ 300". Leave "" to show "—".
export const FEES = [
  {
    group: "Soil testing packages", rows: [
      ["S1", "Basic Soil Test", "pH, EC, Organic Carbon, available N, P, K", "5 days", ""],
      ["S2", "Soil Health Card (12 parameters)", "S1 + Sulphur, Zn, Fe, Cu, Mn, B", "7 days", ""],
      ["S3", "Comprehensive Soil Fertility", "S2 + exchangeable Ca, Mg, CEC, texture", "10 days", ""],
      ["S4", "Orchard Soil Package", "S2 at two depths (0–30, 30–60 cm) + fertilizer recommendation for fruit crops", "10 days", ""],
      ["S5", "Soil Physical Package", "Texture (PARIO), bulk density, water retention (HYPROP), Ksat", "15 days", ""],
      ["S6", "Soil Biological Health", "Microbial biomass carbon, dehydrogenase, urease, basal respiration", "15 days", ""],
    ],
  },
  {
    group: "Plant tissue", rows: [
      ["P1", "Leaf Nutrient Analysis", "N, P, K, Ca, Mg, S", "7 days", ""],
      ["P2", "Complete Leaf Analysis", "P1 + Zn, Fe, Cu, Mn, B", "10 days", ""],
    ],
  },
  {
    group: "Water", rows: [
      ["W1", "Irrigation Water Suitability", "pH, EC, Ca, Mg, Na, CO₃, HCO₃, Cl, SAR, RSC", "5 days", ""],
      ["W2", "Drinking Water (BIS 10500)", "Physico-chemical parameters, anions and heavy metals", "10 days", ""],
      ["W3", "Heavy Metals in Water", "As, Pb, Cd, Cr, Ni, Hg by ICP-MS", "10 days", ""],
    ],
  },
  {
    group: "Fertilizer, manure & compost", rows: [
      ["F1", "Organic Manure / Compost", "pH, EC, OC, N, P, K, C:N ratio", "10 days", ""],
      ["F2", "Fertilizer Quality Verification", "Declared nutrient content (N, P, K, S, Zn etc.)", "10 days", ""],
    ],
  },
  {
    group: "Food, residue & advanced instrumentation", rows: [
      ["A1", "Pesticide Residue Screen", "Multi-residue GC-MS/MS screen", "15 days", ""],
      ["A2", "Saffron Quality Grading", "Crocin, picrocrocin, safranal (ISO 3632)", "10 days", ""],
      ["A3", "XRD Mineral Identification", "Per sample, phase identification", "15 days", ""],
      ["A4", "FTIR Spectrum", "Per sample", "7 days", ""],
      ["A5", "Nanoparticle Characterisation", "XRD + FTIR + UV-Vis package", "15 days", ""],
    ],
  },
];
