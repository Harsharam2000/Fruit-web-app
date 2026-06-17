// --- Elements ---
const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const siteNav = document.querySelector("[data-site-nav]");
const plannerForm = document.querySelector("[data-planner-form]");
const resultTitle = document.querySelector("[data-result-title]");
const resultList = document.querySelector("[data-result-list]");
const contactForm = document.querySelector("[data-contact-form]");
const formNote = document.querySelector("[data-form-note]");

// Language Selector
const langSelector = document.getElementById("lang-selector");

// AI Scanner Elements
const uploaderArea = document.getElementById("uploader-area");
const fileInput = document.getElementById("file-input");
const previewContainer = document.getElementById("preview-container");
const previewImage = document.getElementById("preview-image");
const scanBar = document.getElementById("scan-bar");
const scanProgressContainer = document.getElementById("scan-progress-container");
const scanProgressBar = document.getElementById("scan-progress-bar");
const btnScan = document.getElementById("btn-scan");
const symptomLocationSelect = document.getElementById("symptom-location");
const symptomTypeSelect = document.getElementById("symptom-type");
const diagnosisResultPanel = document.getElementById("diagnosis-result-panel");
const diagTitle = document.getElementById("diag-title");
const diagBadges = document.getElementById("diag-badges");
const diagDescription = document.getElementById("diag-description");
const diagPrecautions = document.getElementById("diag-precautions");
const diagChemical = document.getElementById("diag-chemical");
const diagOrganic = document.getElementById("diag-organic");

// Soil & Region Advisor Elements
const advisorForm = document.getElementById("advisor-form");
const advisorStateSelect = document.getElementById("advisor-state");
const advisorSoilSelect = document.getElementById("advisor-soil");
const advisorResultPanel = document.getElementById("advisor-result-panel");
const advisorBadge = document.getElementById("advisor-badge");
const advisorPercent = document.getElementById("advisor-percent");
const advisorDiseaseBox = document.getElementById("advisor-disease-box");
const advisorDiseaseDesc = document.getElementById("advisor-disease-desc");
const advisorSoilBox = document.getElementById("advisor-soil-box");
const advisorSoilDesc = document.getElementById("advisor-soil-desc");
const advisorCropBox = document.getElementById("advisor-crop-box");
const advisorCropDesc = document.getElementById("advisor-crop-desc");


// --- Translation Dictionary ---
const translations = {
  siteTitle: {
    en: "High-Tech Pomegranate Farming & Export Hub",
    hi: "उच्च-तकनीकी अनार खेती और निर्यात हब",
    te: "హై-టెక్ దానిమ్మ సాగు & ఎగుమతి హబ్"
  },
  brandName: {
    en: "Pomegranate Export Hub",
    hi: "अनार निर्यात हब",
    te: "దానిమ్మ ఎగుమతి హబ్"
  },
  navPlanner: {
    en: "Task Planner",
    hi: "कार्य योजनाकार",
    te: "టాస్క్ ప్లానర్"
  },
  navScanner: {
    en: "AI Scanner",
    hi: "एआई स्कैनर",
    te: "AI స్కానర్"
  },
  navEssentials: {
    en: "Establishment",
    hi: "स्थापना",
    te: "తోట స్థాపన"
  },
  navAdvisor: {
    en: "Soil Advisor",
    hi: "मिट्टी सलाहकार",
    te: "నేల సలహాదారు"
  },
  navCalendar: {
    en: "Crop Regulation",
    hi: "फसल विनियमन",
    te: "పంట నియంత్రణ"
  },
  navTables: {
    en: "Water & Nutrients",
    hi: "जल और पोषक तत्व",
    te: "నీరు & పోషకాలు"
  },
  navProtection: {
    en: "Diseases & Pests",
    hi: "रोग और कीट",
    te: "తెగుళ్లు & వ్యాధులు"
  },
  navMarket: {
    en: "Export Ready",
    hi: "निर्यात तैयारी",
    te: "ఎగుమతి సిద్ధం"
  },
  heroEyebrow: {
    en: "ICAR-NRCP & MANAGE Export Guidelines",
    hi: "आईसीएआर-एनआरसीपी और मैनेज निर्यात दिशानिर्देश",
    te: "ICAR-NRCP & MANAGE ఎగుమతి మార్గదర్శకాలు"
  },
  heroTitle: {
    en: "Scientific Pomegranate Production for Premium Global Markets.",
    hi: "प्रीमियम वैश्विक बाजारों के लिए वैज्ञानिक अनार उत्पादन।",
    te: "ప్రీమియం గ్లోబల్ మార్కెట్ల కోసం శాస్త్రీయ దానిమ్మ ఉత్పత్తి."
  },
  heroCopy: {
    en: "Deploy high-tech crop regulation, drip irrigation schedules, strict orchard sanitation, and residues-free management to qualify for APEDA AnarNet export certification.",
    hi: "एपीडा अनारनेट निर्यात प्रमाणन के लिए अर्हता प्राप्त करने हेतु उच्च तकनीक फसल नियमन, ड्रिप सिंचाई कार्यक्रम, सख्त बगीचा स्वच्छता और अवशेष-मुक्त प्रबंधन लागू करें।",
    te: "APEDA AnarNet ఎగుమతి ధృవీకరణకు అర్హత సాధించడానికి హై-టెక్ పంట నియంత్రణ, డ్రిప్ నీటిపారుదల షెడ్యూల్స్, కఠినమైన తోట పరిశుభ్రత మరియు అవశేషాలు లేని నిర్వహణను అమలు చేయండి."
  },
  heroBtnPlanner: {
    en: "Plan Farm Tasks",
    hi: "कृषि कार्यों की योजना बनाएं",
    te: "వ్యవసాయ పనులను ప్లాన్ చేయండి"
  },
  heroBtnBBD: {
    en: "BBD 6-Step Program",
    hi: "बीबीडी ६-चरण कार्यक्रम",
    te: "BBD 6-దశల ప్రోగ్రామ్"
  },
  stripSoilTitle: {
    en: "Soil & Spacing",
    hi: "मिट्टी और दूरी",
    te: "నేల & దూరం"
  },
  stripSoilDesc: {
    en: "3-5% slope, pH 6.5–7.0 (tolerates 8.5). Spacing: 4.5m x 3.0m (Bhagwa) or 4.5m x 2.0m (High Density).",
    hi: "3-5% ढलान, पीएच 6.5-7.0 (8.5 तक सहनशील)। दूरी: 4.5 मीटर x 3.0 मीटर (भगवा) या 4.5 मीटर x 2.0 मीटर (सघन रोपण)।",
    te: "3-5% వాలు, pH 6.5-7.0 (8.5 వరకు తట్టుకుంటుంది). దూరం: 4.5 మీ x 3.0 మీ (భగవా) లేదా 4.5 మీ x 2.0 మీ (అధిక సాంద్రత)."
  },
  stripWaterTitle: {
    en: "Water & Drip",
    hi: "जल और ड्रिप",
    te: "నీరు & డ్రిప్"
  },
  stripWaterDesc: {
    en: "Drip emitters: 1 to 6 by tree age. Peak requirements: Ambia 65-70 L/day, Hasta 44-54 L/day, Mrig 20-34 L/day.",
    hi: "ड्रिप एमिटर: पेड़ की उम्र के अनुसार 1 से 6। चरम आवश्यकताएं: अंबिया 65-70 लीटर/दिन, हस्त 44-54 लीटर/दिन, मृग 20-34 लीटर/दिन।",
    te: "డ్రిప్ ఉద్గారకాలు: చెట్టు వయస్సును బట్టి 1 నుండి 6. గరిష్ట నీటి అవసరాలు: అంబియా 65-70 లీటర్లు/రోజు, హస్తా 44-54 లీటర్లు/రోజు, మృగ్ 20-34 లీటర్లు/రోజు."
  },
  stripExportTitle: {
    en: "Export Quality",
    hi: "निर्यात गुणवत्ता",
    te: "ఎగుమతి నాణ్యత"
  },
  stripExportDesc: {
    en: "Bhagwa variety, soft seeds, 100% pesticide residue-free (MRLs compliant), registered via AnarNet.",
    hi: "भगवा किस्म, नरम बीज, 100% कीटनाशक अवशेष-मुक्त (एमआरएल अनुपालन), अनारनेट के माध्यम से पंजीकृत।",
    te: "భగవా రకం, మృదువైన గింజలు, 100% పురుగుమందుల అవశేషాలు లేనిది (MRLల నిబంధనల ప్రకారం), AnarNet ద్వారా రిజిస్టర్ చేయబడింది."
  },
  plannerEyebrow: {
    en: "Orchard Advisor",
    hi: "बगीचा सलाहकार",
    te: "తోట సలహాదారు"
  },
  plannerTitle: {
    en: "High-Tech Interactive Task Planner",
    hi: "उच्च तकनीक इंटरैक्टिव कार्य योजनाकार",
    te: "హై-టెక్ ఇంటరాక్టివ్ టాస్క్ ప్లానర్"
  },
  plannerDesc: {
    en: "Select your orchard stage and immediate concern to get scientifically backed checklists featuring specific chemical dosages, bioformulations, and cultural operations.",
    hi: "वैज्ञानिक रूप से समर्थित चेकलिस्ट प्राप्त करने के लिए अपने बगीचे के चरण और तात्कालिक चिंता का चयन करें, जिसमें विशिष्ट रासायनिक खुराक, जैव-निर्माण और सांस्कृतिक कार्य शामिल हैं।",
    te: "విశిష్ట రసాయన మోతాదులు, జీవ-పద్ధతులు మరియు సాగు పనులతో కూడిన శాస్త్రీయంగా ధృవీకరించబడిన చెక్‌లిస్ట్‌ను పొందడానికి మీ తోట దశ మరియు సమస్యను ఎంచుకోండి."
  },
  lblOrchardStage: {
    en: "Orchard stage",
    hi: "बगीचे का चरण",
    te: "తోట దశ"
  },
  optStageNew: {
    en: "New plantation (Pre-bearing, Year 1-2)",
    hi: "नया रोपण (पूर्व-असर, वर्ष 1-2)",
    te: "కొత్త తోట (కాపుకు రానిది, సంవత్సరం 1-2)"
  },
  optStageFlowering: {
    en: "Bahar regulation & crop initiation",
    hi: "बहार नियमन और फसल की शुरुआत",
    te: "బహార్ నియంత్రణ & పంట ప్రారంభం"
  },
  optStageFruiting: {
    en: "Fruit development & protection",
    hi: "फल विकास और सुरक्षा",
    te: "కాయ అభివృద్ధి & రక్షణ"
  },
  optStageHarvest: {
    en: "Harvest, export grading & rest period",
    hi: "कटाई, निर्यात ग्रेडिंग और विश्राम अवधि",
    te: "కోత, ఎగుమతి గ్రేడింగ్ & విశ్రాంతి కాలం"
  },
  lblMainConcern: {
    en: "Main concern",
    hi: "मुख्य चिंता",
    te: "ప్రధాన సమస్య"
  },
  optConcernWater: {
    en: "Water Management & Irrigation",
    hi: "जल प्रबंधन और सिंचाई",
    te: "నీటి నిర్వహణ & నీటిపారుదల"
  },
  optConcernSpots: {
    en: "BBD (Bacterial Blight) & Fungal Spots",
    hi: "बीबीडी (जीवाणु झुलसा) और कवक धब्बे",
    te: "BBD (బ్యాక్టీరియల్ బ్లైట్) & మచ్చలు"
  },
  optConcernBorer: {
    en: "Borers (Fruit, Stem, Shot-hole)",
    hi: "छेदक कीट (फल, तना, शॉट-होल)",
    te: "తొలిచే పురుగులు (కాయ, కొమ్మ, షాట్-హోల్)"
  },
  optConcernCracking: {
    en: "Physiological Disorders (Cracking, Sunburn)",
    hi: "शारीरिक विकार (फटना, सनबर्न)",
    te: "శారీరక లోపాలు (కాయ పగలడం, ఎండ దెబ్బ)"
  },
  optConcernMarket: {
    en: "Export Quality & AnarNet",
    hi: "निर्यात गुणवत्ता और अनारनेट",
    te: "ఎగుమతి నాణ్యత & AnarNet"
  },
  btnGenerateChecklist: {
    en: "Generate Checklist",
    hi: "चेकलिस्ट उत्पन्न करें",
    te: "చెక్‌లిస్ట్ రూపొందించండి"
  },
  lblChecklistResult: {
    en: "Recommended Checklist",
    hi: "अनुशंसित चेकलिस्ट",
    te: "సిఫార్సు చేయబడిన చెక్‌లిస్ట్"
  },
  scannerEyebrow: {
    en: "Smart Diagnostics",
    hi: "स्मार्ट निदान",
    te: "స్మార్ట్ వ్యాధి నిర్ధారణ"
  },
  scannerTitle: {
    en: "Crop Health AI Diagnosis & Remedy Engine",
    hi: "फसल स्वास्थ्य एआई निदान और समाधान इंजन",
    te: "పంట ఆరోగ్య AI వ్యాధి నిర్ధారణ & నివారణ ఇంజిన్"
  },
  scannerDesc: {
    en: "Upload a photo of your affected pomegranate leaf, fruit, or stem. Our diagnostic engine simulates an agricultural tissue scan, checks regional risk anomalies, and suggests precise chemical/organic remedies.",
    hi: "अपने प्रभावित अनार की पत्ती, फल या तने का फोटो अपलोड करें। हमारा नैदानिक इंजन कृषि ऊतक स्कैन का अनुकरण करता है, क्षेत्रीय जोखिम विसंगतियों की जांच करता है, और सटीक रासायनिक/जैविक उपचार का सुझाव देता है।",
    te: "బాధిత దానిమ్మ ఆకు, కాయ లేదా కొమ్మ ఫోటోను అప్‌లోడ్ చేయండి. మా వ్యాధి నిర్ధారణ ఇంజిన్ పంట కణజాల స్కాన్‌ను అనుకరిస్తుంది, ప్రాంతీయ జోఖిమ్ ప్రమాదాలను తనిఖీ చేస్తుంది మరియు ఖచ్చితమైన రసాయన/సేంద్రీయ నివారణలను సూచిస్తుంది."
  },
  lblUploadPhoto: {
    en: "Upload Crop Photo",
    hi: "फसल का फोटो अपलोड करें",
    te: "పంట ఫోటోను అప్‌లోడ్ చేయండి"
  },
  dragDropText: {
    en: "Drag & drop photo here or click to browse",
    hi: "फोटो यहाँ खींचें और छोड़ें या ब्राउज़ करने के लिए क्लिक करें",
    te: "ఫోటోను ఇక్కడ డ్రాగ్ చేయండి లేదా బ్రౌజ్ చేయడానికి క్లిక్ చేయండి"
  },
  lblSymptomLocation: {
    en: "Where is the symptom?",
    hi: "लक्षण कहाँ है?",
    te: "లక్షణాలు ఎక్కడ ఉన్నాయి?"
  },
  optSymptomLeaves: {
    en: "Leaves",
    hi: "पत्तियां",
    te: "ఆకులు"
  },
  optSymptomFruit: {
    en: "Fruit",
    hi: "फल",
    te: "కాయలు"
  },
  optSymptomStems: {
    en: "Stems or Roots",
    hi: "तना या जड़ें",
    te: "కొమ్మలు లేదా వేర్లు"
  },
  lblSymptomType: {
    en: "Visual Symptoms",
    hi: "दृश्य लक्षण",
    te: "కనిపించే లక్షణాలు"
  },
  optSymptomSpots: {
    en: "Oily dark spots with yellow halo",
    hi: "पीले प्रभामंडल (halo) के साथ तैलीय काले धब्बे",
    te: "పసుపు రంగు అంచుతో కూడిన నూనె లాంటి నల్లటి మచ్చలు"
  },
  optSymptomYellowing: {
    en: "Foliar yellowing / Wilting branches",
    hi: "पत्तियों का पीला पड़ना / मुरझाती शाखाएं",
    te: "ఆకులు పసుపు రంగులోకి మారడం / ఎండిపోతున్న కొమ్మలు"
  },
  optSymptomHoles: {
    en: "Bored holes / Sawdust pellets / tunnels",
    hi: "छेद / चूरा की गोलियां / सुरंगें",
    te: "తొలిచిన రంధ్రాలు / రంపపు పొట్టు గుళికలు / బూజు టన్నెల్స్"
  },
  optSymptomCracking: {
    en: "Rind cracking / sun scorched skin",
    hi: "छिलका फटना / धूप से झुलसी त्वचा",
    te: "కాయ పగలడం / ఎండకు నల్లబడిన తోలు"
  },
  optSymptomSilvery: {
    en: "Silvery patches / curled leaves",
    hi: "चांदी जैसे धब्बे / मुड़ी हुई पत्तियां",
    te: "వెండి రంగు మచ్చలు / ముడుచుకుపోయిన ఆకులు"
  },
  btnAnalyzeImage: {
    en: "Analyze Crop & Soil",
    hi: "पिका और मिट्टी का विश्लेषण करें",
    te: "పంట & నేల విశ్లేషణ"
  },
  lblDiagnosisResult: {
    en: "Scan Outcome",
    hi: "स्कैन परिणाम",
    te: "స్కాన్ ఫలితం"
  },
  lblPrecautionsTitle: {
    en: "Actionable Precautions",
    hi: "सक्रिय सावधानियां",
    te: "తీసుకోవలసిన జాగ్రత్తలు"
  },
  lblTreatmentOptionsTitle: {
    en: "Recommended Treatment Solutions",
    hi: "अनुशंसित उपचार समाधान",
    te: "సిఫార్సు చేయబడిన నివారణ చర్యలు"
  },
  lblChemicalRemedyTitle: {
    en: "Commercial Pesticides & Fungicides",
    hi: "व्यावसायिक कीटनाशक और कवकनाशी",
    te: "రసాయన పురుగుమందులు & బూజునాశకాలు"
  },
  lblOrganicRemedyTitle: {
    en: "Organic Medicines & Formulations",
    hi: "जैविक दवाएं और फार्मूलेशन",
    te: "సేంద్రీయ మందులు & పద్ధతులు"
  },
  advisorEyebrow: {
    en: "Soil & Region Match",
    hi: "मिट्टी और क्षेत्र क्षेत्र मिलान",
    te: "నేల & ప్రాంతీయ అనుకూలత"
  },
  advisorTitle: {
    en: "Geographic Disease Risk & Soil Suitability Advisor",
    hi: "भौगोलिक रोग जोखिम और मिट्टी उपयुक्तता सलाहकार",
    te: "ప్రాంతీయ వ్యాధి జోఖిమ్ & నేల అనుకూలత సలహాదారు"
  },
  advisorDesc: {
    en: "Input your farm's geographical state and soil type to check regional disease vulnerability warnings and get specific structural modifications to optimize pomegranate health.",
    hi: "क्षेत्रीय रोग संवेदनशीलता चेतावनियों की जांच करने और अनार के स्वास्थ्य को अनुकूलित करने के लिए विशिष्ट संरचनात्मक संशोधनों को प्राप्त करने के लिए अपने खेत के भौगोलिक राज्य और मिट्टी के प्रकार को इनपुट करें।",
    te: "ప్రాంతీయ వ్యాధి జోఖిమ్ హెచ్చరికలను తనిఖీ చేయడానికి మరియు దానిమ్మ తోట ఆరోగ్యాన్ని మెరుగుపరచడానికి నేల రకం మరియు తోట ఉన్న ప్రాంతాన్ని ఎంచుకుని సలహా పొందండి."
  },
  lblPlantationState: {
    en: "Plantation Region (State)",
    hi: "रोपण क्षेत्र (राज्य)",
    te: "తోట ఉన్న ప్రాంతం (రాష్ట్రం)"
  },
  lblSoilType: {
    en: "Soil Type",
    hi: "मिट्टी का प्रकार",
    te: "నేల రకం"
  },
  btnEvaluateSuitability: {
    en: "Evaluate Suitability",
    hi: "उपयुक्तता का मूल्यांकन करें",
    te: "అనుకూలతను అంచనా వేయండి"
  },
  lblSuitabilityResult: {
    en: "Advisor Analysis",
    hi: "सलाहकार विश्लेषण",
    te: "సలహాదారు విశ్లేషణ"
  },
  titleSuitabilityReport: {
    en: "Soil & Regional Recommendation",
    hi: "मिट्टी और क्षेत्रीय सिफारिश",
    te: "నేల & ప్రాంతీయ సిఫార్సులు"
  },
  lblScore: {
    en: "Score",
    hi: "स्कोर",
    te: "స్కోర్"
  },
  lblRegionalDiseaseAlert: {
    en: "Regional Disease Vulnerability Alert",
    hi: "क्षेत्रीय रोग संवेदनशीलता चेतावनी",
    te: "ప్రాంతీయ వ్యాధి జోఖిమ్ హెచ్చరిక"
  },
  lblSoilLayoutAdvice: {
    en: "Soil Layout & Drainage Modification",
    hi: "मिट्टी लेआउट और जल निकासी संशोधन",
    te: "నేల నిర్మాణం & నీటి నిల్వ నివారణ మార్పులు"
  },
  lblCropSuitabilityTitle: {
    en: "Varietal & Crop Regulation Suitability",
    hi: "किस्म और फसल विनियमन उपयुक्तता",
    te: "రకాలు & బహార్ పంట నియంత్రణ అనుకూలత"
  },
  essentialsEyebrow: {
    en: "Orchard Establishment",
    hi: "बाग की स्थापना",
    te: "తోట స్థాపన"
  },
  essentialsTitle: {
    en: "Foundations of High-Density Planting",
    hi: "सघन रोपण की नींव",
    te: "అధిక సాంద్రత సాగు పునాదులు"
  },
  card1Title: {
    en: "Site & Planting Spacing",
    hi: "स्थान और रोपण की दूरी",
    te: "స్థలం & నాటవలసిన దూరం"
  },
  card1Desc: {
    en: "Select arid/semi-arid regions with <1000mm rainfall. Spacing: 4.5m x 3.0m (740 trees/ha) for Bhagwa, 5m x 4/5m for Ganesh. High-density hedge rows at 4.5m x 2.0m (1110 trees/ha) optimize early yields.",
    hi: "1000 मिमी से कम वर्षा वाले शुष्क/अर्ध-शुष्क क्षेत्रों का चयन करें। दूरी: भगवा के लिए 4.5 मीटर x 3.0 मीटर (740 पेड़/हेक्टेयर), गणेश के लिए 5 मीटर x 4/5 मीटर। 4.5 मीटर x 2.0 मीटर (1110 पेड़/हेक्टेयर) पर सघन रोपण प्रारंभिक उपज को अनुकूलित करता है।",
    te: "వర్షపాతం <1000mm ఉన్న పొడి/పాక్షిక పొడి ప్రాంతాలను ఎంచుకోండి. దూరం: భగవాకు 4.5 మీ x 3.0 మీ (740 చెట్లు/హెక్టారు), గణేష్‌కు 5 మీ x 4/5 మీ. హెడ్జ్ వరుసల విధానంలో 4.5 మీ x 2.0 మీ (1110 చెట్లు/హెక్టారు) లో నాటడం ద్వారా ప్రారంభ దిగుబడులు పెరుగుతాయి."
  },
  card2Title: {
    en: "Disinfected Pit Preparation",
    hi: "कीटाणुरहित गड्ढे की तैयारी",
    te: "రసాయన రహిత పిట్ సిద్ధం చేయడం"
  },
  card2Desc: {
    en: "Dig pits (1m³) or trenches (0.75m width x 0.75m depth) in April/May for solarization. Treat with Carbaryl 50g/pit or Chlorpyriphos 0.4%. Fill with 1:1 soil & sand/murrum, and 10-12kg disinfected compost mixture (FYM, neem cake, Trichoderma, Pseudomonas, PSB).",
    hi: "सौरकरण के लिए अप्रैल/मई में गड्ढे (1m³) या खाइयाँ (0.75m चौड़ाई x 0.75m गहराई) खोदें। कार्बरील 50 ग्राम/गड्ढे या क्लोरपायरीफॉस 0.4% से उपचार करें। 1:1 मिट्टी और रेत/मुरूम, और 10-12 किलोग्राम कीटाणुरहित खाद मिश्रण (गोबर खाद, नीम केक, ट्राइकोडेर्मा, स्यूडोमोनास, पीएसबी) से भरें।",
    te: "ఎండ తగలడానికి ఏప్రిల్/మే నెలల్లో గుంతలు (1m³) లేదా చానెల్స్ (0.75m వెడల్పు x 0.75m లోతు) తవ్వండి. 50g కార్బరిల్ లేదా 0.4% క్లోర్‌పైరిఫాస్‌తో చికిత్స చేయండి. 1:1 నిష్పత్తిలో మట్టి మరియు ఇసుక/మొరపమట్టి నింపి, 10-12kg జీవ ఎరువుల మిశ్రమం (FYM, వేప పిండి, ట్రైకోడెర్మా, సూడోమోనాస్, PSB) వేయండి."
  },
  card3Title: {
    en: "High-Tech Drip Setup",
    hi: "उच्च तकनीक ड्रिप सेटअप",
    te: "హై-టెక్ డ్రిప్ అమరిక"
  },
  card3Desc: {
    en: "Use on-line drip systems: 1 emitter (15cm away) for 6-12 months; 2 emitters for 2-3 years; 4-6 emitters on 2 laterals after the 3rd year. Apply organic or LLDPE plastic mulch to conserve soil moisture.",
    hi: "ऑन-लाइन ड्रिप प्रणालियों का उपयोग करें: 6-12 महीनों के लिए 1 एमिटर (15 सेमी दूर); 2-3 वर्षों के लिए 2 एमिटर; तीसरे वर्ष के बाद 2 लैटरल पर 4-6 एमिटर। मिट्टी की नमी के संरक्षण के लिए जैविक या एलएलडीपीई प्लास्टिक मल्च का उपयोग करें।",
    te: "ఆన్-లైన్ డ్రిప్ సిస్టమ్స్ ఉపయోగించండి: 6-12 నెలల మొక్కకు 1 డ్రిప్పర్ (15 సెం.మీ దూరం); 2-3 సంవత్సరాలకు 2 డ్రిప్పర్లు; 3 సంవత్సరాల తర్వాత 2 లాటరల్స్‌పై 4-6 డ్రిప్పర్లు. తేమను కాపాడటానికి సేంద్రీయ లేదా ఎల్‌ఎల్‌డిపిఈ ప్లాస్టిక్ మల్చింగ్‌ను ఉపయోగించండి."
  },
  card4Title: {
    en: "Canopy & Tool Hygiene",
    hi: "कैनोपी और औजार स्वच्छता",
    te: "ఆకులు & పరికరాల శుభ్రత"
  },
  card4Desc: {
    en: "Train 3-4 strong stems after 6-9 months; clear shoots up to 30-60cm. Disinfect pruning tools with 2.5% Sodium Hypochlorite after every tree. Paint cut ends with 10% Bordeaux paste (add 50ml/L neem oil in monsoons).",
    hi: "6-9 महीनों के बाद 3-4 मजबूत तनों को प्रशिक्षित करें; 30-60 सेमी तक के अंकुरों को साफ करें। हर पेड़ के बाद छंटाई के औजारों को 2.5% सोडियम हाइपोक्लोराइट से कीटाणुरहित करें। कटे हुए सिरों को 10% बोर्डो पेस्ट से पेंट करें (मानसून में 50 मिली/लीटर नीम का तेल मिलाएं)।",
    te: "మొక్కకు 6-9 నెలల తర్వాత 3-4 బలమైన రెమ్మలను ఉంచండి; భూమి నుండి 30-60 సెం.మీ వరకు పిలకలను కత్తిరించండి. ప్రతి చెట్టు తర్వాత కత్తిరింపు పరికరాలను 2.5% సోడియం హైపోక్లోరైట్‌తో శుభ్రం చేయండి. కత్తిరించిన చివరలకు 10% బోర్డో పేస్ట్ పూయండి (వర్షాకాలంలో 50ml/L వేప నూనె కలపండి)."
  },
  calendarEyebrow: {
    en: "Crop Regulation",
    hi: "फसल नियमन",
    te: "పంట నియంత్రణ"
  },
  calendarTitle: {
    en: "Bahar Regulation & Seasonal Timings",
    hi: "बहार नियमन और मौसमी समय",
    te: "బహార్ నియంత్రణ & సాగు కాలాలు"
  },
  calendarDesc: {
    en: "Critical blight rule: In bacterial blight-prone regions, only Hasta Bahar or late Hasta should be taken (regulated in Sep-Oct, harvesting in Mar-May) to utilize dry weather. In disease-free zones, growers can select Ambia or Mrig Bahar. Take only one crop per year to prevent pest build-up and maintain tree vigor.",
    hi: "महत्वपूर्ण झुलसा नियम: जीवाणु झुलसा प्रवण क्षेत्रों में, शुष्क मौसम का लाभ उठाने के लिए केवल हस्त बहार या देर से हस्त बहार (सितंबर-अक्टूबर में विनियमित, मार्च-मई में कटाई) ली जानी चाहिए। रोग मुक्त क्षेत्रों में, उत्पादक अंबिया या मृग बहार का चयन कर सकते हैं। कीटों के संचय को रोकने और पेड़ की ताकत बनाए रखने के लिए प्रति वर्ष केवल एक फसल लें।",
    te: "ప్రధాన బ్యాక్టీరియల్ బ్లైట్ నియమం: బ్లైట్ వ్యాధి ఉన్న ప్రాంతాలలో, పొడి వాతావరణం ఉపయోగించుకోవడానికి కేవలం హస్తా బహార్ లేదా లేట్ హస్తా (సెప్టెంబర్-అక్టోబర్ నియంత్రణ, మార్చి-మే కోతలు) మాత్రమే తీసుకోవాలి. వ్యాధి లేని ప్రాంతాలలో అంబియా లేదా మృగ్ బహార్ తీసుకోవచ్చు. కీటకాలు పెరగకుండా మరియు చెట్టు బలాన్ని కాపాడటానికి సంవత్సరానికి ఒక పంట మాత్రమే తీసుకోండి."
  },
  tabAmbia: {
    en: "Ambia Bahar",
    hi: "अंबिया बहार",
    te: "అంబియా బహార్"
  },
  tabMrig: {
    en: "Mrig Bahar",
    hi: "मृग बहार",
    te: "మృగ్ బహార్"
  },
  tabHasta: {
    en: "Hasta Bahar",
    hi: "हस्त बहार",
    te: "హస్తా బహార్"
  },
  phaseFlowering: {
    en: "Flowering & Crop Initiation",
    hi: "फूल आना और फसल की शुरुआत",
    te: "పూత & పంట ప్రారంభం"
  },
  phaseFloweringDesc: {
    en: "Defoliate with Ethrel 39% SC @ 2-2.5ml/L + DAP @ 5g/L. Apply bio-agents (A. niger AN27 + Mycorrhiza @ 1kg/acre) in the soil. Conduct light pruning (top 10-15cm) and immediately spray 1% Bordeaux mixture.",
    hi: "इथरिल 39% एससी @ 2-2.5 मिली/लीटर + डीएपी @ 5 ग्राम/लीटर के साथ पत्तियों को झाड़ें। मिट्टी में जैव-एजेंट (ए. नाइजर एएन27 + माइकोराइजा @ 1 किग्रा/एकड़) डालें। हल्की छंटाई (ऊपरी 10-15 सेमी) करें और तुरंत 1% बोर्डो मिश्रण का छिड़काव करें।",
    te: "ఈథ్రెల్ 39% SC @ 2-2.5ml/L + DAP @ 5g/L తో ఆకులను రాల్చండి. నేలలో బయో-ఏజెంట్లు (A. నైజర్ AN27 + మైకోరైజా @ 1kg/ఎకరం) వేయండి. తేలికపాటి కత్తిరింపు (పైభాగం 10-15cm) చేసి వెంటనే 1% బోర్డో మిశ్రమాన్ని పిచికారీ చేయండి."
  },
  phaseFruiting: {
    en: "Fruit Development",
    hi: "फल विकास",
    te: "కాయ అభివృద్ధి దశ"
  },
  phaseFruitingDesc: {
    en: "Maintain consistent drip irrigation matching seasonal peaks. Thin overcrowded clusters. Apply post-bloom foliar sprays of Potassium Nitrate to increase fruit size and spray micronutrients (ZnSO4 @ 0.3% + MnSO4 @ 0.6%).",
    hi: "मौसमी चरम सीमाओं के अनुसार सुसंगत ड्रिप सिंचाई बनाए रखें। अत्यधिक भीड़ वाले गुच्छों को कम करें। फलों का आकार बढ़ाने के लिए पोटेशियम नाइट्रेट का फूल आने के बाद छिड़काव करें और सूक्ष्म पोषक तत्वों (ZnSO4 @ 0.3% + MnSO4 @ 0.6%) का छिड़काव करें।",
    te: "బుతువుల అవసరాలకు అనుగుణంగా క్రమ పద్ధతిలో డ్రిప్ నీటిపారుదలని అందించండి. గుత్తులుగా ఉన్న కాయలను విడి చేయండి. కాయ పరిమాణాన్ని పెంచడానికి పొటాషియం నైట్రేట్ పిచికారీ చేయండి మరియు సూక్ష్మ పోషకాలను (ZnSO4 @ 0.3% + MnSO4 @ 0.6%) పిచికారీ చేయండి."
  },
  phaseHarvest: {
    en: "Harvest & Post-Harvest",
    hi: "कटाई और कटाई के बाद",
    te: "కోత & పంట అనంతర కాలం"
  },
  phaseHarvestDesc: {
    en: "Harvest mature fruits carefully to prevent puncture. Sort export-grade fruits. Clean crates and tools. Initiate a 3-4 months rest period, apply organic manures, and perform main pruning of diseased/dry twigs.",
    hi: "फलों को चोट से बचाने के लिए परिपक्व फलों की सावधानीपूर्वक कटाई करें। निर्यात-ग्रेड फलों को छाँटें। क्रेट और औजारों को साफ करें। 3-4 महीने की विश्राम अवधि शुरू करें, जैविक खाद डालें, और रोगग्रस्त/सूखी टहनियों की मुख्य छंटाई करें।",
    te: "కాయలకు దెబ్బ తగలకుండా జాగ్రత్తగా కోయండి. ఎగుమతి నాణ్యత గల దానిమ్మలను వేరు చేయండి. బుట్టలు మరియు పరికరాలను శుభ్రం చేయండి. 3-4 నెలల విశ్రాంతి కాలాన్ని ప్రారంభించండి, సేంద్రీయ ఎరువులను వేయండి మరియు రోగగ్రస్తమైన/ఎండిన కొమ్మలను కత్తిరించండి."
  },
  tablesEyebrow: {
    en: "Orchard Guidelines",
    hi: "बगीचा दिशानिर्देश",
    te: "తోట మార్గదర్శకాలు"
  },
  tablesTitle: {
    en: "Water & Nutrient Dosing Tables",
    hi: "जल और पोषक तत्व खुराक तालिका",
    te: "నీరు & పోషకాల మోతాదు పట్టికలు"
  },
  tablesDesc: {
    en: "Detailed water and fertilizer schedules verified by ICAR-NRCP. Adjust doses based on local soil tests.",
    hi: "आईसीएआर-एनआरसीपी द्वारा सत्यापित विस्तृत जल और उर्वरक कार्यक्रम। स्थानीय मिट्टी परीक्षणों के आधार पर खुराक समायोजित करें।",
    te: "ICAR-NRCP ద్వారా ధృవీకరించబడిన నీరు మరియు ఎరువుల మోతాదుల పట్టికలు. స్థానిక నేల పరీక్షల ఆధారంగా మార్పులు చేయండి."
  },
  tableWaterTitle: {
    en: "Peak Water Requirements (Litres/Day per Tree)",
    hi: "चरम जल आवश्यकताएं (लीटर/दिन प्रति पेड़)",
    te: "గరిష్ట నీటి అవసరాలు (లీటర్లు/రోజు ప్రతి చెట్టుకు)"
  },
  thBaharSeason: {
    en: "Bahar Season",
    hi: "बहार का मौसम",
    te: "బహార్ కాలం"
  },
  thGrowthPhase: {
    en: "Key Growth Phase",
    hi: "मुख्य विकास चरण",
    te: "ప్రధాన ఎదుగుదల దశ"
  },
  thAge1: {
    en: "Tree Age: 1 Yr",
    hi: "पेड़ की उम्र: 1 वर्ष",
    te: "చెట్టు వయస్సు: 1 సం."
  },
  thAge2: {
    en: "Tree Age: 2 Yrs",
    hi: "पेड़ की उम्र: 2 वर्ष",
    te: "చెట్టు వయస్సు: 2 సం."
  },
  thAge3: {
    en: "Tree Age: 3 Yrs",
    hi: "पेड़ की उम्र: 3 वर्ष",
    te: "చెట్టు వయస్సు: 3 సం."
  },
  thAge4: {
    en: "Tree Age: 4 Yrs",
    hi: "पेड़ की उम्र: 4 वर्ष",
    te: "చెట్టు వయస్సు: 4 సం."
  },
  thAge5: {
    en: "Tree Age: 5+ Yrs",
    hi: "पेड़ की उम्र: 5+ वर्ष",
    te: "చెట్టు వయస్సు: 5+ సం."
  },
  rowAmbia: {
    en: "Ambia Bahar",
    hi: "अंबिया बहार",
    te: "అంబియా బహార్"
  },
  cellAmbiaPhase: {
    en: "April - June (Summer Peak)",
    hi: "अप्रैल - जून (चरम गर्मी)",
    te: "ఏప్రిల్ - జూన్ (గరిష్ట వేసవి)"
  },
  rowHasta: {
    en: "Hasta Bahar",
    hi: "हस्त बहार",
    te: "హస్తా బహార్"
  },
  cellHastaPhase: {
    en: "Feb - March (Peak Fruiting)",
    hi: "फरवरी - मार्च (चरम फलने की अवधि)",
    te: "ఫిబ్రవరి - మార్చి (గరిష్ట కాపు)"
  },
  rowMrig: {
    en: "Mrig Bahar",
    hi: "मृग बहार",
    te: "మృగ్ బహార్"
  },
  cellMrigPhase: {
    en: "July - September (Monsoon)",
    hi: "जुलाई - सितंबर (मानसून)",
    te: "జూలై - సెప్టెంబర్ (వర్షాకాలం)"
  },
  tableNutrientTitle: {
    en: "Annual Macro-Nutrient Dosing per Tree",
    hi: "वार्षिक मैक्रो-पोषक तत्व खुराक प्रति पेड़",
    te: "చెట్టుకు ఇవ్వవలసిన వార్షిక ప్రధాన పోషకాలు"
  },
  thTreeAge: {
    en: "Tree Age (Years)",
    hi: "पेड़ की उम्र (वर्ष)",
    te: "చెట్టు వయస్సు (సంవత్సరాలు)"
  },
  thFYM: {
    en: "FYM Organic (Kg)",
    hi: "गोबर की खाद (किग्रा)",
    te: "FYM సేంద్రీయ ఎరువు (Kg)"
  },
  thNitrogen: {
    en: "Nitrogen (g) / Urea (g)",
    hi: "नाइट्रोजन (ग्राम) / यूरिया (ग्राम)",
    te: "నత్రజని (g) / యూరియా (g)"
  },
  thPhosphorus: {
    en: "Phosphorus P₂O₅ (g) / SSP (g)",
    hi: "फास्फोरस P₂O₅ (ग्राम) / एसएसपी (ग्राम)",
    te: "భాస్వరం P₂O₅ (g) / SSP (g)"
  },
  thPotassium: {
    en: "Potassium K₂O (g) / MOP (g)",
    hi: "पोटेशियम K₂O (ग्राम) / एमओपी (ग्राम)",
    te: "पोटॅशियम K₂O (g) / MOP (g)"
  },
  thDosingStrategy: {
    en: "Dosing Strategy",
    hi: "खुराक रणनीति",
    te: "ఎరువుల సరఫరా విధానం"
  },
  rowYr1: {
    en: "1 Year",
    hi: "1 वर्ष",
    te: "1 సంవత్సరం"
  },
  cellDoseStrategy1: {
    en: "Apply 1/4th of Nitrogen and full Phosphorus and Potassium immediately after harvest during the rest period. Apply the remaining Nitrogen in 2-3 equal splits at 1-month intervals post-bloom.",
    hi: "कटाई के तुरंत बाद विश्राम अवधि के दौरान 1/4 नाइट्रोजन और पूरा फास्फोरस और पोटेशियम डालें। शेष नाइट्रोजन को फूल आने के बाद 1 महीने के अंतराल पर 2-3 समान खुराकों में विभाजित करके डालें।",
    te: "కోత ముగిసిన వెంటనే విశ్రాంతి కాలంలో 1/4 వంతు నత్రజని మరియు పూర్తి భాస్వరం మరియు పొటాషియం వేయండి. మిగిలిన నత్రజనిని పూత వచ్చిన తర్వాత 1 నెల విరామంతో 2-3 హప్తలుగా విభజించి ఇవ్వండి."
  },
  rowYr2: {
    en: "2 Years",
    hi: "2 वर्ष",
    te: "2 సంవత్సరాలు"
  },
  rowYr3: {
    en: "3 Years",
    hi: "3 वर्ष",
    te: "3 సంవత్సరాలు"
  },
  rowYr4: {
    en: "4 Years",
    hi: "4 वर्ष",
    te: "4 సంవత్సరాలు"
  },
  cellDoseStrategy2: {
    en: "Foliar spray of Potassium Nitrate (1.48 - 2.25 kg K2O/acre) post-bloom is highly recommended to improve fruit size and reduce cracking.",
    hi: "फलों का आकार बढ़ाने और फटने को कम करने के लिए फूल आने के बाद पोटेशियम नाइट्रेट (1.48 - 2.25 किलोग्राम K2O/एकड़) का छिड़काव अत्यधिक अनुशंसित है।",
    te: "కాయ పరిమాణాన్ని మెరుగుపరచడానికి మరియు పగుళ్లను తగ్గించడానికి పూత తర్వాత పొటాషియం నైట్రేట్ (1.48 - 2.25 kg K2O/ఎకరం) పిచికారీ చేయడం అత్యంత సిఫార్సు చేయబడింది."
  },
  rowYr5: {
    en: "5+ Years",
    hi: "5+ वर्ष",
    te: "5+ సంవత్సరాలు"
  },
  protectionEyebrow: {
    en: "Integrated Pest & Disease Management (IDIPM)",
    hi: "एकीकृत कीट और रोग प्रबंधन (IDIPM)",
    te: "సమన్వయ కీటక & వ్యాధి నియంత్రణ (IDIPM)"
  },
  protectionTitle: {
    en: "Bacterial Blight & Wilt Management Protocols",
    hi: "जीवाणु झुलसा और मुरझा रोग प्रबंधन प्रोटोकॉल",
    te: "బ్యాక్టీరియల్ బ్లైట్ & విల్ట్ నిర్వహణ విధానాలు"
  },
  protectionDesc: {
    en: "Correct and early diagnosis is key. Follow the established ICAR-NRCP protocols to protect orchard health.",
    hi: "सही और शीघ्र निदान ही कुंजी है। बाग के स्वास्थ्य की रक्षा के लिए स्थापित आईसीएआर-एनఆర్సీపీ प्रोटोकॉल का पालन करें।",
    te: "సరైన సమయంలో వ్యాధిని గుర్తించడం ముఖ్యం. తోట ఆరోగ్యాన్ని కాపాడటానికి ICAR-NRCP విధానాలను అనుసరించండి."
  },
  watchBBDTitle: {
    en: "Bacterial Blight (BBD / Oily Spot)",
    hi: "जीवाणु झुलसा (बीबीडी / तैलीय धब्बा)",
    te: "బ్యాక్టీరియల్ బ్లైట్ (BBD / తెగులు)"
  },
  watchBBDDesc: {
    en: "<strong>Symptoms:</strong> Water-soaked oily spots on leaf underside turning brownish-black with a chlorotic yellow halo. Dark L/Y-shaped cracking on fruits. White shiny ooze after rain.<br /><strong>BBD Six-Step Eradication:</strong><br />1. <em>Main Pruning:</em> Dec-Feb. Paste cuts with 10% Bordeaux paste.<br />2. <em>Rest protection:</em> Apply FYM, bio-agents & copper sprays at 15-day intervals.<br />3. <em>Stress induction:</em> Stop irrigation in mid-March to induce 100% natural defoliation.<br />4. <em>Solarization:</em> Expose naked defoliated branches to sun for 15-20 days to kill nodal bacteria.<br />5. <em>Light pruning:</em> Prune top 8-10 inches, apply Bordeaux paste.<br />6. <em>IDIPM spray:</em> Spray Streptocycline @ 0.5g/L + COC @ 2.5g/L or Bronopol 95% @ 0.5g/L + Captan 50% WP @ 3g/L.",
    hi: "<strong>लक्षण:</strong> पत्ती की निचली सतह पर पानी से भीगे हुए तैलीय धब्बे जो पीले रंग के प्रभामंडल के साथ भूरे-काले धब्बों में बदल जाते हैं। फलों पर गहरे एल/वाई-आकार के दरारें। बारिश के बाद सफेद चमकीला चिपचिपा स्राव।<br /><strong>बीबीडी ६-चरण नियंत्रण:</strong><br />1. <em>मुख्य छंटाई:</em> दिस-फरवरी। कटे हुए हिस्सों पर 10% बोर्डो पेस्ट लगाएं।<br />2. <em>विश्राम सुरक्षा:</em> 15 दिन के अंतराल पर गोबर खाद, जैव-एजेंट और तांबे के स्प्रे लगाएं।<br />3. <em>तनाव प्रेरण:</em> 100% प्राकृतिक पत्ती झड़ने को प्रेरित करने के लिए मार्च के मध्य में सिंचाई बंद करें।<br />4. <em>सौरकरण:</em> नोडल बैक्टीरिया को मारने के लिए पत्तियों से रहित शाखाओं को 15-20 दिनों के लिए धूप में खुला रखें।<br />5. <em>हल्की छंटाई:</em> ऊपरी 8-10 इंच की छंटाई करें, बोर्डो पेस्ट लगाएं।<br />6. <em>छिड़काव:</em> स्ट्रेप्टोसाइक्लिन @ 0.5 ग्राम/लीटर + सीओसी @ 2.5 ग्राम/लीटर या ब्रोनोपोल 95% @ 0.5 ग्राम/लीटर + कैप्टन 50% डब्ल्यूपी @ 3 ग्राम/लीटर का छिड़काव करें।",
    te: "<strong>లక్షణాలు:</strong> ఆకుల వెనుక భాగంలో నీటి మచ్చలు పడి నల్లటి మచ్చలుగా మారుతాయి. కాయలపై L/Y ఆకారంలో పగుళ్లు ఏర్పడతాయి. వర్షం తర్వాత తెల్లటి జిగురు కారుతుంది.<br /><strong>BBD 6-దశల నివారణ:</strong><br />1. <em>కత్తిరింపు:</em> డిసెంబర్-ఫిబ్రవరి. కత్తిరించిన చివరలకు 10% బోర్డో পেస్ట్ పూయండి.<br />2. <em>విశ్రాంతి రక్షణ:</em> సేంద్రీయ ఎరువులు, సూడోమోనాస్ మరియు రాగి పిచికారీలను 15 రోజుల విరామంతో అందించండి.<br />3. <em>తాణించడం:</em> ఆకులను రాల్చడానికి మార్చి మధ్యలో నీటిని నిలిపివేయండి.<br />4. <em>ఎండబెట్టడం:</em> బ్యాక్టీరియా చనిపోవడానికి నాగడి కొమ్మలను 15-20 రోజుల పాటు ఎండలో ఉంచండి.<br />5. <em>తేలికపాటి కత్తిరింపు:</em> పై భాగంలో 8-10 ఇంచులు కత్తిరించి బోర్డో పేస్ట్ పూయండి.<br />6. <em>IDIPM పిచికారీ:</em> స్ట్రెప్టోసైక్లిన్ @ 0.5g/L + COC @ 2.5g/L పిచికారీ చేయండి."
  },
  watchWiltTitle: {
    en: "Wilt Complex (Ceratocystis fimbriata)",
    hi: "मुरझा रोग (विल्ट कॉम्प्लेक्स)",
    te: "కొమ్మ ఎండడం/మర వ్యాధి (విల్ట్)"
  },
  watchWiltDesc: {
    en: "<strong>Symptoms:</strong> Foliar yellowing/drooping on a single branch progressing to the whole tree. Roots and lower stems show greyish-brown-black wood discoloration.<br /><strong>Management:</strong> Use solarized soil potting mixtures, plant on raised beds, and apply <em>Aspergillus niger</em> AN27 + Mycorrhiza @ 1kg/acre. At first symptoms, isolate with a 3-4ft trench and drench root zone with Propiconazole 25 EC @ 2ml/L + Chlorpyriphos 20 EC @ 2ml/L (5-10L/tree). Uproot trees with >25% canopy loss and sterilize pits using Formaldehyde solution (formalin).",
    hi: "<strong>लक्षण:</strong> किसी एक शाखा पर पत्तियों का पीला पड़ना/मुरझाना जो बाद में पूरे पेड़ में फैल जाता है। जड़ें और निचला तना भूरा-काला रंग दिखाता है।<br /><strong>प्रबंधन:</strong> सौरकृत मिट्टी के मिश्रण का उपयोग करें, उठी हुई क्यारियों पर रोपण करें, और एस्परजिलस नाइजर एएन27 + माइकोराइजा @ 1 किग्रा/एकड़ डालें। पहले लक्षण पर, 3-4 फीट गहरी खाई बनाकर संक्रमित पेड़ को अलग करें और प्रोपिकोनाज़ोल 25 ईसी @ 2 मिली/लीटर + क्लोरपायरीफॉस 20 ईसी @ 2 मिली/लीटर (5-10 लीटर/पेड़) से ड्रेंचिंग करें। 25% से अधिक खराब हो चुके पेड़ों को उखाड़कर नष्ट करें और गड्ढों को फॉर्मलाडेहाइड (फॉर्मेलिन) से कीटाणुरहित करें।",
    te: "<strong>లక్షణాలు:</strong> ఏదైనా ఒక కొమ్మ పసుపు రంగులోకి మారి ఎండిపోవడం ప్రారంభమై చెట్టంతా ఎండిపోతుంది. వేర్ల లోపల నల్లటి/తపకిరి గీత కనిపిస్తుంది.<br /><strong>నిర్వహణ:</strong> గాదివాఫాలపై మొక్కలు నాటండి, ముడుల వద్ద <em>A. నైజర్</em> AN27 + మైకోరైజా వేయండి. వ్యాధి కనిపించగానే చుట్టూ 3 అడుగుల కందకం తవ్వి వేర్ల వద్ద ప్రొపికోనజోల్ @ 2 ml/L + క్లోర్‌పైరిఫాస్ @ 2 ml/L ద్రావణాన్ని పోయండి. ఎక్కువ ఎండిన చెట్లను కాల్చివేయండి."
  },
  watchBorersTitle: {
    en: "Fruit, Stem, & Shot-hole Borers",
    hi: "छेदक कीट (फल, तना, शॉट-होल)",
    te: "తొలిచే పురుగులు (కాయ, కొమ్మ, షాట్-హోల్)"
  },
  watchBorersDesc: {
    en: "<strong>Fruit Borer (Deudorix isocrates):</strong> Bores holes in fruits, causing frass excretion. Prevent by clipping flower calyxes after pollination, releasing Trichogramma cards, bagging 30-40 days old fruit, and spraying Deltamethrin or Spinosad.<br /><strong>Stem & Shot-hole Borers:</strong> Grubs tunnel into stems (indicated by sawdust). Pasting stems from base to 1.5-2ft twice a year with: 10L water + 4kg red soil + 20ml Chlorpyriphos + 25g COC. Inject dichlorvos 76 EC @ 8-10ml/L in active tunnels and seal with mud.",
    hi: "<strong>फल छेदक (Deudorix isocrates):</strong> फलों में छेद करता है, जिससे मलमूत्र बाहर निकलता है। परागण के तुरंत बाद फूलों के कैलीक्स कप को काटकर, ट्राइकोगामा कार्ड जारी करके, 30-40 दिन पुराने फलों को बैगिंग करके और डेल्टामेथ्रिन या स्पिनोसाड का छिड़काव करके रोकें।<br /><strong>तना और शॉट-होल छेदक:</strong> ग्रब तने में सुरंग बनाते हैं (लकड़ी के बुरादे से संकेत मिलता है)। साल में दो बार 1.5-2 फीट ऊपर तने पर पेस्ट लगाएं: 10 लीटर पानी + 4 किलोग्राम लाल मिट्टी + 20 मिली क्लोरपायरीफॉस + 25 ग्राम सीओसी। सक्रिय सुरंगों में डाइक्लोरवोस 76 ईसी @ 8-10 मिली/लीटर डालें और मिट्टी से बंद करें।",
    te: "<strong>కాయ తొలిచే పురుగు:</strong> కాయకు రంధ్రం చేసి లోపలి గింజలను తింటుంది. నివారణకు 30-40 రోజుల కాయలకు సంచులు వేయండి, స్పిన్నోశాడ్ పిచికారీ చేయండి.<br /><strong>కొమ్మ/షాట్ హోల్ పురుగులు:</strong> కాండం లోపల బూజు రంధ్రాలు చేస్తాయి. ప్రతి సంవత్సరం కాండానికి 10 లీటర్ల నీరు + 4 కిలోల ఎర్రమట్టి + 20 ml క్లోర్‌పైరిఫాస్ + 25g COC మిశ్రమాన్ని పూయండి. రంధ్రాలలో నువాన్ వేసి మట్టితో మూసివేయండి."
  },
  watchSuckingTitle: {
    en: "Sucking Pests & Fruit Piercing Moths",
    hi: "चूसक कीट और रस चूसने वाले पतंगे",
    te: "రసం పీల్చే పురుగులు & కాయను ఆశించే రెక్కల పురుగులు"
  },
  watchSuckingDesc: {
    en: "<strong>Thrips, Aphids, & Mites:</strong> Cause leaf curling, scarring on fruits. Install sticky traps, spray neem oil + karanj oil (3+3 ml/L). Spray chemicals (Acetamiprid, Thiamethoxam) in the evening to protect honeybees. Acaricides (Fenazaquin, Spiromesifen) control mites in dry spells.<br /><strong>Fruit Piercing Moths:</strong> Active Aug-Oct. Pierce Mrig fruits at night. Avoid Mrig bahar in endemic areas, remove host weeds (Tinospora), use light traps, and hang bucket traps with poisoned banana/papaya.",
    hi: "<strong>थ्रिप्स, एफिड्स और माइट्स:</strong> पत्तियों के मुड़ने और फलों पर खरोंच का कारण बनते हैं। चिपचिपे जाल लगाएं, नीम का तेल + करंज का तेल (3+3 मिली/लीटर) छिड़कें। मधुमक्खियों की रक्षा के लिए शाम को रसायनों (एसिटामिप्रिड, थायमेथोक्सम) का छिड़काव करें। सूखा पड़ने पर माइट्स को नियंत्रित करने के लिए एकैरिसाइड्स का छिड़काव करें।<br /><strong>फल चूसने वाले पतंगे:</strong> अगस्त-अक्टूबर सक्रिय रहते हैं। रात में मृग बहार के फलों को छेदते हैं। क्षेत्र में मृग बहार से बचें, खरपतवार नष्ट करें, और जहरीले केले/पपीते के साथ बाल्टी जाल लटकाएं।",
    te: "<strong>తామర, పెను, నల్లి పురుగులు:</strong> ఆకులు ముడుచుకుపోవడం, కాయలపై మచ్చలు రావడం. పసుపు, నీలి రంగు జిగురు బోర్డులు పెట్టండి, వేప నూనె + కరంజ నూనె పిచికారీ చేయండి. సాయంత్రం రసాయనాలు పిచికారీ చేయండి.<br /><strong>పండ్లను పీల్చే రెక్కల పురుగులు:</strong> రాత్రి వేళల్లో పండ్లను రంధ్రం చేసి రసం పీలుస్తాయి. విషపూరిత పండ్ల బుట్టలు పెట్టండి, ఆల్టర్నేటివ్ కలుపు మొక్కలను తొలగించండి."
  },
  marketEyebrow: {
    en: "Export Standards",
    hi: "निर्यात मानक",
    te: "ఎగుమతి ప్రమాణాలు"
  },
  marketTitle: {
    en: "APEDA AnarNet Traceability System",
    hi: "एपीडा अनारनेट ट्रेसिबिलिटी सिस्टम",
    te: "APEDA AnarNet ట్రేసబిలిటీ సిస్టమ్"
  },
  marketDesc1: {
    en: "Exporting to premium markets like the European Union requires strict compliance with food safety and phytosanitary rules. Exporters must register farms with the State Horticulture Department to trace pesticide residues via the AnarNet system.",
    hi: "यूरोपीय संघ जैसे प्रीमियम बाजारों में निर्यात करने के लिए खाद्य सुरक्षा और पादप स्वच्छता नियमों का सख्त अनुपालन आवश्यक है। निर्यातकों को अनारनेट प्रणाली के माध्यम से कीटनाशक अवशेषों का पता लगाने के लिए राज्य बागवानी विभाग के साथ खेतों को पंजीकृत करना होगा।",
    te: "యూరోపియన్ యూనియన్ వంటి ప్రీమియం మార్కెట్లకు ఎగుమతి చేయడానికి ఆహార భద్రత మరియు ఫైటోసానిటరీ నిబంధనల యొక్క కఠినమైన అనుకూలత అవసరం. రైతులు తప్పనిసరిగా AnarNet సిస్టమ్ ద్వారా తోటలను రిజిస్టర్ చేసుకోవాలి."
  },
  marketDesc2: {
    en: "Harvested fruits must pass residue testing (checking 200+ pesticides for MRL compliance). Pack houses must maintain unidirectional workflows (complete isolation between holding, sorting/grading, inspection, and quarantine areas) to prevent cross-contamination.",
    hi: "कटे हुए फलों को अवशेष परीक्षण (MRL अनुपालन के लिए 200+ कीटनाशकों की जांच) पास करना होगा। पैक हाउसों को क्रॉस-संदूषण को रोकने के लिए एकदिशीय कार्यप्रवाह बनाए रखना चाहिए।",
    te: "కోసిన కాయలకు 200 రకాల పురుగుమందుల అవశేషాల నిర్ధారణ పరీక్షలు (MRLs) చేయాలి. కలుషితం కాకుండా ప్యాక్ హౌస్‌లు ఒకే వైపు వెళ్లే (unidirectional) పని విధానాన్ని కలిగి ఉండాలి."
  },
  gradeResidueTitle: {
    en: "Residue Free",
    hi: "अवशेष मुक्त",
    te: "అవశేషాలు లేనివి"
  },
  gradeResidueDesc: {
    en: "Comply with EU Maximum Residue Limits (MRLs). Testing of soil, water, and fruit is monitored by National Referral Labs.",
    hi: "यूरोपीय संघ की अधिकतम अवशेष सीमाओं (MRLs) का अनुपालन करें। मिट्टी, पानी और फलों के परीक्षण की निगरानी राष्ट्रीय संदर्भ प्रयोगशालाओं द्वारा की जाती है।",
    te: "యూరోపియన్ యూనియన్ పురుగుమందుల పరిమితులను (MRLs) పాటించండి. నేల, నీరు, పండ్ల పరీక్షలను జాతీయ ప్రయోగశాల పర్యవేక్షిస్తుంది."
  },
  gradeTraceTitle: {
    en: "Traceability",
    hi: "ट्रेसिबिलिटी",
    te: "ట్రేసబిలిటీ"
  },
  gradeTraceDesc: {
    en: "AnarNet registration traces fruit back to the individual farm block. Phytosanitary certificate (PSC) is mandatory.",
    hi: "अनारनेट पंजीकरण फलों को व्यक्तिगत फार्म ब्लॉक तक ट्रैक करता है। पादप स्वच्छता प्रमाण पत्र (PSC) अनिवार्य है।",
    te: "AnarNet రిజిస్ట్రేషన్ ద్వారా పండు ఏ తోట నుండి వచ్చిందో గుర్తించవచ్చు. ఫైటోసానిటరీ సర్టిఫికేట్ (PSC) తప్పనిసరి."
  },
  gradeSOPTitle: {
    en: "Pack House SOP",
    hi: "पैक हाउस एसओपी",
    te: "ప్యాక్ హౌస్ నిబంధనలు"
  },
  gradeSOPDesc: {
    en: "Approved pack houses use insect-proof nets, traps (fruit fly, thrips), and separate quarantined storage areas.",
    hi: "अनुमोदित पैक हाउस कीट-रोधी जाली, जाल (फल मक्खी, थ्रिप्स) और अलग संगरोध भंडारण क्षेत्रों का उपयोग करते हैं।",
    te: "ఆమోదించబడిన ప్యాక్ హౌస్‌లు దోమల జాలీలు, ఈగ सापపాలు మరియు ప్రత్యేక నిర్బంధ నిల్వ గదిని కలిగి ఉంటాయి."
  },
  gradeQualityTitle: {
    en: "Grading & Quality",
    hi: "ग्रेडिंग और गुणवत्ता",
    te: "గ్రేడింగ్ & నాణ్యత"
  },
  gradeQualityDesc: {
    en: "Bhagwa variety is highly preferred. Sort by size (uniform lots), select deep red, soft-seeded fruits, and reject cracked skins.",
    hi: "भगवा किस्म को अत्यधिक प्राथमिकता दी जाती है। आकार (समान लॉट) के अनुसार छाँटें, गहरे लाल, नरम बीज वाले फलों का चयन करें, और फटे छिलके वाले फलों को अस्वीकार करें।",
    te: "భగవా రకానికి ఎక్కువ ప్రాధాన్యత ఇస్తారు. బరువును బట్టి గ్రేడింగ్ చేయండి, పగుళ్లు ఉన్న పండ్లను తిరస్కరించండి."
  },
  contactEyebrow: {
    en: "Farmer Support",
    hi: "किसान सहायता",
    te: "రైతు సేవలు"
  },
  contactTitle: {
    en: "Orchard Guidance Message Builder",
    hi: "बगीचा मार्गदर्शन संदेश निर्माता",
    te: "తోట నివారణ సందేశ తయారీదారు"
  },
  contactDesc: {
    en: "Use this interactive tool to compose a detailed diagnostic message containing crop age, symptoms, and farming practices before contacting your local horticulture officer or export buyer.",
    hi: "अपने स्थानीय बागवानी अधिकारी या निर्यात खरीदार से संपर्क करने से पहले फसल की उम्र, लक्षण और कृषि पद्धतियों वाले विस्तृत नैदानिक संदेश को लिखने के लिए इस इंटरैक्टिव टूल का उपयोग करें।",
    te: "మీ స్థానిక ఉద్యానవన అధికారికి లేదా ఎగుమతి కొనుగోలుదారునికి పంట వయస్సు, లక్షణాలు మరియు సేద్య పద్ధతులతో కూడిన సందేశాన్ని సులభంగా తయారు చేసుకోండి."
  },
  lblFarmerName: {
    en: "Farmer Name",
    hi: "किसान का नाम",
    te: "రైతు పేరు"
  },
  lblFarmerLocation: {
    en: "Village or District",
    hi: "गाँव या जिला",
    te: "గ్రామం లేదా జిల్లా"
  },
  lblFarmerNeed: {
    en: "Farm Need",
    hi: "कृषि आवश्यकता",
    te: "సహాయం కోరే విషయం"
  },
  optNeedBBD: {
    en: "BBD Disease / Pest Diagnosis",
    hi: "बीबीडी रोग / कीट निदान",
    te: "BBD తెగులు / కీటకాల నిర్ధారణ"
  },
  optNeedFert: {
    en: "Fertigation & Micronutrient Advice",
    hi: "फर्टिगेशन और सूक्ष्म पोषक तत्व सलाह",
    te: "ఎరువుల యాజమాన్యం & పోషకాల సలహా"
  },
  optNeedExport: {
    en: "AnarNet Farm Registration & Export Support",
    hi: "अनारनेट फार्म पंजीकरण और निर्यात सहायता",
    te: "AnarNet తోట నమోదు & ఎగుమతి సహాయం"
  },
  optNeedSetup: {
    en: "New High-Density Plantation Setup",
    hi: "नया सघन रोपण सेटअप",
    te: "కొత్త అధిక సాంద్రత తోట స్థాపన"
  },
  lblFarmerMsg: {
    en: "Message details",
    hi: "संदेश विवरण",
    te: "సందేశ వివరాలు"
  },
  btnPrepareMsg: {
    en: "Prepare Copy-Ready Message",
    hi: "कॉपी-रेडी संदेश तैयार करें",
    te: "సందేశం సిద్ధం చేయండి"
  },
  footerBrand: {
    en: "Pomegranate Export Hub",
    hi: "अनार निर्यात हब",
    te: "దానిమ్మ ఎగుమతి హబ్"
  },
  footerDesc: {
    en: "Farming guidance is based on ICAR-National Research Centre on Pomegranate (ICAR-NRCP), Solapur and National Institute of Agricultural Extension Management (MANAGE), Hyderabad publications (2022). Always confirm chemical concentrations and local disease warnings with local horticulture officials.",
    hi: "खेती का मार्गदर्शन आईसीएआर-राष्ट्रीय अनार अनुसंधान केंद्र (आईसीएआर-एनआरसीपी), सोलापुर और राष्ट्रीय कृषि विस्तार प्रबंधन संस्थान (मैनेज), हैदराबाद के प्रकाशनों (2022) पर आधारित है। रासायनिक सांद्रता और स्थानीय रोग चेतावनियों की पुष्टि हमेशा स्थानीय बागवानी अधिकारियों के साथ करें।",
    te: "ఈ సమాచారం ICAR-NRCP సోలాపూర్ మరియు MANAGE హైదరాబాద్ (2022) ప్రచురణలపై ఆధారపడి ఉంది. ఎల్లప్పుడూ రసాయనాల మోతాదులకు మీ స్థానిక अधिकारियों సలహా తీసుకోండి."
  },
  linkNRCP: {
    en: "ICAR-NRCP Solapur Portal",
    hi: "आईसीएआर-एनआरसीपी सोलापुर पोर्टल",
    te: "ICAR-NRCP సోలాపూర్ వెబ్‌సైట్"
  },
  linkTNAU: {
    en: "TNAU Agritech Portal",
    hi: "टीएनएयू एग्रीटेक पोर्टल",
    te: "TNAU అగ్రిటెక్ వెబ్‌సైట్"
  }
};


// --- Dynamic Planner Data (Action Planner Section) ---
const farmPlans = {
  new: {
    water: [
      "<strong>Drip Layout:</strong> Install 1 on-line drip emitter per plant (15 cm away) for 6-12 months old trees. Increase to 2 drippers for 2-3 years old trees.",
      "<strong>Quantity:</strong> Apply 2-3 L/day of water during Year 1, increasing to 6-9 L/day in Year 2 depending on temperature.",
      "<strong>Mulching:</strong> Apply organic mulch (compost/leaves) or LLDPE plastic sheet under the canopy basin to prevent soil moisture evaporation and weed growth."
    ],
    spots: [
      "<strong>BBD Spray:</strong> Spray Streptomycin sulphate 90% + Tetracycline hydrochloride 10% (Streptocycline) @ 0.5 g/L + Copper Oxychloride (COC) 50% WP @ 2.5 g/L 1 month after planting in BBD zones.",
      "<strong>Fungal Spots:</strong> Alternate COC sprays with freshly prepared 1% Bordeaux mixture, or use Bronopol @ 0.5 g/L + Captan 50% WP @ 3 g/L.",
      "<strong>Sanitation:</strong> Regularly sweep tree basins to collect and burn fallen leaves. Dust Bleaching Powder (33% Cl) every 3 months @ 100-150g/plant."
    ],
    borer: [
      "<strong>Stem Paste:</strong> Paint tree trunks from base to 1.5 ft twice a year with: 10L water + 4kg red soil + 20ml Chlorpyriphos 20 EC + 25g COC to prevent stem borers.",
      "<strong>Tool Hygiene:</strong> Disinfect pruning tools (secateurs) with 2.5% Sodium Hypochlorite after handling each plant to stop pathogen spread.",
      "<strong>Monitoring:</strong> Scout young twigs for the presence of thrips and release Trichogramma chilonis wasps @ 2.5 lakhs/ha if fruit borer activity is seen in neighboring plots."
    ],
    cracking: [
      "<strong>Canopy Framework:</strong> Train a balanced canopy (3-4 stems after 6-9 months) so the young trunk is not suddenly exposed to harsh sun later, reducing sunscald.",
      "<strong>Steady Watering:</strong> Build a regular irrigation rhythm early. Gaps followed by heavy watering cause internal cell pressure and cracking in young branches.",
      "<strong>Weed Control:</strong> Maintain weed-free basins so young root zones do not face sudden moisture competition or soil hardening."
    ],
    market: [
      "<strong>Variety Selection:</strong> Select high-yield, export-standard cultivars (like Bhagwa or Phule Bhagwa Super) from certified nurseries.",
      "<strong>De-blossoming:</strong> Do not allow the trees to bear fruit for the first two years. Pinch all flowers to direct the plant's energy into strong canopy establishment.",
      "<strong>Orchard Mapping:</strong> Maintain field maps showing the planting date, nursery source, rootstock (if any), and soil chemical test logs."
    ]
  },
  flowering: {
    water: [
      "<strong>Water Initiation:</strong> Start irrigation after the stress period. Apply 2-3 L/day/tree initially, increasing gradually according to seasonal demands.",
      "<strong>Uniformity:</strong> Ensure all drip lines are clean and flushed before crop regulation to avoid dry zones that trigger flower drop.",
      "<strong>Basin Check:</strong> Keep emitters from directly spraying on the trunk base or lower shoots to reduce collar rot risks."
    ],
    spots: [
      "<strong>BBD Warning:</strong> In blight-prone zones, avoid crop regulation in the rainy season (Mrig). Shift to Hasta Bahar (Sep-Oct regulation).",
      "<strong>Defoliation:</strong> Defoliate with Ethrel 39% SC @ 2-2.5 ml/L + DAP @ 5g/L. Collect and burn defoliated leaves immediately.",
      "<strong>Pre-bloom Spray:</strong> Perform light pruning (top 10-15 cm) after leaf fall and immediately spray 1% Bordeaux mixture to sanitize cuts."
    ],
    borer: [
      "<strong>Thrips Trapping:</strong> Install yellow and blue sticky traps prior to flowering (@ 16-20 traps/acre) to monitor thrips and whiteflies.",
      "<strong>Bud Protection:</strong> Spray freshly ground neem seed extract (50 g/L) or 3% Neem oil at bud initiation, followed by Azadirachtin 1500 ppm @ 3.0 ml/L 15 days later.",
      "<strong>Evening Sprays:</strong> Apply all insecticides in the evening to protect honeybees and other natural pollinators."
    ],
    cracking: [
      "<strong>Micronutrient Spray:</strong> Spray Boric Acid @ 0.6% or Solubor @ 0.5% during the pre-bloom stage to improve pollen tube development and fruit set structure.",
      "<strong>Soil Conditioning:</strong> Apply recommended FYM (20 kg) and vermicompost (2 kg) per tree along with 10-30g elemental Sulphur to reduce soil pH.",
      "<strong>Organics:</strong> Apply bioformulations like Aspergillus niger AN27 + Mycorrhiza @ 1kg/acre to increase root surface area and moisture resilience."
    ],
    market: [
      "<strong>AnarNet Start:</strong> Register the orchard farm block with the State Horticulture Department for APEDA AnarNet export certification.",
      "<strong>Crop Load Planning:</strong> Estimate flowering intensity to plan the target crop load. Thin excess flowers to prevent branches from overloading.",
      "<strong>Spray Logs:</strong> Log every fertilizer and chemical active ingredient used, noting the exact spray date to trace the Pre-Harvest Interval (PHI)."
    ]
  },
  fruiting: {
    water: [
      "<strong>Peak Demands:</strong> Walk the drip lines daily and match seasonal requirements: Ambia peak (Apr-Jun) up to 70 L/day, Hasta peak (Feb-Mar) up to 52 L/day.",
      "<strong>Fist Test:</strong> Compress soil at 15-20 cm depth. If it forms a mould that loosens upon falling, moisture is perfect. If it doesn't form a mould, increase irrigation.",
      "<strong>uniform wetting:</strong> Maintain a 2-lateral system with 4-6 drippers per mature tree to ensure the entire root zone is evenly wetted."
    ],
    spots: [
      "<strong>Weekly Scouting:</strong> Scout for oily spots on leaves and fruit. Promptly remove and bury infected fruit in a deep decomposition pit.",
      "<strong>BBD Emergency:</strong> Spray Streptocycline @ 0.5g/L + Bronopol 95% @ 0.5g/L + Copper Hydroxide 53.8% WP @ 2.0g/L + non-ionic sticker at first sign of fruit blight.",
      "<strong>Fungal Spots:</strong> Spray Mancozeb 63% WP + Carbendazim 12% WP @ 2 g/L or Chlorothalonil 75% WP @ 2.0 g/L if Cercospora spots or scab appear."
    ],
    borer: [
      "<strong>Fruit Bagging:</strong> Bag 30-40 days old young fruits with Polypropylene non-woven white bags or butter paper bags to block fruit borer egg-laying.",
      "<strong>Trichogramma:</strong> Release Trichogramma chilonis wasps @ 2.5 lakhs/ha 4 times at 10-day intervals starting at fruit set.",
      "<strong>Chemical Rotation:</strong> Spray Deltamethrin 2.8 EC @ 1.5 ml/L, Spinosad 45% SC @ 0.5 ml/L, or Cyantraniliprole 10.26% OD @ 0.7 ml/L in rotation."
    ],
    cracking: [
      "<strong>Potassium Nitrate:</strong> Apply post-bloom foliar sprays of Potassium Nitrate (1.48-2.25 kg K2O/acre) to improve rind thickness and elasticity.",
      "<strong>Steady Watering:</strong> Do not let soil dry out completely, as sudden heavy irrigation causes the inner pulp to expand faster than the rind, causing splitting.",
      "<strong>Fruit Thinning:</strong> Thin crop loads to single fruits per cluster. Multi-fruit clusters press against each other, increasing sunscald and cracking."
    ],
    market: [
      "<strong>Residue Limits:</strong> Stop using systemic chemicals with long withholding periods. Ensure compliance with EU Maximum Residue Limits (MRLs).",
      "<strong>Size Grading:</strong> Protect fruits from physical scratches. Buyers pay a premium for uniform, scratch-free fruits above 300g.",
      "<strong>Field Shade:</strong> Prepare clean, shaded field assembly points to store picked fruits, reducing field heat before transport."
    ]
  },
  harvest: {
    water: [
      "<strong>Pre-harvest Taper:</strong> Reduce irrigation volume gradually over the last 15 days before final harvest. Do not stop water abruptly.",
      "<strong>Dry Packing:</strong> Do not wash arils or pack wet fruits. Store harvested fruits in clean, dry, shaded crates.",
      "<strong>Rest Drenching:</strong> Drench the orchard floor with Bleaching Powder (33% Cl) @ 25 kg/1000 L water/ha post-harvest to reduce fungal spores."
    ],
    spots: [
      "<strong>Orchard Clean-up:</strong> Collect all post-harvest twigs, dried leaves, and rotten fruits and burn them. Do not pile them near the orchard.",
      "<strong>Wilt Disinfection:</strong> Uproot dead trees (>25% canopy drying). Treat empty pits with Formaldehyde solution (0.5L formalin in 10L water) and cover with plastic for 7 days.",
      "<strong>Rest Spray:</strong> Spray 1% Bordeaux mixture immediately after post-harvest pruning to protect pruned nodes from bacterial entry."
    ],
    borer: [
      "<strong>Excreta Removal:</strong> Gather all bored fruits and bury them at least 2 feet deep to prevent fruit borer larvae from pupating in the soil.",
      "<strong>Shot-hole Paste:</strong> Re-apply stem paste (red soil, chlorpyriphos, and copper oxychloride) up to 2 feet to prevent shot-hole borer infestation.",
      "<strong>Wilt Drenching:</strong> Drench the basins of surrounding trees with Propiconazole 25 EC @ 2 ml/L + Chlorpyriphos 20 EC @ 2 ml/L if wilt-borer signs exist."
    ],
    cracking: [
      "<strong>Prompt Harvesting:</strong> Harvest fruits immediately when they reach maturity (calyx closes, skin turns deep red, fruit sounds metallic when tapped). Over-ripe fruits crack easily.",
      "<strong>Immediate Sorting:</strong> Sort and sell cracked fruits immediately in local markets; do not pack them for export or cold storage.",
      "<strong>Review Records:</strong> Cross-reference seasonal irrigation logs with the percentage of cracked fruits to adjust the water schedule for the next crop."
    ],
    market: [
      "<strong>AnarNet Logs:</strong> Upload pack list logs and chemical history to the AnarNet portal. Obtain a Phytosanitary Certificate (PSC) from NPPO.",
      "<strong>Grade Sorting:</strong> Sort lots into Grade super (size/shape perfect), Grade I, Grade II, and rejects. Pack in cardboard boxes using insect-proof mesh on aeration holes.",
      "<strong>Traceable Transport:</strong> Transport certified export crates in clean, disinfested, and sealed trucks to approved pack houses."
    ]
  }
};

const concernLabels = {
  water: "Water Management & Irrigation",
  spots: "BBD (Bacterial Blight) & Fungal Spots",
  borer: "Borers (Fruit, Stem, Shot-hole)",
  cracking: "Physiological Disorders (Cracking, Sunburn)",
  market: "Export Quality & AnarNet"
};

const stageLabels = {
  new: "New plantation (Pre-bearing, Year 1-2)",
  flowering: "Bahar regulation & crop initiation",
  fruiting: "Fruit development & protection",
  harvest: "Harvest, export grading & rest period"
};

const seasons = {
  ambia: {
    flower: "Jan-Feb",
    fruit: "Mar-Jun",
    harvest: "Jul-Sep"
  },
  mrig: {
    flower: "Jun-Jul",
    fruit: "Aug-Nov",
    harvest: "Dec-Jan"
  },
  hasta: {
    flower: "Sep-Oct",
    fruit: "Nov-Feb",
    harvest: "Mar-May"
  }
};

// --- Language Switching Logic ---
let currentLang = "en";

function changeLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll("[data-translate]").forEach((el) => {
    const key = el.getAttribute("data-translate");
    // Fallback: use requested language, otherwise fall back to English
    const text = (translations[key] && (translations[key][lang] || translations[key]["en"])) || null;
    if (text) {
      if (el.tagName === "OPTION") {
        el.textContent = text;
      } else {
        // Use textContent for safety where possible; preserve simple HTML where present
        if (el.hasAttribute("data-html")) {
          el.innerHTML = text;
        } else {
          el.textContent = text;
        }
      }
    }
  });

  // Save selection
  localStorage.setItem("pom_lang", lang);
}

// Initial Language load
const savedLang = localStorage.getItem("pom_lang");
if (savedLang && ["en", "hi", "te"].includes(savedLang)) {
  langSelector.value = savedLang;
  changeLanguage(savedLang);
}

langSelector.addEventListener("change", (e) => {
  changeLanguage(e.target.value);
});


// --- Drag & Drop File Upload ---
let uploadedFile = null;

uploaderArea.addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", (e) => {
  if (e.target.files.length > 0) {
    handleFile(e.target.files[0]);
  }
});

uploaderArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  uploaderArea.classList.add("dragover");
});

uploaderArea.addEventListener("dragleave", () => {
  uploaderArea.classList.remove("dragover");
});

uploaderArea.addEventListener("drop", (e) => {
  e.preventDefault();
  uploaderArea.classList.remove("dragover");
  if (e.dataTransfer.files.length > 0) {
    handleFile(e.dataTransfer.files[0]);
  }
});

function handleFile(file) {
  if (file && file.type.startsWith("image/")) {
    uploadedFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
      previewImage.src = e.target.result;
      previewContainer.style.display = "block";
    };
    reader.readAsDataURL(file);
    uploaderArea.querySelector("p").textContent = file.name;
  }
}

// --- Network helpers (upload/contact) ---
async function uploadImageToServer(file) {
  if (!file) return null;
  try {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(txt || res.statusText);
    }
    const body = await res.json();
    return body.url || null;
  } catch (err) {
    console.error("uploadImageToServer error:", err);
    return null;
  }
}

async function postContactToServer(payload) {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return res;
  } catch (err) {
    console.error("postContactToServer error:", err);
    throw err;
  }
}

// --- AI Diagnostic Engine & DB ---
const diagnosticDatabase = {
  spots: {
    title: {
      en: "Bacterial Blight (BBD / Oily Spot)",
      hi: "जीवाणु झुलसा (बीबीडी / तैलीय धब्बा)",
      te: "బ్యాక్టీరియల్ బ్లైట్ (BBD / తెగులు)"
    },
    severity: { en: "Severity: HIGH (Bacterial)", hi: "तीव्रता: उच्च (जीवाणु)", te: "తీవ్రత: గరిష్టం (బ్యాక్టీరియల్)" },
    desc: {
      en: "BBD oily spot caused by <em>Xanthomonas axonopodis</em> pv. <em>punicae</em>. It spreads fast in temperatures of 25-30°C and RH >50%, resulting in leaf drop, Y-shaped fruit splits, and node cankers.",
      hi: "जांथेमोनास एक्सोनोपोдिस पीवी पूनिकी के कारण होने वाला बीबीडी तैलीय धब्बा रोग। यह 25-30 डिग्री सेल्सियस और उच्च आर्द्रता में तेजी से फैलता है, जिससे फलों में वाई-आकार के दरारें और तने पर घाव होते हैं।",
      te: "Xanthomonas axonopodis pv. punicae బ్యాక్టీరియా వల్ల ఈ BBD తెగులు వస్తుంది. ఇది 25-30°C ఉష్ణోగ్రత మరియు >50% తేమలో వేగంగా వ్యాపిస్తుంది, దీనివల్ల ఆకులు రాలడం, కాయలపై L/Y ఆకారపు పగుళ్లు మరియు కాండంపై మచ్చలు ఏర్పడతాయి."
    },
    precautions: {
      en: [
        "Sweep tree basins to collect and burn all fallen leaves, branches, and infected fruits.",
        "Dust bleaching powder (33% Cl) every 3 months @ 100-150g/plant in basins to clean ground inoculum.",
        "Prune infected stems 2 inches below cankers and sanitize tools with 2.5% Sodium Hypochlorite after every tree."
      ],
      hi: [
        "गिरे हुए पत्तों, फलों और संक्रमित शाखाओं को इकट्ठा करके बगीचे से बाहर जला दें।",
        "जमीन के कीटाणुओं को नष्ट करने के लिए प्रत्येक 3 माह में 100-150 ग्राम/पेड़ विरंजक चूर्ण (bleaching powder) छिड़कें।",
        "संक्रमित टहनियों को घाव से 2 इंच नीचे काटें और प्रत्येक पेड़ के बाद औजारों को 2.5% सोडियम हाइपोक्लोराइट से साफ करें।"
      ],
      te: [
        "తోటలోని రాలిన ఆకులు, కొమ్మలు మరియు సోకిన కాయలను సేకరించి వెంటనే కాల్చివేయండి.",
        "నేలలోని బ్యాక్టీరియాను నాశనం చేయడానికి ప్రతి 3 నెలలకు ఒకసారి 100-150g బ్లీచింగ్ పౌడర్ (33% క్లోరిన్) వేర్ల చుట్టూ చల్లండి.",
        "వ్యాధి సోకిన కొమ్మలను మచ్చల కంటే 2 ఇంచులు కిందకు కత్తిరించండి. ప్రతి చెట్టు తర్వాత కత్తిరింపు పరికరాలను 2.5% సోడియం హైపోక్లోరైట్‌తో శుభ్రం చేయండి."
      ]
    },
    chemical: {
      en: [
        "<strong>Streptocycline:</strong> Streptomycin sulphate 90% + Tetracycline hydrochloride 10% @ 0.5 g/L mixed with <strong>Kocide 3000</strong> (Copper Hydroxide 53.8% WP) @ 2.0 g/L.",
        "<strong>Bronopol:</strong> 2-bromo-2-nitropropane-1,3-diol (Bronopol 95%) @ 0.5 g/L mixed with <strong>Captab / Merpan</strong> (Captan 50% WP) @ 3 g/L."
      ],
      hi: [
        "<strong>स्ट्रेप्टोसाइक्लिन:</strong> स्ट्रेप्टोमाइसिन सल्फेट 90% + टेट्रासाइक्लिन हाइड्रोक्लोराइड 10% @ 0.5 ग्राम/लीटर को <strong>कोसाइड 3000</strong> (कॉपर हाइड्रॉक्साइड 53.8% डब्ल्यूपी) @ 2.0 ग्राम/लीटर के साथ मिलाएं।",
        "<strong>ब्रोनोपोल:</strong> ब्रोनोपोल 95% @ 0.5 ग्राम/लीटर को <strong>कैप्टाप / मेरपैन</strong> (कैप्टन 50% डब्ल्यूपी) @ 3 ग्राम/लीटर के साथ मिलाकर छिड़काव करें।"
      ],
      te: [
        "<strong>స్ట్రెప్టోసైక్లిన్:</strong> స్ట్రెప్టోమైసిన్ సల్ఫేట్ 90% + టెట్రాసైక్లిన్ హైడ్రోక్లోరైడ్ 10% @ 0.5 g/L ను <strong>కొసైడ్ 3000</strong> (రాగి హైడ్రాక్సైడ్ 53.8% WP) @ 2.0 g/L తో కలిపి పిచికారీ చేయండి.",
        "<strong>బ్రోనోపోల్:</strong> బ్రోనోపోల్ 95% @ 0.5 g/L ను <strong>క్యాప్టాన్ 50% WP</strong> @ 3 g/L తో కలిపి పిచికారీ చేయండి."
      ]
    },
    organic: {
      en: [
        "<strong>Neem Oil:</strong> Foliar spray Neem oil @ 3% (30 ml/L) mixed with mild soap emulsifier as a prophylactic barrier.",
        "<strong>Bordeaux Paste (10%):</strong> Paste cut ends immediately after pruning. Use Linseed oil-based paste during the monsoon season.",
        "<strong>Dashparni Ark:</strong> Spray Dashparni Ark @ 5% concentration (50 ml/L) to build plants biochemical resistance."
      ],
      hi: [
        "<strong>नीम का तेल:</strong> सुरक्षात्मक आवरण के रूप में 3% नीम का तेल (30 मिली/लीटर) हल्के साबुन के घोल के साथ मिलाकर छिड़कें।",
        "<strong>बोर्डो पेस्ट (10%):</strong> छंटाई के तुरंत बाद कटे सिरों पर लेप करें। मानसून में अलसी के तेल आधारित कॉपर लेप का उपयोग करें।",
        "<strong>दशपर्णी अर्क:</strong> पौधों की आंतरिक प्रतिरोधक क्षमता बढ़ाने के लिए 5% दशपर्णी अर्क का छिड़काव करें।"
      ],
      te: [
        "<strong>వేప నూనె:</strong> నివారణ చర్యగా 3% వేప నూనె (30 ml/L) ను సబ్బు నీటితో కలిపి ఆకులపై పిచికారీ చేయండి.",
        "<strong>బోర్డో పేస్ట్ (10%):</strong> కత్తిరించిన కొమ్మల చివరలకు వెంటనే బోర్డో పేస్ట్ పూయండి. వర్షాకాలంలో అవిసె నూనె ఆధారిత కాపర్ పేస్ట్ ఉపయోగించండి.",
        "<strong>దశపర్ణి ఆర్క్:</strong> మొక్కలలో సహజ వ్యాధి నిరోధక శక్తిని పెంచడానికి 5% దశపర్ణి ఆర్క్ (50 ml/L) ను పిచికారీ చేయండి."
      ]
    }
  },
  yellowing: {
    title: {
      en: "Wilt Complex (Ceratocystis Root Rot)",
      hi: "मुरझा रोग (विल्ट कॉम्प्लेक्स)",
      te: "కొమ్మ ఎండడం/మర వ్యాధి (విల్ట్)"
    },
    severity: { en: "Severity: HIGH (Fungal / Nematode)", hi: "तीव्रता: उच्च (कवक / कृमि)", te: "తీవ్రత: గరిష్టం (శిలీంధ్రం / నెమటోడ్)" },
    desc: {
      en: "Xylem clogging caused by <em>Ceratocystis fimbriata</em> fungus, often accompanied by root-knot nematodes or shot-hole borers. Leads to branch drying and root death.",
      hi: "सेराटोसिस्टिस फाइब्रिएटा कवक के कारण जाइलम (xylem) का अवरुद्ध होना, जिसके साथ अक्सर रूट-नॉट नेमाटोड भी होते हैं। इससे शाखाएं सूख जाती हैं और जड़ें सड़ जाती हैं।",
      te: "Ceratocystis fimbriata శిలీంధ్రం వల్ల చెట్టు యొక్క కాండం మరియు వేర్లు బ్లాక్ అవుతాయి. దీనివల్ల మొదట ఒక కొమ్మ ఆకులు పసుపు రంగులోకి మారి ఎండిపోయి, ఆపై చెట్టంతా చనిపోతుంది."
    },
    precautions: {
      en: [
        "Ensure saplings are planted on raised beds (1-1.5 ft height) to maintain root zone aeration.",
        "Dig a 3-4 feet isolation trench between healthy and wilt-affected trees to prevent root-graft transmission.",
        "Uproot trees with >25% dry canopy, burn them, and sanitize the pit using Formalin solution (10L water + 0.5L formalin) under sheet for 7 days."
      ],
      hi: [
        "मुलाधार वायु संचार बनाए रखने के लिए उठी क्यारियों (1-1.5 फीट ऊंचाई) पर पौधे लगाना सुनिश्चित करें।",
        "जड़ संपर्क संचरण को रोकने के लिए स्वस्थ और रोगग्रस्त पेड़ों के बीच 3-4 फीट गहरी खाई खोदें।",
        "25% से अधिक सूखे पेड़ों को उखाड़कर जला दें, और गड्ढे को फॉर्मेलिन घोल (10L पानी + 0.5L फॉर्मेलिन) से 7 दिनों तक ढंककर रखें।"
      ],
      te: [
        "వేర్ల వద్ద గాలి ప్రసరణ బాగుండటానికి మొక్కలను 1-1.5 అడుగుల ఎత్తు ఉన్న గాదివాఫాలపై నాటండి.",
        "వేర్ల ద్వారా వ్యాధి వ్యాపించకుండా ఆరోగ్యకరమైన మరియు సోకిన చెట్ల మధ్య 3-4 అడుగుల లోతు కందకం తవ్వండి.",
        "25% కంటే ఎక్కువ ఎండిన చెట్లను వేర్లతో సహా తొలగించి కాల్చివేయండి. పిట్‌ను ఫార్మలిన్ ద్రావణంతో (10L నీరు + 0.5L ఫార్మలిన్) 7 రోజుల పాటు మూసి ఉంచి నిర్జంతీకరించండి."
      ]
    },
    chemical: {
      en: [
        "<strong>Propiconazole Drench:</strong> Drench root zones with <strong>Conzole / Tilt</strong> (Propiconazole 25 EC) @ 2 ml/L + <strong>Dursban</strong> (Chlorpyriphos 20 EC) @ 2 ml/L. Use 5-10 L solution per tree.",
        "<strong>Fosetyl-Al:</strong> Apply <strong>Aliette</strong> (Fosetyl-Al 80% WP) @ 6 g/tree, alternating with <strong>Folicur</strong> (Tebuconazole 25.9% EC) @ 3 ml/tree in 10 L water."
      ],
      hi: [
        "<strong>प्रोपिकोनाज़ोल ड्रेंचिंग:</strong> जड़ों के क्षेत्र में <strong>कॉन्ज़ोल / टिल्ट</strong> (प्रोपिकोनाज़ोल 25 ईसी) @ 2 मिली/लीटर + <strong>डर्स्बन</strong> (क्लोरपायरीफॉस 20 ईसी) @ 2 मिली/लीटर का घोल (5-10 लीटर प्रति पेड़) डालें।",
        "<strong>फॉसेटिल-एएल:</strong> 10 लीटर पानी में <strong>एलियट</strong> (फॉसेटिल-एल 80% डब्ल्यूपी) @ 6 ग्राम/पेड़, और <strong>फॉलिकुर</strong> (टेबुकोनाज़ोल 25.9% ईसी) @ 3 मिली/पेड़ बारी-बारी से डालें।"
      ],
      te: [
        "<strong>ప్రొపికోనజోల్ ద్రావణం:</strong> వేర్ల వద్ద <strong>tilt / Conzole</strong> (ప్రొపికోనజోల్ 25 EC) @ 2 ml/L + <strong>క్లోర్‌పైరిఫాస్ 20 EC</strong> @ 2 ml/L కలిపిన ద్రావణాన్ని ప్రతి చెట్టుకు 5-10 లీటర్లు పోయండి.",
        "<strong>ఫోసెటిల్-అల్:</strong> ప్రతి చెట్టుకు <strong>Aliette</strong> (ఫోసెటిల్-అల్ 80% WP) @ 6 g, లేదా <strong>Tebuconazole 25.9% EC</strong> @ 3 ml ను 10 లీటర్ల నీటితో కలిపి వేర్ల వద్ద పోయండి."
      ]
    },
    organic: {
      en: [
        "<strong>Bioformulations:</strong> Soil apply <em>Aspergillus niger</em> (AN27) + Mycorrhiza @ 1 kg/acre mixed in well-decomposed FYM compost to suppress Ceratocystis.",
        "<strong>Jeevamrut:</strong> Drench basins monthly with 5L of freshly prepared liquid Jeevamrut (cow dung, urine, pulse flour, jaggery) per tree.",
        "<strong>Neem Cake:</strong> Apply neem cake @ 2-3 kg/tree annually to restrict nematode activity."
      ],
      hi: [
        "<strong>जैव-निर्माण:</strong> मृदा उपचार के लिए गोबर की खाद में मिलाकर <em>एस्परजिलस नाइजर</em> (AN27) + माइकोराइजा @ 1 किग्रा/एकड़ लगाएं।",
        "<strong>जीवामृत:</strong> प्रत्येक पेड़ के बेसिन में हर महीने 5 लीटर ताजा तैयार तरल जीवामृत डालें।",
        "<strong>नीम केक:</strong> नेмаटोड के नियंत्रण के लिए प्रति वर्ष 2-3 किलोग्राम नीम केक प्रति पेड़ डालें।"
      ],
      te: [
        "<strong>బయో-ఎరువులు:</strong> చెడు బూజును అరికట్టడానికి వేర్ల వద్ద సేంద్రీయ ఎరువుతో పాటు <em>Aspergillus niger</em> (AN27) + మైకోరైజా @ 1 kg/ఎకరం చొప్పున వేయండి.",
        "<strong>జీవామృతం:</strong> ప్రతి నెలా చెట్టుకు 5 లీటర్ల చొప్పున తాజా జీవామృతాన్ని (ఆవు పేడ, మూత్రం, పప్పు పిండి, బెల్లం మిశ్రమం) పోయండి.",
        "<strong>వేప పిండి:</strong> నెమటోడ్ల దాడిని నివారించడానికి ప్రతి ఏటా చెట్టుకు 2-3 కిలోల వేప పిండి వేయండి."
      ]
    }
  },
  holes: {
    title: {
      en: "Borers (Fruit, Stem & Shot-hole Borer)",
      hi: "छेदक कीट (फल, तना, शॉट-होल)",
      te: "తొలిచే పురుగులు (కాయ, కొమ్మ & షాట్-హోల్)"
    },
    severity: { en: "Severity: MEDIUM", hi: "तीव्रता: मध्यम", te: "తీవ్రత: మధ్యమం" },
    desc: {
      en: "Fruit Borer larvae bore into fruit to feed on arils, leading to secondary rot. Stem/Shot-hole borer grubs tunnel wood, weakening structural trunks.",
      hi: "फल छेदक के कैटरपिलर फल के अंदर जाकर दानों को खाते हैं, जिससे फल सड़ जाते हैं। तना/शॉट-होल छेदक तने में गहरे बोगदे बनाते हैं जिससे पेड़ कमजोर हो जाता है।",
      te: "కాయ తొలిచే పురుగు కాయ లోపలికి వెళ్లి గింజలను తింటుంది, దీనివల్ల కాయలు కుళ్ళిపోతాయి. కొమ్మ/షాట్-హోల్ పురుగులు కాండంలో రంధ్రాలు చేసి చెట్టును ఎండబెడతాయి."
    },
    precautions: {
      en: [
        "Bag 30-40 days old young fruits with polypropylene non-woven bags or butter paper bags.",
        "Clip flower calyxes immediately after pollination to reduce fruit borer egg-laying surface.",
        "Uproot dead wood and burn it immediately; do not accumulate woodpiles in or near the orchard."
      ],
      hi: [
        "30-40 दिन पुराने फलों को गैर-बुने पॉलीप्रोपाइलीन बैग या बटर पेपर बैग से ढकें।",
        "अंडे देने की जगह को कम करने के लिए परागण के तुरंत बाद फूलों के कैलीक्स कप को काट लें।",
        "सूखी लकड़ियों को उखाड़कर तुरंत जला दें; बगीचे के पास मृत सूखी लकड़ियों का ढेर न लगाएं।"
      ],
      te: [
        "కాయలపై అండాలు పెట్టకుండా నివారించడానికి 30-40 రోజుల పిందెలకు ప్లాస్టిక్ లేదా బటర్ పేపర్ సంచులు వేయండి.",
        "పుప్పొడి రేణువుల కలయిక తర్వాత పువ్వు యొక్క వెలుపలి కప్పును కత్తిరించడం వల్ల పురుగులు గుడ్లు పెట్టే అవకాశం తగ్గుతుంది.",
        "ఎండిపోయిన కట్టెలను లేదా చెట్లను తోటలో ఉంచకుండా వెంటనే కాల్చివేయండి."
      ]
    },
    chemical: {
      en: [
        "<strong>Fruit Borer Spray:</strong> Spray <strong>Decis</strong> (Deltamethrin 2.8 EC) @ 1.5 ml/L or <strong>Spintor</strong> (Spinosad 45% SC) @ 0.5 ml/L.",
        "<strong>Stem Injection:</strong> Clean borer tunnels with wire, inject <strong>Nuvan</strong> (Dichlorvos 76 EC) @ 8-10 ml/L into tunnels using a syringe, and seal with wet mud."
      ],
      hi: [
        "<strong>फल छेदक स्प्रे:</strong> <strong>डेसिस</strong> (डेल्टामेथ्रिन 2.8 ईसी) @ 1.5 मिली/लीटर या <strong>स्पिनटोर</strong> (स्पिनोसाड 45% एससी) @ 0.5 मिली/लीटर का छिड़काव करें।",
        "<strong>तना परीक्षा:</strong> तार से तने की सुरंग को साफ करें, सिरिंज से <strong>नुवान</strong> (डाइक्लोरवोस 76 ईसी) @ 8-10 मिली/लीटर सुरंग में डालें और ओले की मिट्टी से बंद करें।"
      ],
      te: [
        "<strong>కాయ పురుగు పిచికారీ:</strong> <strong>Decis</strong> (డెల్టామెత్రిన్ 2.8 EC) @ 1.5 ml/L లేదా <strong>Spintor</strong> (స్పిన్నోశాడ్ 45% SC) @ 0.5 ml/L పిచికారీ చేయండి.",
        "<strong>కాండానికి ఇంజెక్షన్:</strong> రంధ్రాలను వైరుతో శుభ్రం చేసి, సిరింజ్ సహాయంతో <strong>Nuvan</strong> (డిక్లోర్‌వాస్ 76 EC) @ 8-10 ml/L ద్రావణాన్ని ఇంజెక్ట్ చేసి, రంధ్రాన్ని ఓలి మట్టితో మూసివేయండి."
      ]
    },
    organic: {
      en: [
        "<strong>Trichogramma cards:</strong> Release egg-parasitoid <em>Trichogramma chilonis</em> @ 2.5 lakhs/ha 4 times at 10-day intervals.",
        "<strong>Neem seed extract:</strong> Spray 5% Neem Seed Kernel Extract (NSKE) @ 50 g/L at bud initiation and flowering stages.",
        "<strong>Trunk Pasting:</strong> Apply paste of 10L water + 4kg red soil + 25g COC + 50ml neem oil from ground to 2ft of trunk."
      ],
      hi: [
        "<strong>ट्राइकोगामा कार्ड:</strong> अंडे के परजीवी <em>ट्राइकोगामा चिलोनीस</em> @ 2.5 लाख/हेक्टेयर 10 दिन के अंतराल पर 4 बार जारी करें।",
        "<strong>नीम बीज का अर्क:</strong> कली बनने और फूल आने के चरणों में 5% नीम बीज की गिरी का अर्क (NSKE) @ 50 ग्राम/लीटर छिड़कें।",
        "<strong>तना लेप:</strong> 10L पानी + 4kg लाल मिट्टी + 25g COC + 50ml नीम का तेल मिलाकर तने पर 2 फीट तक लेप करें।"
      ],
      te: [
        "<strong>ట్రైకోకార్డులు:</strong> గుడ్లను తినే <em>Trichogramma chilonis</em> జీవులను హెక్టారుకు 2.5 లక్షల చొప్పున 10 రోజుల విరామంతో 4 సార్లు తోటలో వదలండి.",
        "<strong>వేప పిక్కల కషాయం:</strong> మొగ్గ మరియు పూత దశల్లో 5% వేప పిక్కల కషాయాన్ని (NSKE) @ 50 g/L పిచికారీ చేయండి.",
        "<strong>కాండానికి పేస్ట్:</strong> 10L నీరు + 4kg ఎర్రమట్టి + 25g COC + 50ml వేప నూనె కలిపి కాండానికి నేల నుండి 2 అడుగుల ఎత్తు వరకు పూయండి."
      ]
    }
  },
  cracking: {
    title: {
      en: "Physiological Cracking & Sunburn",
      hi: "शारीरिक दरारें और सनबर्न",
      te: "శారీరక లోపాలు (కాయ పగుళ్లు & ఎండ దెబ్బ)"
    },
    severity: { en: "Severity: MEDIUM (Abiotic Stress)", hi: "तीव्रता: मध्यम (अजैविक तनाव)", te: "తీవ్రత: మధ్యమం (వాతావరణ లోపం)" },
    desc: {
      en: "Splitting of fruit skin caused by sudden swings in drip irrigation volume, temperature fluctuations near maturity, or Boron deficiency. Sunburn causes black/brown rind blemishes.",
      hi: "परिपक्वता के समय ड्रिप सिंचाई की मात्रा में अचानक उतार-चढ़ाव, तापमान में बदलाव या बोरॉन की कमी के कारण फलों का फटना। सनबर्न से छिलके पर काले-भूरे धब्बे बनते हैं।",
      te: "మొక్క ఎదుగుదల కాలంలో నీటి సరఫరాలో హెచ్చుతగ్గులు, కాయ పక్వానికి వచ్చే సమయంలో తీవ్ర ఉష్ణోగ్రతలు లేదా బోరాన్ లోపం వల్ల కాయలు పగులుతాయి. ఎండ తీవ్రత వల్ల తోలుపై నల్లటి మచ్చలు వస్తాయి."
    },
    precautions: {
      en: [
        "Maintain consistent drip cycles; never apply excessive water suddenly after a dry spell.",
        "Apply organic mulch or LLDPE plastic sheet in basins to regulate soil temperature and moisture.",
        "Thin fruits to single structures; cluster fruits push each other and are more prone to sunburn."
      ],
      hi: [
        "नियमित ड्रिप चक्र बनाए रखें; सूखे के बाद अचानक अत्यधिक पानी न दें।",
        "मिट्टी के तापमान और नमी को नियंत्रित करने के लिए जैविक मल्च या एलएलडीपीई प्लास्टिक शीट का उपयोग करें।",
        "फलों का विरलीकरण करें; आपस में सटे गुच्छेदार फल एक-दूसरे को दबाते हैं जिससे सनबर्न अधिक होता है।"
      ],
      te: [
        "డ్రిప్ ద్వారా నీటి సరఫరా స్థిరంగా ఉంచండి; నేలకు తీవ్రమైన ఎండ తగిలిన తర్వాత ఒక్కసారిగా ఎక్కువ నీరు పెట్టకండి.",
        "నేలలో వేడి మరియు తేమను నియంత్రించడానికి ఎండుటాకులు లేదా మల్చింగ్ షీట్ ఉపయోగించండి.",
        "గుత్తులుగా ఉన్న కాయలను విడి చేయండి; గుంపుగా ఉన్న కాయలు ఒకదానికొకటి ఒత్తిడి కలిగించి పగుళ్లు వస్తాయి."
      ]
    },
    chemical: {
      en: [
        "<strong>Potassium Nitrate:</strong> Spray 13:00:45 (Potassium Nitrate) @ 15-20 g/L post-bloom to improve rind elasticity.",
        "<strong>Boron Spray:</strong> Spray solubor (20% B) or boric acid (17% B) @ 1.0 g/L during pre-bloom and followed by two post-bloom applications (one 10 days after petal fall, one 30 days after)."
      ],
      hi: [
        "<strong>पोटेशियम नाइट्रेट:</strong> छिलके की लोच में सुधार के लिए फूल आने के बाद 13:00:45 (पोटेशियम नाइट्रेट) @ 15-20 ग्राम/लीटर का छिड़काव करें।",
        "<strong>बोरॉन स्प्रे:</strong> कली बनने के दौरान सॉल्युबोर (20% B) या बोरिक एसिड (17% B) @ 1.0 ग्राम/लीटर का छिड़काव करें, इसके बाद दो फूल आने के बाद छिड़काव करें।"
      ],
      te: [
        "<strong>పొటాషియం నైట్రేట్:</strong> తోలు సాగే గుణాన్ని పెంచడానికి పూత తర్వాత 13:00:45 (పొటాషియం నైట్రేట్) @ 15-20 g/L పిచికారీ చేయండి.",
        "<strong>బోరాన్ పిచికారీ:</strong> పూతకు ముందు 1.0 g/L చొప్పున సోలుబోర్ పిచికారీ చేయండి. తర్వాత పిందె పడిన 10 మరియు 30 రోజులకు రెండు పిచికారీలు తీసుకోండి."
      ]
    },
    organic: {
      en: [
        "<strong>Kaolin Clay Spray:</strong> Spray Kaolin Clay @ 5% (50 g/L) on exposed fruits to reflect heat radiation and protect from sunburn.",
        "<strong>Panchagavya:</strong> Apply Panchagavya foliar spray @ 3% (30 ml/L) to boost abiotic stress resistance."
      ],
      hi: [
        "<strong>काओलिन मिट्टी स्प्रे:</strong> सूर्य की किरणों को परावर्तित करने और सनबर्न से बचाने के लिए उजागर फलों पर 5% काओलिन मिट्टी (50 ग्राम/लीटर) का छिड़काव करें।",
        "<strong>पंचगव्य:</strong> अजैविक तनाव प्रतिरोधक क्षमता बढ़ाने के लिए पत्तियों पर 3% पंचगव्य (30 मिली/लीटर) का छिड़काव करें।"
      ],
      te: [
        "<strong>కాయోలిన్ మట్టి పిచికారీ:</strong> ఎండ తీవ్రతను తగ్గించి తోలు కాపాడటానికి 5% కాయోలిన్ క్లే (50 g/L) ద్రావణాన్ని పండ్లపై పిచికారీ చేయండి.",
        "<strong>పంచగవ్య:</strong> వాతావరణ ఒత్తిడిని తట్టుకోవడానికి 3% పంచగవ్య (30 ml/L) ద్రావణాన్ని పిచికారీ చేయండి."
      ]
    }
  },
  silvery: {
    title: {
      en: "Thrips, Aphids, & Mites (Sap Sucking Insects)",
      hi: "चूसक कीट (थ्रिप्स, एफिड्स और माइट्स)",
      te: "రసం పీల్చే పురుగులు (తామర, పేను, నల్లి పురుగులు)"
    },
    severity: { en: "Severity: LOW-MEDIUM", hi: "तीव्रता: कम-मध्यम", te: "తీవ్రత: తక్కువ-మధ్యమం" },
    desc: {
      en: "Sucking insects scrap leaf/bud tissue, causing upward/downward curling, dry terminal shoots, and silvery/brown blemish scars on maturing fruit rind.",
      hi: "रस चूसने वाले कीट पत्तियों और कलियों को खुरचते हैं, जिससे पत्तियां मुड़ जाती हैं, शिखा सूख जाती है, और पके फल के छिलके पर चांदी जैसे या भूरे रंग के धब्बे बनते हैं।",
      te: "రసం పీల్చే పురుగులు ఆకులు మరియు మొగ్గలను గోకి రసం పీల్చుతాయి. దీనివల్ల ఆకులు పైకి లేదా కిందకి ముడుచుకుపోతాయి, కొమ్మలు ఎండిపోతాయి మరియు కాయలపై వెండి రంగు గీతలు పడతాయి."
    },
    precautions: {
      en: [
        "Install blue and yellow sticky traps Prior to flowering (@ 16-20 traps/acre).",
        "Avoid intercropping alternate hosts like chili, brinjal, tomato, and garlic in or near the orchard.",
        "Scout shoots using white paper tap test to identify thrips population before spray."
      ],
      hi: [
        "फूल आने से पहले नीले और पीले रंग के चिपचिपे जाल (@ 16-20 जाल/एकड़) लगाएं।",
        "बाग में या उसके पास मिर्च, बैंगन, टमाटर और लहसुन जैसी वैकल्पिक फसलों की खेती से बचें।",
        "स्प्रे करने से पहले थ्रिप्स की आबादी की पहचान करने के लिए सफेद कागज नल परीक्षण का उपयोग करके अंकुरों की जांच करें।"
      ],
      te: [
        "పూతకు ముందే తోటలో ఎకరాకు 16-20 నీలి, పసుపు జిగురు బోర్డులు ఏర్పాటు చేయండి.",
        "తోట లోపల లేదా చుట్టుపక్కల మిరప, వంకాయ, టమోటా, వెల్లుల్లి వంటి పంటలను అంతరపంటలుగా వేయవద్దు.",
        "పురుగుల ఉధృతిని పరీక్షించడానికి తెలుపు కాగితంపై కొమ్మలను దులిపి తామర పురుగులను లెక్కించండి."
      ]
    },
    chemical: {
      en: [
        "<strong>Thrips Spray:</strong> Spray <strong>Actara</strong> (Thiamethoxam 25% WG) @ 0.5 g/L or Imidacloprid 17.8% SL @ 0.5 ml/L.",
        "<strong>Mite Acaricide:</strong> Spray <strong>Magister</strong> (Fenazaquin 10% EC) @ 1.5 ml/L or <strong>Oberon</strong> (Spiromesifen 24% EC) @ 0.5 ml/L during dry spells."
      ],
      hi: [
        "<strong>थ्रिप्स स्प्रे:</strong> <strong>अकटारा</strong> (थायमेथोक्सम 25% डब्लूजी) @ 0.5 ग्राम/लीटर या इमिडाक्लोप्रिड 17.8% एसएल @ 0.5 मिली/लीटर का छिड़काव करें।",
        "<strong>माइट्स नियंत्रण:</strong> सूखे मौसम में <strong>मैजिस्टर</strong> (फेनाज़ाक्विन 10% ईसी) @ 1.5 मिली/लीटर या <strong>ओबेरॉन</strong> (स्पाइरोमेसिफेन 24% ईसी) @ 0.5 मिली/लीटर छिड़कें।"
      ],
      te: [
        "<strong>తామర పురుగు నివారణ:</strong> <strong>Actara</strong> (థియామెథాక్సమ్ 25% WG) @ 0.5 g/L లేదా ఇమిడాక్లోప్రిడ్ 17.8% SL @ 0.5 ml/L పిచికారీ చేయండి.",
        "<strong>నల్లి పురుగుల నివారణ:</strong> ఎండ తీవ్రత ఎక్కువగా ఉన్నప్పుడు <strong>Magister</strong> (ఫెనాజాక్విన్ 10% EC) @ 1.5 ml/L లేదా <strong>Oberon</strong> @ 0.5 ml/L పిచికారీ చేయండి."
      ]
    },
    organic: {
      en: [
        "<strong>Pongamia & Neem:</strong> Spray Pongamia oil @ 3 ml/L + Neem oil @ 3 ml/L mixed with soap water emulsifier.",
        "<strong>Wettable Sulphur:</strong> Spray Wettable Sulphur 80% WP @ 3 g/L to control mite infestations naturally.",
        "<strong>Herbal Spray:</strong> Apply garlic-chilli extract to deter thrips and aphids naturally."
      ],
      hi: [
        "<strong>करंज और नीम:</strong> साबुन के पानी के साथ करंज का तेल @ 3 मिली/लीटर + नीम का तेल @ 3 मिली/लीटर मिलाकर छिड़कें।",
        "<strong>घुलनशील सल्फर:</strong> माइट्स के हमलों को प्राकृतिक रूप से नियंत्रित करने के लिए घुलनशील सल्फर 80% डब्ल्यूपी @ 3 ग्राम/लीटर का छिड़काव करें।",
        "<strong>हर्बल स्प्रे:</strong> थ्रिप्स और एफिड्स को दूर रखने के लिए लहसुन-मिर्च के अर्क का उपयोग करें।"
      ],
      te: [
        "<strong>కరంజ & వేప నూనె:</strong> కరంజ నూనె @ 3 ml/L + వేప నూనె @ 3 ml/L ను సబ్బు నీటితో కలిపి పిచికారీ చేయండి.",
        "<strong>సల్ఫర్ పిచికారీ:</strong> నల్లి పురుగులను నివారించడానికి నీటిలో కరిగే గంధకం (Wettable Sulphur 80% WP) @ 3 g/L పిచికారీ చేయండి.",
        "<strong>సహజ కషాయం:</strong> తామర, పెను పురుగులను తరిమికొట్టడానికి వెల్లుల్లి-మిర్చి కషాయాన్ని వాడండి."
      ]
    }
  }
};

// --- Soil and Regional Data DB ---
const stateDatabase = {
  maharashtra: {
    risk: {
      en: "<strong>HIGH Risk:</strong> Bacterial Blight (BBD / Oily Spot) and Fusarium/Ceratocystis Wilt. Hotspots include Solapur, Sangli, and Nashik.",
      hi: "<strong>उच्च जोखिम:</strong> जीवाणु झुलसा (BBD / तैलीय धब्बा) और विल्ट (मुरझा रोग)। सोलापुर, सांगली और नासिक संवेदनशील क्षेत्र हैं।",
      te: "<strong>అధిక జోఖిమ్:</strong> బ్యాక్టీరియల్ బ్లైట్ (BBD / తెగులు) మరియు కొమ్మ ఎండడం (మర వ్యాధి). సోలాపూర్, సాంగ్లీ, నాశిక్ ప్రధాన ప్రభావిత ప్రాంతాలు."
    },
    warning: {
      en: "<strong>Recommendation:</strong> Avoid taking Mrig Bahar (monsoon crop). Strictly regulate <strong>Hasta Bahar</strong> (Sep-Oct regulation, winter fruiting) to suppress bacterial spread.",
      hi: "<strong>सिफारिश:</strong> मृग बहार (मानसून फसल) लेने से बचें। जीवाणु प्रसार को दबाने के लिए सख्ती से <strong>हस्त बहार</strong> का पालन करें।",
      te: "<strong>బహార్ సిఫార్సు:</strong> వర్షాకాలంలో వచ్చే మృగ్ బహార్ పంటను వేయకండి. బ్యాక్టీరియా వ్యాప్తిని అరికట్టడానికి కేవలం <strong>హస్తా బహార్</strong> (సెప్టెంబర్-అక్టోబర్ నియంత్రణ) మాత్రమే తీసుకోండి."
    }
  },
  karnataka: {
    risk: {
      en: "<strong>HIGH Risk:</strong> Wilt complex (Ceratocystis fimbriata) and Root-knot Nematode (Meloidogyne incognita). Hotspots in Bagalkot, Koppal, and Vijayapura.",
      hi: "<strong>उच्च जोखिम:</strong> विल्ट रोग (सेराटोसिस्टिस) और रूट-नॉट नेमाटोड (कृमि)। बागलकोट, कोप्पल और विजयपुरा संवेदनशील क्षेत्र हैं।",
      te: "<strong>అధిక జోఖిమ్:</strong> మర వ్యాధి (విల్ట్ శిలీంధ్రం) మరియు వేరుముడి నెమటోడ్లు. బాగల్‌కోట్, కొప్పల్, విజయపుర ప్రధాన ప్రభావిత ప్రాంతాలు."
    },
    warning: {
      en: "<strong>Recommendation:</strong> Intercrop African Marigold (Pusa Narangi/Basanti) for 3-5 months. Treat basins with bio-agents Aspergillus niger AN27 + Mycorrhiza @ 1 kg/acre every 6 months.",
      hi: "<strong>सिफारिश:</strong> 3-5 महीनों के लिए गेंदा फूल का अंतरा-फसलीकरण करें। प्रत्येक 6 माह में जैव-एजेंट एस्परजिलस नाइजर AN27 + माइकोराइजा @ 1 किग्रा/एकड़ डालें।",
      te: "<strong>నివారణ సిఫార్సు:</strong> తోటలో బంతి పూల మొక్కలను 3-5 నెలల పాటు అంతరపంటగా వేయండి. ప్రతి 6 నెలలకు ఒకసారి Aspergillus niger AN27 + మైకోరైజా @ 1 kg/ఎకరం చొప్పున వేర్ల వద్ద వేయండి."
    }
  },
  rajasthan: {
    risk: {
      en: "<strong>HIGH Risk:</strong> Mites, Thrips, and Fruit Cracking due to extreme arid summer winds and heat stress. Hotspots in Jalore, Barmer, and Jodhpur.",
      hi: "<strong>उच्च जोखिम:</strong> अत्यधिक शुष्क गर्मी और लू के कारण माइट्स, थ्रिप्स और फल फटना। जालौर, बाड़मेर और जोधपुर प्रमुख क्षेत्र हैं।",
      te: "<strong>అధిక జోఖిమ్:</strong> వేసవి గాలులు మరియు అధిక ఉష్ణోగ్రతల వల్ల నల్లి పురుగులు, తామర పురుగులు మరియు కాయ పగుళ్లు ఏర్పడటం. జాలోర్, బార్మర్, జోధ్‌పూర్ ప్రధాన ప్రభావిత ప్రాంతాలు."
    },
    warning: {
      en: "<strong>Recommendation:</strong> Establish a double-row boundary Windbreak (Grevillea robusta/Silver Oak, Jamun, or Karonda). Ensure LLDPE plastic mulch is laid after rainy season to save soil moisture.",
      hi: "<strong>सिफारिश:</strong> सीमा पर दोहरी कतार वाली वायुरोधी (windbreak) फसल (सिल्वर ओक, जामुन) लगाएं। नमी बचाने के लिए मानसून के बाद प्लास्टिक मल्च बिछाएं।",
      te: "<strong>రక్షణ సిఫార్సు:</strong> తోట చుట్టూ సరిహద్దుగా రెండు వరుసల వాయురోధక చెట్లను (సిల్వర్ ఓక్, జామూన్) నాటండి. తేమను కాపాడటానికి వర్షాకాలం తర్వాత మల్చింగ్ పేపర్ తప్పనిసరిగా వేయండి."
    }
  },
  gujarat: {
    risk: {
      en: "<strong>MODERATE Risk:</strong> Sucking pests, fruit cracking, and root salinity stress. Areas like Kutch and Bhavnagar.",
      hi: "<strong>मध्यम जोखिम:</strong> चूसक कीट, फल फटना और मिट्टी में नमक की अधिकता (लवणता)। कच्छ और भावनगर संवेदनशील क्षेत्र हैं।",
      te: "<strong>మధ్యస్థ జోఖిమ్:</strong> రసం పీల్చే పురుగులు, కాయ పగుళ్లు మరియు నేలలో ఉప్పు శాతం (సెలైనిటీ) పెరగడం. కచ్ మరియు భావ్‌నగర్ ప్రాంతాలు."
    },
    warning: {
      en: "<strong>Recommendation:</strong> Check irrigation water salinity. Prioritize organic composts, green manuring (Dhaincha/Sunhemp) before flowering, and utilize Kaolin Clay sprays @ 5% during peak sun hours.",
      hi: "<strong>सिफारिश:</strong> सिंचाई पानी की लवणता की जांच करें। फूल आने से पहले हरी खाद (ढैंचा/सनहेम्प) डालें। धूप के दिनों में 5% काओलिन मिट्टी का छिड़काव करें।",
      te: "<strong>సిఫార్సు:</strong> నీటి సెలైనిటీని పరీక్షించండి. పూతకు ముందు పచ్చిరొట్ట ఎరువులు (జనుము, జీలుగ) వేయండి. వేసవిలో పండ్లపై 5% కాయోలిన్ మట్టి పిచికారీ చేయండి."
    }
  },
  andhra: {
    risk: {
      en: "<strong>MODERATE Risk:</strong> Anthracnose fruit rot during late monsoon and Wilt complex in heavy soils. Anantapur and Kadapa districts.",
      hi: "<strong>मध्यम जोखिम:</strong> मानसून के अंत में एन्थ्रेक्नोज (फल सड़न) और भारी मिट्टी में विल्ट रोग। अनंतपुर और कडप्पा जिले प्रभावित क्षेत्र हैं।",
      te: "<strong>మధ్యస్థ జోఖిమ్:</strong> వర్షాకాలం చివరలో వచ్చే ఆంత్రాక్నోస్ కాయ కుళ్ళు తెగులు మరియు నల్లరేగడి నేలలో వచ్చే మర వ్యాధి. అనంతపూర్ మరియు కడప జిల్లాలు."
    },
    warning: {
      en: "<strong>Recommendation:</strong> Keep canopy skirted up to 30-60 cm to improve air aeration and prevent rain-splash spores. Alternate Copper sprays with Carbendazim @ 1 g/L after heavy showers.",
      hi: "<strong>सिफारिश:</strong> हवा के प्रवाह में सुधार के लिए कैनोपी को 30-60 सेमी तक छाँटकर रखें। भारी वर्षा के बाद कॉपर स्प्रे के साथ कार्बेन्डाजिम @ 1 ग्राम/लीटर का छिड़काव करें।",
      te: "<strong>సిఫార్సు:</strong> కాండం నుండి 30-60 సెం.మీ వరకు ఆకులను తొలగించి గాలి ప్రసరించేలా ఉంచండి. వర్షాల తర్వాత కాపర్ పిచికారీలతో పాటు కార్బెండజిమ్ @ 1 g/L మార్పిడి పిచికారీ చేయండి."
    }
  },
  other: {
    risk: {
      en: "<strong>GENERAL Risk:</strong> Sucking pests and fungal leaf spots depending on local temperature cycles.",
      hi: "<strong>सामान्य जोखिम:</strong> स्थानीय तापमान चक्र के अनुसार चूसक कीट और पत्तियों पर फंगल धब्बे।",
      te: "<strong>సాధారణ జోఖిమ్:</strong> స్థానిక వాతావరణాన్ని బట్టి రసం పీల్చే పురుగులు మరియు ఆకుమచ్చ తెగుళ్ళు రావచ్చు."
    },
    warning: {
      en: "<strong>Recommendation:</strong> Check the weekly weather forecast. Follow strict orchard hygiene and sterilize pruning tools after handling each plant.",
      hi: "<strong>सिफारिश:</strong> साप्ताहिक मौसम पूर्वानुमान की जांच करें। सख्त बगीचा स्वच्छता बनाए रखें और औजारों को कीटाणुरहित करें।",
      te: "<strong>సిఫార్సు:</strong> ప్రతి వారం వాతావరణ సూచనలు గమనించండి. కత్తిరింపు పరికరాలను ఎల్లప్పుడూ సానిటైజ్ చేయండి."
    }
  }
};

const soilDatabase = {
  sandy_loam: {
    score: 95,
    status: "success",
    desc: {
      en: "<strong>Sandy Loam / Light Soil is Excellent</strong> for pomegranate cultivation. It provides optimal root aeration and prevents waterlogging, which is key to avoiding root rot.",
      hi: "<strong>बलुई दोमट / हल्की मिट्टी अनार के लिए उत्कृष्ट</strong> है। यह जड़ों को पर्याप्त वायु प्रदान करती है और जलभराव को रोकती है, जिससे जड़ सड़न नहीं होती।",
      te: "<strong>ఇసుకతో కూడిన లోమ్ నేల దానిమ్మ సాగుకు అత్యంత అనుకూలమైనది</strong>. ఇది వేర్లకు గాలి ప్రసరణను బాగు చేసి, నీటి నిల్వను నివారిస్తుంది, దీనివల్ల మర వ్యాధి రాదు."
    },
    advice: {
      en: "Ensure organic mulching to conserve moisture in sandy soils. Apply FYM organic compost annually to maintain nutrients. Spacing of 4.5m x 3.0m is highly recommended.",
      hi: "नमी बनाए रखने के लिए जैविक मल्चिंग का उपयोग करें। पोषक तत्वों को बनाए रखने के लिए सालाना गोबर खाद डालें। 4.5 मीटर x 3.0 मीटर की दूरी सर्वोत्तम है।",
      te: "తేమను కాపాడటానికి సేంద్రీయ మల్చింగ్ ఉపయోగించండి. పోషకాల సమతుల్యత కోసం ప్రతి ఏటా పశువుల ఎరువు వేయండి. 4.5m x 3.0m దూరం సిఫార్సు చేయబడింది."
    }
  },
  clay_loam: {
    score: 80,
    status: "warning",
    desc: {
      en: "<strong>Clay Loam is Moderate-Good</strong>. It retains nutrients well but holds water longer, requiring structured irrigation control.",
      hi: "<strong>चिकनी दोमट मिट्टी मध्यम-अच्छी</strong> है। यह पोषक तत्वों को अच्छी तरह रोकती है लेकिन पानी लंबे समय तक रखती है, जिससे सिंचाई नियंत्रण आवश्यक है।",
      te: "<strong>క్లే లోమ్ నేల మధ్యస్థం-అనుకూలం</strong>. ఇది పోషకాలను బాగా నిల్వ ఉంచుతుంది కానీ నీటిని ఎక్కువ కాలం నిలిపి ఉంచుతుంది, కావున నీటి సరఫరా నియంత్రణ అవసరం."
    },
    advice: {
      en: "Ensure soil does not remain logged for more than 24 hours. Mix sand or murrum in planting pits. Keep close watch on root rot signs after heavy rain.",
      hi: "सुनिश्चित करें कि मिट्टी में 24 घंटे से अधिक पानी जमा न रहे। गड्ढों में बालू या मुरूम मिलाएं। भारी बारिश के बाद जड़ सड़न के लक्षणों पर नजर रखें।",
      te: "నీరు 24 గంటల కంటే ఎక్కువ నిల్వ ఉండకుండా చూసుకోండి. నాటే పిట్లలో ఇసుక లేదా మొరపమట్టి కలపండి. వర్షాల తర్వాత వేరు కుళ్ళు తెగులుపై నిఘా ఉంచండి."
    }
  },
  red_yellow: {
    score: 75,
    status: "warning",
    desc: {
      en: "<strong>Red & Yellow Soil is Moderately Suitable</strong>. It is often acidic with low organic matter but can support orchards after liming and compost applications.",
      hi: "<strong>लाल और पीली मिट्टी मध्यम उपयुक्त है</strong। यह अक्सर अम्लीय होती है और जैविक पदार्थ कम होते हैं, लेकिन चूना और खाद डालने से अच्छी होती है।",
      te: "<strong>చెవులు & పసుపు నేల మధ్యస్థం అనుకూలం</strong>. ఇది సాధారణంగా ఆమ్లీయంగా ఉంటుంది మరియు సేంద్రీయ పదార్థం తక్కువగా ఉంటుంది, కానీ చుందునే మరియు కంపోస్ట్‌తో మెరుగుపరచవచ్చు."
    },
    advice: {
      en: "Apply lime or gypsum to correct acidity. Add well-rotted compost and green manure before planting. Maintain mulching to keep moisture steady.",
      hi: "अम्लता सुधारने के लिए चूना या जिप्सम लगाएं। रोपी के पहले भुनी हुई खाद और हरी खाद मिलाएं। नमी बनाए रखने के लिए मल्चिंग रखें।",
      te: "ఆమ్లతను సరిచేయటానికి చుండును లేదా జిప్సమ్ ఉపయోగించండి. నాటే ముందు బాగా జ్వలించిన కంపోస్ట్ మరియు బడి ఎరువు వేసుకోండి. తేమను స్థిరంగా ఉంచడానికి మల్చ్ చేయండి."
    }
  },
  laterite: {
    score: 65,
    status: "warning",
    desc: {
      en: "<strong>Laterite Soil is Challenging</strong>. It is low in nutrients and has poor water retention, requiring strong soil building before planting.",
      hi: "<strong>लेटाइलाइट मिट्टी चुनौतीपूर्ण है</strong। यह पोषक तत्वों में कम और जलधारण में कमजोर है, इसलिए रोपण से पहले मजबूती से सुधार करना आवश्यक है।",
      te: "<strong>లేట్రైట् నేల సవాల్</strong>. ఇది పోషకాల లోపం మరియు నీటి నిల్వ తక్కువగా ఉంటుంది, కాబట్టి నాటే ముందు మట్టిని బాగా ముడిపెట్టాలి."
    },
    advice: {
      en: "Construct deep pits filled with a balanced soil-murrum mix and organic manure. Use drip irrigation and add biofertilizers to improve structure and moisture retention.",
      hi: "गहरे गड्ढे बनाएं और उन्हें संतुलित मिट्टी-मुरूम मिश्रण व जैविक खाद से भरें। ड्रिप सिंचाई का उपयोग करें और संरचना व नमी बनाए रखने के लिए बायोफर्टिलाइजर डालें।",
      te: "మందంగా చీలే గుంతలు తయారుచేసి వాటిలో సమతుల్య మట్టి-మొరప మిశ్రమం మరియు సేంద్రీయ ఎరువులు నింపండి. డ్రిప్ నీటి పంపిణీ ఉపయోగించి జివోఎరువులను చేర్చండి."
    }
  },
  alluvial: {
    score: 90,
    status: "success",
    desc: {
      en: "<strong>Alluvial Soil is Very Suitable</strong>. Common in river plains, it is fertile and responds well to irrigation and organic matter additions.",
      hi: "<strong>अलुवियल मिट्टी बहुत उपयुक्त है</strong। नदी की घाटियों में आम, यह उपजाऊ होती है और सिंचाई व जैविक पदार्थ डालने पर अच्छी होती है।",
      te: "<strong>ఆలువియల్ నేల చాలా అనుకూలం</strong>. నది కొలమానాలలో సాధారణమైనది, ఇది సారవరంగా ఉంటుంది మరియు నీరుపారుదల మరియు సేంద్రీయ పదార్థాలతో బాగా స్పందిస్తుంది."
    },
    advice: {
      en: "Maintain good drainage with raised beds or ridges. Keep applying organic compost and monitor moisture to avoid temporary waterlogging after heavy rains.",
      hi: "उठी हुई क्यारियों या दरारों से अच्छी जल निकासी बनाए रखें। जैविक खाद लगाते रहें और भारी बारिश के बाद अस्थायी जलभराव पर नजर रखें।",
      te: "ఎత్తైన బెడ్స్ లేదా రిడ్జ్‌లతో మంచి డ్రైనేజ్ ఉంచండి. సేంద్రీయ కంపోస్ట్ ను తరచూ వాడండి మరియు భారీ వర్షాల తర్వాత నీటి నిల్వని గమనించండి."
    }
  },
  saline_alkaline: {
    score: 50,
    status: "danger",
    desc: {
      en: "<strong>Saline / Alkaline Soil is Stressful</strong>. Salt accumulation harms young roots and can reduce fruit set if not corrected.",
      hi: "<strong>लवणीय / क्षारीय मिट्टी तनावपूर्ण है</strong। नमक संचय युवा जड़ों को नुकसान पहुंचाता है और यदि सुधार न हो तो फसल घट सकती है।",
      te: "<strong>ఉప్పు / శోధక నేల ఒత్తిడి కలిగించే</strong>. ఉప్పు నిల్వ యువ వేర్లను హానిచేస్తుంది మరియు సరిచేయకపోతే పండల తయారీ తగ్గిస్తుంది."
    },
    advice: {
      en: "Leach salts with good-quality irrigation water. Apply gypsum and organic matter, and use raised planting mounds to keep roots drier.",
      hi: "अच्छे पानी से नमक को धोएं। जिप्सम और जैविक पदार्थ मिलाएं, और जड़ों को सूखा रखने के लिए उठे हुए मुरूम बनाएं।",
      te: "మంచి నాణ్యత నీటితో ఉప్పులను కడగండి. జిప్సమ్ మరియు సేంద్రీయ పదార్థం వేసి, వేర్లు పొడి ఉండేలా ఉన్నత మళ్లలను ఉపయోగించండి."
    }
  },
  peaty_organic: {
    score: 55,
    status: "warning",
    desc: {
      en: "<strong>Peaty / Organic Soil is Moisture-Heavy</strong>. High organic content can lead to waterlogging and root suffocation if not drained properly.",
      hi: "<strong>पीटी / जैविक मिट्टी अधिक नमी वाली होती है</strong। उच्च जैविक पदार्थ जलभराव और जड़ों की दम घुटने का कारण बन सकते हैं यदि ठीक से न निकाले जाएं।",
      te: "<strong>పీటీ / సేంద్రీయ నేల తేమ ఎక్కువగా ఉంటుంది</strong>. అధిక సేంద్రీయ పదార్థం సరైన డ్రైనేజ్ లేకపోతే నీటి నిల్వకు మరియు వేర్ల సంకోచానికి దారితీయవచ్చు."
    },
    advice: {
      en: "Improve drainage with raised beds and subsurface drains. Avoid planting in the lowest spots and add crushed brick or sand to reduce water retention.",
      hi: "उठी बिस्तरों और भू-तल नालियों से जल निकासी सुधारें। सबसे निचले स्थानों पर न लगाएं और पानी पकड़ने को कम करने के लिए ईंट या रेत मिलाएं।",
      te: "ఉప్పెన మళ్లలు మరియు భూగర్భ నాళాలతో డ్రైనేజ్ మెరుగుపరచండి. కిందివైపు స్థానాలలో పంటలు నాటకూడదు మరియు నీటిని నిలబడకుండా క్రష్ చేసిన ఇసుక లేదా రెత వాడాలి."
    }
  },
  black_cotton: {
    score: 45,
    status: "danger",
    desc: {
      en: "<strong>Black Cotton Soil is High Risk</strong>. High clay content retains water, swelling in wet seasons and cracking in dry seasons, breaking root structures and encouraging Wilt complex.",
      hi: "<strong>काली कपास मिट्टी उच्च जोखिम</strong> वाली है। पानी जमा होने से जड़ें सड़ जाती हैं और गर्मी में गहरी दरारें पड़ने से जड़ें टूट जाती हैं, जिससे विल्ट रोग तेजी से फैलता है।",
      te: "<strong>నల్లరేగడి నేల అధిక జోఖిమ్</strong>. జిగురు నేల నీటిని ఎక్కువ కాలం నిలిపి ఉంచుతుంది. వేసవిలో పగుళ్లు వచ్చి వేర్లు తెగిపోతాయి, దీనివల్ల మర వ్యాధి వేగంగా వ్యాపిస్తుంది."
    },
    advice: {
      en: "<strong>Mandatory Modification:</strong> Must plant trees on <strong>Raised Beds (1-1.5 ft height)</strong>. Install sub-surface drainage lines and apply <em>A. niger</em> AN27 + Mycorrhiza bioformulations every 6 months without fail.",
      hi: "<strong>अनिवार्य संशोधन:</strong> पौधों को <strong>उठी क्यारियों (1-1.5 फीट)</strong> पर लगाएं। जल निकासी लाइनों का निर्माण करें और प्रत्येक 6 माह में जैविक खाद का प्रयोग अनिवार्य रूप से करें।",
      te: "<strong>తప్పనిసరి మార్పు:</strong> మొక్కలను తప్పనిసరిగా <strong>గాదివాఫాలపై (1-1.5 అడుగుల ఎత్తు)</strong> నాటండి. భూగర్భ డ్రైనేజీ కాలువలు ఏర్పాటు చేసి ప్రతి 6 నెలలకు ఒకసారి బయో-ఏజెంట్లు వేయండి."
    }
  },
  rocky: {
    score: 60,
    status: "warning",
    desc: {
      en: "<strong>Rocky / Gravelly Soil is Challenging</strong>. It has low soil depth and very poor water retention capacity.",
      hi: "<strong>पथरीली / बजरीली मिट्टी चुनौतीपूर्ण</strong> है। इसकी गहराई कम होती है और पानी रोकने की क्षमता बहुत कम होती है।",
      te: "<strong>రాతి / మొరప నేల సవాలుతో కూడినది</strong>. నేల లోతు తక్కువగా ఉంటుంది మరియు నీటిని నిల్వ ఉంచే సామర్థ్యం చాలా తక్కువ."
    },
    advice: {
      en: "Plant in dug <strong>Pits (1m x 1m x 1m)</strong> instead of shallow trenches. Fill pits with 1:1 soil & murrum, mixed with 12 kg bio-fertilizer enriched organic compost per plant.",
      hi: "उथली खाइयों के बजाय <strong>गड्ढों (1m x 1m x 1m)</strong> में पौधे लगाएं। गड्ढों को 1:1 मिट्टी और मुरूम से भरें, और 12 किग्रा जैव-समृद्ध गोबर खाद मिलाएं।",
      te: "చానెల్స్ కు బదులుగా <strong>గుంతలలో (1m x 1m x 1m)</strong> మొక్కలు నాటండి. గుంతలను 1:1 మట్టి & మొరపమట్టితో నింపి, మొక్కకు 12 kg ఎరువుల మిశ్రమం వేయండి."
    }
  }
};


// --- Click Handlers & Form Actions ---

// Form Planner Submit
plannerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(plannerForm);
  renderPlanner(formData.get("stage"), formData.get("concern"));
});

function renderPlanner(stage, concern) {
  const tasks = farmPlans[stage][concern];
  resultTitle.innerHTML = `${stageLabels[stage]} <br><small style="color:var(--muted); font-size:0.9rem;">Concern: ${concernLabels[concern]}</small>`;
  resultList.replaceChildren();

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.innerHTML = task;
    resultList.appendChild(item);
  });
}

// Crop Calendar Buttons
document.querySelectorAll("[data-season]").forEach((button) => {
  button.addEventListener("click", () => setSeason(button.dataset.season));
});

function setSeason(seasonName) {
  const season = seasons[seasonName];
  document.querySelector("[data-season-flower]").textContent = season.flower;
  document.querySelector("[data-season-fruit]").textContent = season.fruit;
  document.querySelector("[data-season-harvest]").textContent = season.harvest;

  document.querySelectorAll("[data-season]").forEach((button) => {
    const isActive = button.dataset.season === seasonName;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
}

// AI Scanner Form Logic
btnScan.addEventListener("click", async () => {
  if (!uploadedFile) {
    // Fallback: If no photo is uploaded, simulate scanning with a default demo photo
    uploadedFile = new File([""], "verification-mobile.png", {type: "image/png"});
    previewImage.src = "verification-mobile.png";
    previewContainer.style.display = "block";
    uploaderArea.querySelector("p").textContent = "verification-mobile.png";
  }

  // Trigger Scanning UI Animations
  scanBar.style.display = "block";
  scanProgressContainer.style.display = "block";
  previewContainer.classList.add("scanner-active");
  btnScan.disabled = true;

  let progress = 0;
  scanProgressBar.style.width = "0%";
  
  const interval = setInterval(async () => {
    progress += 5;
    scanProgressBar.style.width = `${progress}%`;
    
    if (progress >= 100) {
      clearInterval(interval);
      
      // Stop Animations
      scanBar.style.display = "none";
      scanProgressContainer.style.display = "none";
      previewContainer.classList.remove("scanner-active");
      btnScan.disabled = false;

      // Try uploading image to server
      let uploadedUrl = null;
      let detectedDisease = null;
      
      if (uploadedFile && uploadedFile.size && uploadedFile.type.startsWith("image/")) {
        formNote.textContent = currentLang === "hi" ? "उपलोड हो रहा है..." : (currentLang === "te" ? "అప్‌లోడ్ చేస్తున్నారు..." : "Uploading...");
        try {
          uploadedUrl = await uploadImageToServer(uploadedFile);
        } catch (e) {
          console.warn("upload failed", e);
        }
        
        if (uploadedUrl) {
          formNote.textContent = currentLang === "hi" ? "रोग का विश्लेषण हो रहा है..." : (currentLang === "te" ? "వ్యాధిని విశ్లేషించుట..." : "Analyzing disease...");
          
          // Detect disease from image using AI
          try {
            detectedDisease = await detectDiseaseFromImage(uploadedFile);
            if (detectedDisease) {
              formNote.textContent = currentLang === "hi" ? "विश्लेषण पूर्ण" : (currentLang === "te" ? "విశ్లేషణ పూర్తి" : "Analysis complete");
            }
          } catch (e) {
            console.warn("disease detection failed", e);
            formNote.textContent = currentLang === "hi" ? "AI विश्लेषण विफल - ड्रॉपडाउन विकल्प का उपयोग करें" : (currentLang === "te" ? "AI విశ్లేషణ విఫలమైంది" : "AI analysis failed - using dropdown");
          }
        } else {
          formNote.textContent = currentLang === "hi" ? "फ़ोटो अपलोड विफल — लोकल व्यू प्रदर्शित" : (currentLang === "te" ? "ఫోటో అప్‌లోడ్ విఫలమైంది" : "Photo upload failed — using local preview");
        }
      }

      // Compute and Display Diagnostic Outcomes
      runDiagnosis(uploadedUrl, detectedDisease);
    }
  }, 100);
});

async function detectDiseaseFromImage(file) {
  try {
    const formData = new FormData();
    formData.append("file", file);
    
    const response = await fetch("/api/detect-disease", {
      method: "POST",
      body: formData
    });
    
    if (!response.ok) {
      throw new Error(`Detection failed: ${response.status}`);
    }
    
    const result = await response.json();
    console.log("Disease detection result:", result);
    
    return result.disease || null;
  } catch (e) {
    console.error("Disease detection error:", e);
    return null;
  }
}

function runDiagnosis(uploadedUrl, detectedDisease) {
  // Use AI-detected disease, fall back to dropdown selection
  const location = symptomLocationSelect.value;
  const type = symptomTypeSelect.value;
  
  let diseaseKey = detectedDisease || (diagnosticDatabase[type] ? type : "spots");
  
  // Validate disease key
  if (!diagnosticDatabase[diseaseKey]) {
    diseaseKey = "spots";
  }
  
  const data = diagnosticDatabase[diseaseKey];
  const selectedState = advisorStateSelect.value;
  
  // Populate result elements
  diagTitle.innerHTML = data.title[currentLang];
  diagDescription.innerHTML = data.desc[currentLang];

  // If an uploaded image URL exists, show a small link to the uploaded photo
  const existingLink = document.getElementById("diag-image-link");
  if (existingLink) existingLink.remove();
  if (uploadedUrl) {
    const link = document.createElement("a");
    link.id = "diag-image-link";
    link.href = uploadedUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.style.display = "block";
    link.style.marginTop = "8px";
    link.textContent = currentLang === "hi" ? "अपलोड की गई फोटो देखें" : (currentLang === "te" ? "అప్‌లోడ్ చేసిన ఫోటో చూడండి" : "View uploaded photo");
    diagDescription.parentNode.insertBefore(link, diagDescription.nextSibling);
  }
  
  // Badges
  diagBadges.replaceChildren();
  const sevBadge = document.createElement("span");
  sevBadge.className = "meta-badge danger";
  sevBadge.textContent = data.severity[currentLang];
  diagBadges.appendChild(sevBadge);
  
  if (selectedState === "maharashtra" && diseaseKey === "spots") {
    const riskBadge = document.createElement("span");
    riskBadge.className = "meta-badge danger";
    riskBadge.textContent = currentLang === "te" ? "మహారాష్ట్ర: అధిక తెగులు వ్యాప్తి ప్రాంతం" : (currentLang === "hi" ? "महाराष्ट्र: अत्यधिक झुलसा प्रभावित क्षेत्र" : "MH: High Blight Outbreak Zone");
    diagBadges.appendChild(riskBadge);
  } else if (selectedState === "karnataka" && diseaseKey === "yellowing") {
    const riskBadge = document.createElement("span");
    riskBadge.className = "meta-badge danger";
    riskBadge.textContent = currentLang === "te" ? "కర్ణాటక: అధిక విల్ట్ రిస్క్ ప్రాంతం" : (currentLang === "hi" ? "కర్ణాटक: अत्यधिक मुरझा रोग प्रवण क्षेत्र" : "KA: High Wilt Risk Zone");
    diagBadges.appendChild(riskBadge);
  }

  // Precautions
  diagPrecautions.replaceChildren();
  data.precautions[currentLang].forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = item;
    diagPrecautions.appendChild(li);
  });
  
  // Chemical remedies
  diagChemical.replaceChildren();
  data.chemical[currentLang].forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = item;
    diagChemical.appendChild(li);
  });
  
  // Organic remedies
  diagOrganic.replaceChildren();
  data.organic[currentLang].forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = item;
    diagOrganic.appendChild(li);
  });
  
  // Display Diagnostic Result Panel
  diagnosisResultPanel.style.display = "block";
  diagnosisResultPanel.scrollIntoView({ behavior: "smooth" });
}

// Soil & Region Advisor Form Logic
advisorForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const state = advisorStateSelect.value;
  const soil = advisorSoilSelect.value;
  
  const stateData = stateDatabase[state];
  const soilData = soilDatabase[soil];
  
  // Display compatibility badge & score
  advisorPercent.textContent = `${soilData.score}%`;
  advisorBadge.className = `compatibility-badge ${soilData.status}`;
  
  // Disease Alerts
  advisorDiseaseDesc.innerHTML = `${stateData.risk[currentLang]}<br><br>${stateData.warning[currentLang]}`;
  
  // Soil Suggestions
  advisorSoilDesc.innerHTML = `${soilData.desc[currentLang]}<br><br><strong>Modification:</strong> ${soilData.advice[currentLang]}`;
  
  // Varietal & Crop Suggestion
  let cropAdvice = "";
  if (state === "maharashtra") {
    cropAdvice = currentLang === "te" ? "మహారాష్ట్రలో <strong>'భగవా'</strong> మరియు <strong>'ఫులే భగవా సూపర్'</strong> రకాలు సిఫార్సు చేయబడ్డాయి. కేవలం <strong>హస్తా బహార్</strong> పంట మాత్రమే తీసుకోండి." : "In Maharashtra, <strong>Bhagwa</strong> and <strong>Phule Bhagwa Super</strong> are the leading export varieties. Take only <strong>Hasta Bahar</strong> to bypass monsoon blight.";
  } else if (state === "rajasthan") {
    cropAdvice = currentLang === "te" ? "రాజస్థాన్‌లో ఎండ తీవ్రతను తట్టుకునే <strong>'జాలోర్ సీడ్‌లెస్'</strong> లేదా <strong>'భగవా'</strong> రకాలు సాగు చేయండి. నీరు స్థిరంగా అందించండి." : "In Rajasthan, plant heat-tolerant varieties like <strong>Jallore Seedless</strong> or <strong>Bhagwa</strong>. Maintain regular water cycles.";
  } else {
    cropAdvice = currentLang === "te" ? "తోటలో <strong>'భగవా'</strong> లేదా <strong>'మృదుల'</strong> రకాలను ఎంచుకోండి. సంవత్సరానికి ఒక బహార్ పంట మాత్రమే తీసుకోండి." : "Select high-yielding certified varieties like <strong>Bhagwa</strong> or <strong>Mridula</strong>. Follow a strict single-crop calendar per year.";
  }
  advisorCropDesc.innerHTML = cropAdvice;
  
  // Display Panel
  advisorResultPanel.style.display = "block";
  advisorResultPanel.scrollIntoView({ behavior: "smooth" });
});

// Contact Form Submit — now posts to backend and copies prepared message
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = (data.get("name") || "").trim();
  const location = (data.get("location") || "").trim();
  const need = data.get("need") || document.getElementById("f-need").value;
  const message = (data.get("message") || "").trim();

  if (!name || !location || !message) {
    formNote.textContent = currentLang === "hi" ? "नाम, स्थान और संक्षिप्त विवरण आवश्यक हैं।" : (currentLang === "te" ? "పేరు, ప్రదేశం మరియు సమాచారం అవసరం" : "Name, location and message are required.");
    return;
  }

  const payload = { name, location, need, message };

  try {
    const res = await postContactToServer(payload);
    if (res.ok) {
      formNote.textContent = currentLang === "hi" ? "संदेश भेज दिया गया (स्थानीय रिकॉर्ड)।" : (currentLang === "te" ? "సందేశం సర్వర్‌కి పంపబడింది" : "Message sent (local record)");
      contactForm.reset();
    } else {
      const txt = await res.text();
      formNote.textContent = currentLang === "hi" ? `सर्वर त्रुटि: ${txt}` : (currentLang === "te" ? `సర్వర్ తప్పిదం: ${txt}` : `Server error: ${txt}`);
    }
  } catch (err) {
    formNote.textContent = currentLang === "hi" ? "नेटवर्क त्रुटि: संदेश स्थानीय रूप से तैयार किया गया।" : (currentLang === "te" ? "నెట్‌వర్క్ లోపం: సందేశం స్థానికంగా సిద్ధం చేశారు" : "Network error: prepared message copied locally.");
  }

  // Also prepare a copy-ready message on the clipboard for quick sharing
  const prepared = [
    `Farmer: ${name}`,
    `Location: ${location}`,
    `Need: ${need}`,
    message ? `Details: ${message}` : "Details: Please inspect the orchard and suggest next steps."
  ].join(" | ");
  if (navigator.clipboard) navigator.clipboard.writeText(prepared).catch(() => {});
});

const pdfList = document.getElementById("pdf-list");
const pdfDetail = document.getElementById("pdf-detail");
const btnLoadPdfPages = document.getElementById("btn-load-pdf-pages");
const pdfPageNumber = document.getElementById("pdf-page-number");
const btnLoadPage = document.getElementById("btn-load-page");

async function loadPdfPages() {
  try {
    const res = await fetch("/api/pdf-pages");
    if (!res.ok) throw new Error("Failed to fetch pages");
    const data = await res.json();
    pdfList.innerHTML = data.pages
      .map(
        (page) =>
          `<article class="pdf-card"><h3>Page ${page.page_number}</h3><pre>${escapeHtml(
            page.text.slice(0, 400)
          )}</pre><button class="button secondary" data-page="${page.page_number}">View full page</button></article>`
      )
      .join("");
  } catch (err) {
    pdfList.innerHTML = `<p class="error">Unable to load PDF pages: ${err.message}</p>`;
  }
}

async function loadPdfPage(pageNumber) {
  if (!pageNumber) return;
  try {
    const res = await fetch(`/api/pdf-page/${pageNumber}`);
    if (!res.ok) throw new Error("Page not found");
    const page = await res.json();
    pdfDetail.innerHTML = `<article class="pdf-full-page"><h3>Page ${page.page_number}</h3><pre>${escapeHtml(page.text)}</pre></article>`;
  } catch (err) {
    pdfDetail.innerHTML = `<p class="error">Unable to load page: ${err.message}</p>`;
  }
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

btnLoadPdfPages?.addEventListener("click", (event) => {
  event.preventDefault();
  loadPdfPages();
});

btnLoadPage?.addEventListener("click", (event) => {
  event.preventDefault();
  const pageNumber = parseInt(pdfPageNumber.value, 10);
  loadPdfPage(pageNumber);
});

pdfList?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-page]");
  if (button) {
    const pageNumber = parseInt(button.dataset.page, 10);
    loadPdfPage(pageNumber);
  }
});

// Header Scrolled effect
window.addEventListener("scroll", updateHeader);
updateHeader();

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 12);
}

menuButton.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  header.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

siteNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    siteNav.classList.remove("open");
    header.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNav.classList.contains("open")) {
    siteNav.classList.remove("open");
    header.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.focus();
  }
});

// Initial Render
renderPlanner("new", "water");
