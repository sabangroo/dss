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
    innovation: [
      ["Real-Time Soil Carbon Monitoring Device (registered design)", "Government of India design registration No. 456766-001, dated 26 April 2025 (Class 15-03), with nine co-designers."],
    ],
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
      ["Hybrid Energy IoT Biochar Pyrolyzer (registered design)", "Government of India design registration No. 495566-001, dated 20 March 2026 (Class 23-03), with eight co-designers."],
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
    photo: "shahnawaz-rasool.jpg", email: "srdar@skuastkashmir.ac.in", phone: "+91-7006164196",
    specialization: ["Conservation Agriculture", "Climate-Resilient Technologies", "Natural Resource Management", "Biofortification"],
    bio: "Dr. Shahnawaz Rasool Dar is a soil scientist specializing in conservation agriculture, climate-resilient agricultural technologies, natural resource management and biofortification. He has worked with IRRI (Philippines), CIMMYT (Mexico) and SKUAST-Kashmir, and is a Certified Crop Adviser of the American Society of Agronomy.",
    roles: [
      "Research and project implementation",
      "Teaching and academics",
      "Laboratory management and scientific analysis",
      "Agricultural extension and capacity building",
      "Institutional administration and stakeholder coordination",
    ],
    awards: [
      "Certified Crop Adviser, American Society of Agronomy",
      "Recognition by the Government of India for artificial-glacier water harvesting and agricultural development of tribal farming communities",
      "Team member of the committee headed by Dr. R. K. Malik that received the Derek Tribe Award 2015 (Crawford Fund, Australia)",
      "ICAR recognition for Doubling Farmers' Income in the tribal region",
      "ICAR recognition for 105 success stories securing the livelihoods of tribal farming communities",
      "Two national awards for first position and two for second position in agricultural technology demonstration",
      "Lead paper on Transforming farming in the eastern IGP through conservation agriculture, Third International Agronomy Congress (2012)",
      "Five recognitions by the Ladakh Autonomous Hill Development Council for contributions to the livelihood security of small and marginal farmers",
    ],
    projects: [
      { title: "Technological Intervention for Improving Food, Income Security and Livelihood of Himalayan Tribes", agency: "ICAR", budget: "₹570 Lakh", period: "2019–22", role: "PI" },
      { title: "Doubling Farmers' Income by Protected Cultivation", agency: "DST, GoI", budget: "₹40 Lakh", period: "2020–21", role: "PI" },
      { title: "Cereal Systems Initiative for South Asia (CSISA), led by IRRI–CIMMYT", agency: "BMGF & USAID", budget: "₹3500 Lakh", period: "2017–19", role: "PI" },
      { title: "Improved Rice-based Rainfed Agriculture System, led by IRRI", agency: "BMGF", budget: "₹20 Lakh", period: "", role: "" },
      { title: "Climate Change Impact on Erosion Processes, Carbon Sequestration and Crop Productivity in Cold Arid Agro-Ecosystem", agency: "NICRA-ICAR", budget: "₹40 Lakh", period: "", role: "" },
      { title: "Small Farm Mechanization for Small Landholders of the Cold Arid Tribal Farming Community", agency: "ICAR", budget: "", period: "", role: "" },
      { title: "Hortipastoral System: an Alternative Agricultural System for the Tribal Farming Community", agency: "ICAR", budget: "", period: "", role: "" },
    ],
    pubs: { papers: 32, highIF: 19, reviews: 3, books: 2, chapters: 18, booklets: 14 },
    teachingCourses: [
      "Analytical Techniques and Instrumental Methods in Soil and Plant Analysis",
      "Soil Resource Management",
      "Management of Problematic Soils and Waters",
      "Soil and Chemical Laboratory Techniques",
    ],
    teaching: [["Student guidance", "Major Advisor to 5 students and Co-Advisor to 8 students"]],
    trainings: [
      ["Direct-seeded rice and machine-transplanted rice", "Training of master trainers"],
      ["Precision nutrient management", "Training of master trainers"],
      ["Mat-type nursery raising for mechanical rice transplanting", "Training of master trainers"],
      ["Crop diversification under rain-fed ecologies", "Training of master trainers"],
      ["Stress-tolerant rice varieties and crop establishment", "Training of master trainers"],
      ["Quality demonstrations and research data management", "Training of master trainers"],
    ],
    extension: [
      ["Conservation agriculture in cereal systems", "210 farmer-participatory wheat trials covering 2,126 farmers, and 187 rice demonstrations and trials covering 921 farmers, on zero tillage, direct-seeded rice, transplanting, weed, nutrient and irrigation management."],
      ["Large-scale technology trials", "4,145 zero-tillage wheat trials (38,500 acres), 630 direct-seeded rice trials (5,500 acres), 210 mechanized non-puddled transplanting trials (750 acres), 127 laser land-levelling trials (1,500 acres), 195 double zero-tillage rice–wheat trials (1,500 acres) and 145 residue-management trials (500 acres)."],
      ["Service-based technology delivery", "Created 450 service providers for zero-tillage wheat, mechanical rice transplanting, laser land levelling, direct-seeded rice and herbicide application."],
      ["Cold-arid agriculture in Ladakh", "303 frontline demonstrations on high-yielding wheat, barley and oats, irrigation scheduling, vegetables under mulch and low tunnels, small farm mechanization and soil health. Improved CIMMYT and ICAR wheat and barley varieties raised wheat yields by 15–25%."],
      ["Soil health services", "Soil testing and advisories in 14 villages for more than 400 farmers, 400 Soil Health Cards, 8 soil-health camps and 7 soil-health campaigns."],
      ["Bio-drainage and water conservation", "300 acres of farmer-participatory bio-drainage trials on waterlogged land in Haryana, and promotion of vermicomposting, soil-moisture conservation and water-saving practices."],
      ["Training and tribal livelihoods", "184 training programmes for farmers, farm women, rural youth and extension personnel. Principal Investigator of the ICAR Kargil livelihood project covering more than 4,000 beneficiaries, and developer of 5 model villages with market links to Chandigarh and Delhi."],
    ],
    innovation: [
      ["Artificial-glacier water harvesting, Ladakh", "Winter water stored as ice under shade and released in early spring: a 45-day extra water window, wheat sown about 40 days earlier, and about 30% more local food-grain production."],
      ["Power-tiller zero-tillage wheat sowing", "Small-farm machinery for timely, reduced-tillage wheat sowing; 4,145 trials across 38,500 acres gave 0.59–0.90 t/ha more grain than conventional tillage."],
      ["Direct-seeded rice", "A resource-conserving alternative to puddled transplanting, demonstrated in 630 farmer trials across 5,500 acres of the Eastern Indo-Gangetic Plains."],
      ["Mat-type nursery and mechanized non-puddled transplanting", "Helped develop and commercialize mechanized transplanting; 210 trials across 750 acres and training of farmers, scientists and service providers across South Asia."],
      ["Laser land levelling", "Precision levelling for uniform irrigation and better nutrient-use efficiency in rice–wheat systems; 127 trials across 1,500 acres."],
      ["Bio-drainage of waterlogged and saline soils", "Tree- and vegetation-based reclamation of degraded land, with 300 acres of farmer trials in Haryana and carbon-sequestration benefits."],
    ],
    gallery: [
      ["sr-ladakh-farmers.jpg", "With farmers in cold-arid Ladakh"],
      ["sr-drones-training.jpg", "Training on agricultural drones for crop protection and assessment"],
      ["sr-lab.jpg", "Laboratory analysis"],
      ["sr-irri-field.jpg", "Rice field trials at IRRI, Philippines"],
    ],
  },
  {
    slug: "shaista-nazir", scholar: "https://scholar.google.com/citations?user=7z3GOLAAAAAJ", name: "Dr. Shaista Nazir", rank: "Assistant Professor",
    photo: "shaista-nazir.jpg", email: "drshaistanazir@skuastkashmir.ac.in", phone: "+91-9419077703",
    specialization: ["Soil Quality", "Natural Farming"], // TODO confirm
    bio: "Dr. Shaista Nazir studies soil quality and the impact of natural farming on soil health, crop yield and livelihoods, and coordinates national training programmes on soil quality analysis.",
    projects: [
      { title: "Evaluating Impact of Natural Farming on Soil Health, Crop Yield & Livelihoods", agency: "CRG under NMNF, Dept. of Agriculture, GoI", budget: "₹22 Lakh", period: "Ongoing", role: "PI" },
    ],
    pubs: { papers: 39, highIF: 8, reviews: 4, books: 4, chapters: 10, booklets: 1 },
    bookList: [
      ["", "Shaista Nazir", "Practical Manual for Measurement of Soil Physical Properties", ""],
      ["", "Shaista Nazir, Shazia Ramzan, Rehana Rasool, Shabir A. Bangroo, Ajaz Masood", "Techniques for Plant Analysis", ""],
      ["", "Shaista Nazir Bhat, Subhash Chand Maderna, Hanuman Lal Verma", "Basics of Natural Farming", "International Books and Periodicals Supply Service, Delhi"],
      ["", "Muneer Ahmad Bhat, Aziz Mujtaba Aezum, Shaista Nazir, Gulzar Ahmad Bhat, Tahmina Mushtaq", "Natural and Organic Farming Systems: Science, Sustainability, and Innovations for Resilient Agroecosystems", "Agri Root Publication House"],
    ],
    projectStaff: [["Dr. Aanisa Manzoor", "Specialization: soil quality and heavy metal quantification"]],
    teachingCourses: [
      "Soil Physics (Soil-501)",
      "Soil Fertility and Fertilizer Use (Soil-502)",
      "Soil Chemistry (Soil-503)",
      "Soil, Water and Air Pollution (Soil-508)",
      "Remote Sensing and GIS Techniques for Soil and Crop Studies (Soil-509)",
      "Soil Survey and Land Use Planning (Soil-513)",
      "Recent Trends in Soil Physics (Soil-601)",
      "Modern Concepts in Soil Fertility (Soil-602)",
      "Physical Chemistry of Soils (Soil-603)",
      "Application of Various Remote Sensing Techniques (SS-SK-314)",
      "Fundamentals of Soil Science (SS-111, RC-SS-05, SS-211)",
      "RS/GIS Applications in Agricultural Meteorology (AGM-510)",
    ],
    teaching: [
      ["Sania Shabir (M.Sc.)", "Placed as International Visiting Researcher, CGIAR – Alliance of Bioversity International & CIAT, Colombia"],
      ["Raeesa (Ph.D.)", "Research scholar, placed at ICAR-CRIDA, Hyderabad"],
    ],
    trainings: [
      ["ANRF Karyashala: Soil Quality Analysis — Let's Know Our Soils", "Coordinator · 7 days"],
      ["MSME programmes on Soil Science & Natural Resource Conservation", "5 programmes"],
      ["Quality Analysis of Organic Manures and Composts", "MSME training programme · 7 days"],
      ["Analysis of Water for Irrigation in Agriculture", "MSME training programme · 7 days"],
    ],
    extension: [],
    lectures: [
      ["Natural Farming and Soil Health Management", "ESDP training on Natural Farming for Sustainable Agriculture", "6 Feb 2026"],
      ["Macronutrients in Crop Production: Roles, Deficiencies and Sources", "E-MDP training on INM: A Tool for Long-Term Soil Health Management", "30 Dec 2025"],
      ["Soil and Nutrient Management in Apple Orchards", "HADP training on Technology Intervention for Sustainable Farming and Soil Health Management", "29 Sep 2025"],
      ["Land Capability Classification and Suitability Assessment", "HADP hands-on training on Soil Surveying and Mapping", "20 Sep 2025"],
      ["Soil Health Management for Sustainable Horticulture and Allied Enterprises", "21-day Summer School, KVK Baramulla – CITH", "17 Jul 2025"],
      ["Crop Production Systems", "Natural Farming training by SAMETI (DoE)", "18 Apr 2025"],
      ["Soil Health Management", "Natural Farming training by SAMETI (DoE)", "17 Apr 2025"],
      ["Natural Farming: Package of Practices", "Natural Farming training by SAMETI (DoE) for State and District officials", "14 Mar 2025"],
      ["Sulphur and Iron Forms in Irrigation Water and Their Determination", "E-MDP training on Analysis of Water for Irrigation in Agriculture", "21 Feb 2025"],
      ["Sodium Adsorption Ratio (SAR): Effects and Laboratory Determination", "E-MDP training on Analysis of Water for Irrigation in Agriculture", "20 Feb 2025"],
      ["Total Dissolved Solids in Irrigation Water: Source and Laboratory Determination", "E-MDP training on Analysis of Water for Irrigation in Agriculture", "19 Feb 2025"],
      ["Quality Standards of Irrigation Water for Agriculture, and Facilities Available in the Division", "E-MDP training on Analysis of Water for Irrigation in Agriculture", "17 Feb 2025"],
    ],
    pamphlets: [
      "Leaf Testing for Plant Nutrients",
      "Soil Testing for Plant Nutrients",
      "Tissue Testing for Nutrient Analysis",
      "Fertilizer Management in Apple",
      "Leaf Sampling",
      "Quick Testing of Fertilizers",
      "Soil Conservation: It Doesn't Cost, It Saves",
      "Zero Budget Natural Farming: A Back-to-Basics Approach",
    ],
    innovation: [
      ["Chelated gluconate fertilizers from renewable organic sources", "Synthesis and characterization of gluconate fertilizer from banana peel, apple pomace, corn cob and maize kernels by an oxidation method."],
      ["Remote sensing and ensemble modelling for soil moisture", "Estimating soil moisture from multi-sensor, high-resolution optical and passive microwave data, with an ensemble model built on spectral indices and validated against ground data and drought indices."],
    ],
    gallery: [
      ["sn-lab-cabinet.jpg", "Laboratory work"],
      ["sn-lab-analysis.jpg", "Sample analysis in the laboratory"],
      ["sn-orchard-field.jpg", "Field observations in an orchard intercrop"],
      ["sn-field-work.jpg", "Field work"],
    ],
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
    specialization: ["Soil Fertility", "Soil Chemistry", "Soil Microbiology", "Plant Nutrition", "Soil Pollution"],
    bio: "Dr. Subhash Chand is a Professor of Soil Science and the Division's most prolific author, with 28 books authored or edited on soil science, natural farming, nanotechnology and climate change. He is co-designer of two registered designs: a real-time soil carbon monitoring device and a hybrid-energy IoT biochar pyrolyzer.",
    awards: [
      "SCSI Book Award 2024, 33rd National Conference of the Soil Conservation Society of India (PAU Ludhiana)",
      "Nominated for the Leadership Award 2023, Soil Conservation Society of India",
      "Convener, National Conference on Living with Nature: Soil, Water and Society in Ecosystem Conservation (LNSWSEC-2024), IASWC and ICAR-IISWC, Dehradun",
      "Elected Member, Executive Committee, Indian Association of Soil and Water Conservationists, Dehradun (2022–23)",
    ],
    projects: [],
    pubs: { papers: 9, highIF: 1, reviews: 2, books: 28, chapters: 0, booklets: 16 },
    bookList: [
      [2007, "Subhash Chand", "Dictionary of Soil Science", "Daya Publisher, New Delhi"],
      [2014, "Subhash Chand", "Terminology of Soil Fertility, Fertilizers and Organics", "Astral International & Daya Publisher, New Delhi"],
      [2015, "Subhash Chand", "Questions on Soil Science and General Knowledge", "CBS Publisher, New Delhi"],
      [2015, "Subhash Chand", "Climate Change, Agricultural and Soil Technologies for Sustainable Development and Social Security", "CBS Publisher, New Delhi"],
      [2016, "Subhash Chand, Sartaj A. Wani", "Organic Farming: Concept, Applications and Advances", "Astral International, New Delhi"],
      [2017, "Subhash Chand, Lal Singh, Parmeet Singh", "Sustainable Agriculture, Food Security and Climate Change", "Daya Publisher, New Delhi"],
      [2019, "Subhash Chand", "Integrated Nutrient Management for Sustainable Agriculture", "Astral International, New Delhi"],
      [2023, "Subhash Chand", "Impact of Global Climate Change on Agriculture", "International Books & Periodical Supply Service, Delhi"],
      [2023, "Kawaljeet Kaur, Anupam Singh, Hina Upadhyay, Subhash Chand", "Facts for General Agriculture", "NIPA GENX, New Delhi"],
      [2023, "Kawaljeet Kaur, S. S. Kurup, N. Baldoni, S. Subramaniam, Subhash Chand", "Question Bank on Agriculture for Competitive Exams", "International Books & Periodical Supply Service, Delhi"],
      [2023, "Kawaljeet Kaur, Subhash Chand, Dheer Pratap, Akash Bhargava", "Dry Land Agriculture and Watershed Management", "Satish Serial Publishing House, Delhi"],
      [2023, "Kawaljeet Kaur, Preetpal Singh, S. Subramaniam, Subhash Chand", "Competitive Book on Soil Science, Horticulture and GPB", "Satish Serial Publishing House, Delhi"],
      [2023, "Kawaljeet Kaur, Preetpal Singh, S. Subramaniam, Subhash Chand", "Soil and Water Engineering: A Glossary", "Satish Serial Publishing House, Delhi"],
      [2023, "Subhash Chand", "Question Bank on Soil Science & GK for Competitive Exams", "Jaya Publishing House"],
      [2024, "Subhash Chand", "Soil Science: A Competitive Approach", "Satish Serial Publishing House, Delhi"],
      [2024, "Subhash Chand, J. A. Wani, Sumati Narayan, Raj Narayan, Amit Kumar", "Natural Farming: A Rising Concept", "International Books & Periodical Supply Service, Delhi"],
      [2024, "F. A. Lone, Subhash Chand, Suraj Kumar, Bhawani Singh, Azra", "Environmental Science and Soil Ecology: A Glossary", "Satish Serial Publishing House, Delhi"],
      [2024, "S. K. Raina, G. H. Mir, Subhash Chand", "Practical Manual on Basic Concepts in Laboratory Techniques", "Elite Publisher, New Delhi"],
      [2024, "Hanuman Lal, Surya Rathore, Subhash Chand", "Fundamentals of Agricultural Extension Education", "Satish Serial Publishing House, Delhi"],
      [2024, "Suraj Kumar, Bhawani Singh, Harikesh Kumar, Nikhil Chandel, Subhash Chand", "Modern Farming: A Path to Sustainable Agriculture", "Satish Serial Publishing House, Delhi"],
      [2025, "Sheikh Amjid, Subhash Chand, Muzaffar Ahmad Malik, Shabir Ahmad Bangroo", "Nanotechnologies for Agriculture: Advances & Perspectives", "Satish Serial Publishing House"],
      [2025, "Parmeet Singh, Moneesa Bashir, Shayista Fayaz, Subhash Chand", "Regenerative Agriculture: Ecology and Precision Tools", "Satish Serial Publishing House"],
      [2025, "Kawaljeet Kaur, Subhash Chand, Rishi Richa, Govind Kumar Kapuriya, Manish Chopra, Gajveer Meena", "Agriculture Success: A Review", "Elite Publishing House"],
      [2025, "S. K. Raina, Subhash Chand, Shakeel A. Mir", "Soil Science: An Extension Perspective", "Satish Serial Publishing House"],
      [2025, "Kawaljeet Kaur, Subhash Chand, Surbhi Singh, Rishi Richa, Govind Kumar Kapuriya", "Geo-informatics and Precision Farming: Tools for Future Agriculture", "International Books & Periodical Supply Service, Delhi"],
      [2026, "Govind Kumar Kapuriya, Subhash Chand, Aziz Mujtaba Aezum, M. A. Malik", "Soil Microbiome for Sustainable Agriculture", "Satish Serial Publishing House"],
      [2026, "Shaiysta Bashir, Parmeet Singh, Subhash Chand, Kawaljeet Kaur", "Natural Farming: The Way Back to Nature", "Satish Serial Publishing House"],
      [2026, "Gagandeep Kaur, Subhash Chand, Muzaffar Ahmad Malik, Vijay Singh", "Nanoscience in Action: Concepts, Techniques and Applications", "EPH Publishing House"],
    ],
    teaching: [
      ["Student guidance", "Major Advisor to 8 students; 197 UG, PG and Ph.D. students guided in all"],
      ["Placements", "One student placed as Assistant Professor; two students NET-qualified"],
    ],
    trainings: [],
    extension: [["Extension publications", "16 extension publications, including popular articles in Yojana and other magazines"]],
    innovation: [
      ["Real-Time Soil Carbon Monitoring Device (registered design)", "Government of India design registration No. 456766-001, dated 26 April 2025 (Class 15-03), with nine co-designers."],
      ["Hybrid Energy IoT Biochar Pyrolyzer (registered design)", "Government of India design registration No. 495566-001, dated 20 March 2026 (Class 23-03), with eight co-designers."],
    ],
    gallery: [
      ["sc-award.jpg", "Award ceremony"],
      ["sc-book-microbiome.jpg", "Soil Microbiome for Sustainable Agriculture (2026)"],
      ["sc-book-nanotech.jpg", "Nanotechnologies for Agriculture (2025)"],
      ["sc-yojana-ecosystem.jpg", "Article in Yojana, Our Ecosystem issue"],
    ],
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
