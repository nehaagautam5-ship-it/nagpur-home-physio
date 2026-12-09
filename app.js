/* ==========================================================================
   Neha Gautam, BPT — Home Physiotherapy in Nagpur
   Client-side Trilingual Switcher (EN / HI / MR), Locality Selector &
   Safe Human-in-the-Loop WhatsApp Booking Builder
   ========================================================================== */

(function () {
  "use strict";

  // Central configuration — Neha replaces  values before deployment
  var SITE_CONFIG = {
    whatsappDisplay: "+91 9834577948",
    // Replace empty string with verified 12-digit number e.g. "9198XXXXXXXX" when confirmed
    whatsappDigits: "919834577948",
    emailDisplay: "nehaagautam5@gmail.com",
    pricing: {
      statusLabel: "Synced 2026-12-09 (01_INCOME_MODEL.md)",
      singleVisitInr: "INR 1,000",
      tenPackInr: "INR 8,500",
      monthlySeniorInr: "INR 9,600 / mo",
      nriSteadyInr: "INR 14,000 / mo",
      nriSteadyUsd: "USD 155",
      nriSteadyGbp: "GBP 120",
      nriSteadyAed: "AED 570",
      nriIntensiveInr: "INR 22,500 / mo",
      nriIntensiveUsd: "USD 250",
      nriIntensiveGbp: "GBP 195",
      nriIntensiveAed: "AED 920"
    }
  };

  var AREAS = [
    "Civil Lines",
    "Dharampeth",
    "Ramdaspeth",
    "Bajaj Nagar",
    "Laxmi Nagar",
    "Shankar Nagar",
    "Pratap Nagar",
    "Sadar",
    "Wardhaman Nagar",
    "Manish Nagar",
    "Besa",
    "Koradi Road",
    "Hingna",
    "MIHAN"
  ];

  var CONDITIONS = {
    en: [
      { id: "post_surgical", label: "Post-Surgical Rehab (TKR / THR / ACL / Spine)" },
      { id: "stroke_neuro", label: "Stroke & Neurological Rehabilitation" },
      { id: "elderly_balance", label: "Elderly Balance & Fall Prevention" },
      { id: "neck_back", label: "Neck, Back & Non-Surgical Spine Pain" },
      { id: "cardiac_sports", label: "Post-Cardiac / Sports Injury Rehab (with doctor clearance)" }
    ],
    hi: [
      { id: "post_surgical", label: "ऑपरेशन के बाद रिहैब (TKR / THR / ACL / स्पाइन)" },
      { id: "stroke_neuro", label: "स्ट्रोक और न्यूरोलॉजिकल रिहैबिलिटेशन" },
      { id: "elderly_balance", label: "बुजुर्गों का संतुलन और गिरने से बचाव" },
      { id: "neck_back", label: "गर्दन, कमर और नॉन-सर्जिकल स्पाइन दर्द" },
      { id: "cardiac_sports", label: "कार्डियक / स्पोर्ट्स चोट रिहैब (डॉक्टर की सलाह अनुसार)" }
    ],
    mr: [
      { id: "post_surgical", label: "शस्त्रक्रियेनंतरची फिजिओथेरपी (TKR / THR / ACL / मणका)" },
      { id: "stroke_neuro", label: "स्ट्रोक व न्यूरोलॉजिकल पुनर्वसन" },
      { id: "elderly_balance", label: "ज्येष्ठांचा समतोल आणि पडण्यापासून संरक्षण" },
      { id: "neck_back", label: "मान, कंबर आणि शस्त्रक्रियेविना मणक्याचे दुखणे" },
      { id: "cardiac_sports", label: "हृदय शस्त्रक्रियेनंतर / क्रीडा दुखापत पुनर्वसन" }
    ]
  };

  var SLOTS = {
    en: [
      "7:00 AM – 9:00 AM",
      "9:00 AM – 11:30 AM",
      "11:30 AM – 1:45 PM (wraps by 2:00 PM)",
      "Flexible between 7:00 AM – 2:00 PM"
    ],
    hi: [
      "सुबह 7:00 – 9:00 बजे",
      "सुबह 9:00 – 11:30 बजे",
      "सुबह 11:30 – दोपहर 1:45 बजे (2:00 बजे तक समाप्त)",
      "सुबह 7:00 – दोपहर 2:00 के बीच कोई भी समय"
    ],
    mr: [
      "सकाळी 7:00 – 9:00 वाजता",
      "सकाळी 9:00 – 11:30 वाजता",
      "सकाळी 11:30 – दुपारी 1:45 वाजता (2:00 पर्यंत पूर्ण)",
      "सकाळी 7:00 – दुपारी 2:00 दरम्यान सोयीची वेळ"
    ]
  };

  var I18N = {
    en: {
      pageTitle: "Home Physiotherapy in Nagpur | Neha Gautam, BPT — Physiotherapist",
      utilHours: "Home Visits: 7:00 AM – 2:00 PM IST • Nagpur",
      utilLangs: "Care in English • हिन्दी • मराठी",
      utilNri: "NRI Parents Care in Nagpur →",
      brandName: "Neha Gautam, BPT",
      brandSub: "Physiotherapist • Home Visits in Nagpur",
      navServices: "Conditions",
      navAreas: "Nagpur Areas",
      navPricing: "Pricing",
      navCreds: "Training",
      navFaq: "FAQ",
      headerCta: "WhatsApp Book",

      heroEyebrow: "Dedicated Home-Visit Physiotherapy • Nagpur, Maharashtra",
      heroTitle: "Structured Physiotherapy Care Delivered to Your Home in Nagpur.",
      heroLead: "Hospital-trained rehabilitation for post-surgical recovery, stroke mobility, senior balance, and neck or back pain—in English, Hindi, and Marathi during morning and midday home-visit hours (7:00 AM – 2:00 PM IST; last visit wraps by 2:00 PM).",
      badgeDegree: "BPT, RGUHS Bengaluru (2019–2024)",
      badgeLang: "English • हिन्दी • मराठी",
      badgeReg: "BPT Qualified • India",
      heroCtaPrimary: "Book Home Visit on WhatsApp",
      heroCtaNri: "For NRI Children Abroad →",
      factScheduleTitle: "Morning & Midday Home Visits (7:00 AM – 2:00 PM)",
      factScheduleText: "No field visits past 2:00 PM IST. Ideal morning energy window for seniors & post-op rehab; post-2:00 PM reserved for remote calls & NRI coordination.",
      factTrainingTitle: "Verified Clinical Rotations",
      factTrainingText: "NIMHANS, SGITO, Sagar Hospitals, Sparsh Hospital (Bengaluru) & Active Care Spine Clinic (Nagpur).",
      factEthicsTitle: "Transparent & Ethical Care",
      factEthicsText: "Clear assessment, honest goal-setting, zero fake reviews, and zero exaggerated cure claims.",
      factContactTitle: "Confirmed Direct Line",
      factContactText: "WhatsApp & Calls: +91 9834577948",

      bookTitle: "Request a Home Visit Slot",
      bookSubtitle: "Pre-fill your Nagpur area & concern to generate your WhatsApp booking request.",
      labelArea: "Nagpur Locality",
      labelCondition: "Primary Care Need",
      labelSlot: "Preferred Visit Window (7:00 AM – 2:00 PM)",
      previewHeading: "Ready-to-send WhatsApp message preview:",
      bookSubmitBtn: "Book via WhatsApp (+91 9834577948)",
      bookSafetyNote: "Confirmations are handled directly by Neha Gautam, BPT. Emergency medical symptoms require urgent hospital care (call 108).",

      credsEyebrow: "Qualifications, Clinical Practice & BPT Internship",
      credsTitle: "Grounded in Nagpur Spine Care & Bengaluru BPT Rotatory Internship",
      credsLead: "Post-graduate Nagpur clinic experience and Feb–Aug 2024 BPT Clinical Rotatory Internship rotations in Bengaluru—presented plainly without unverified claims.",
      credsBannerTitle: "Neha Gautam, BPT — Physiotherapist",
      credsBannerBody: "Bachelor of Physiotherapy (BPT), Rajiv Gandhi University of Health Sciences (RGUHS), Bengaluru July 2024. State/National Council Registration (MSOTPT / NCAHP): . Clinical Rotatory Internship completed Feb–Aug 2024 across NIMHANS, SGITO, Sagar Hospitals, and Sparsh Hospital (Bengaluru). Conservative professional title used in line with current Indian regulatory guidance.",

      rot1Date: "Post-Graduate Clinical Experience • Dec 2024 – Dec 2025",
      rot1Title: "Active Care Physiotherapy – Neck & Back-Pain Clinic, Nagpur",
      rot1Text: "Non-surgical spine treatment, sports injury rehabilitation, functional mobility and strength training, and customized home exercise programs.",
      rot2Date: "BPT Internship • June 2024 – August 2024",
      rot2Title: "NIMHANS, Bengaluru (Neurological Rehab)",
      rot2Text: "Post-surgical and neurological rehabilitation, gait training, and electrotherapy modalities under supervision.",
      rot3Date: "BPT Internship • April 2024 – May 2024",
      rot3Title: "Sanjay Gandhi Institute of Trauma & Orthopedics (SGITO), Bengaluru",
      rot3Text: "Orthopedic and trauma rehabilitation, individualized home exercise programs, and wheelchair assessments/prescriptions.",
      rot4Date: "BPT Internship • Mar–Apr 2024 & May–Jun 2024",
      rot4Title: "Sagar Hospitals, Bengaluru (Cardiac Rehabilitation)",
      rot4Text: "Post-cardiac surgery rehabilitation focused on monitored cardiovascular endurance, breathing mechanics, and progressive strength plans.",
      rot5Date: "BPT Internship • February 2024 – March 2024",
      rot5Title: "Sparsh Hospital, Bengaluru (Sports Injury Rehab)",
      rot5Text: "Rehabilitation for ligament tears, joint dislocations, fractures, and muscle strains using manual therapy, electrotherapy, and progressive strength protocols.",
      rot6Date: "Core Home-Visit Scope",
      rot6Title: "Verified Modalities & Pending Certifications",
      rot6Text: "Core care: therapeutic exercise, manual therapy, gait training, balance & electrotherapy as indicated. All sessions prioritize evidence-informed movement progression and clear caregiver instruction.",

      condEyebrow: "Home-Visit Clinical Focus (7:00 AM – 2:00 PM IST)",
      condTitle: "Conditions Supported at Home",
      condLead: "Ideal for seniors, post-discharge patients who cannot travel in traffic, and Nagpur families wanting attentive 1-on-1 home sessions.",
      c1Title: "Post-Surgical Ortho Rehab (TKR / THR / ACL / Spine)",
      c1Text: "Structured post-hospital mobility after total knee or hip replacement, ligament reconstruction, fracture fixation, or spine surgery.",
      c1List1: "Safe early knee bending, quadriceps activation, and walker/cane progression",
      c1List2: "Stair-climbing and bathroom/bed transfer confidence at home",
      c1List3: "Guided progression aligned with your orthopaedic surgeon's discharge protocol",

      c2Title: "Stroke & Neurological Rehabilitation",
      c2Text: "Patient-paced motor recovery and functional independence training in your parent's familiar home layout.",
      c2List1: "Bed mobility, sit-to-stand balance, and supervised gait training",
      c2List2: "Upper-limb functional practice and stiffness management",
      c2List3: "Hands-on training for family caregivers on safe lifting and transfers",

      c3Title: "Elderly Balance, Strength & Fall Prevention",
      c3Text: "Preventive strength and stability coaching for aging parents experiencing unsteadiness, arthritis stiffness, or fear of falling.",
      c3List1: "Home hazard walkthrough (rugs, bathroom thresholds, lighting)",
      c3List2: "Assistive-device check (walker/stick height or wheelchair fit)",
      c3List3: "Weekly progress tracking option for outstation/NRI families",

      c4Title: "Neck, Back & Non-Surgical Spine Pain",
      c4Text: "Targeted assessment and active rehabilitation for cervical spondylosis, low-back stiffness, sciatica-like symptoms, and desk posture strain.",
      c4List1: "Ergonomic adjustments for MIHAN/WFH professionals & homemakers",
      c4List2: "Gentle manual therapy, mobility work, and core stabilization",
      c4List3: "Clear daily home-exercise plan you can sustain independently",

      scheduleBoxTitle: "Home-Visit Hours & Session Structure",
      scheduleBoxText: "Home visits are scheduled Monday to Saturday strictly between 7:00 AM and 2:00 PM IST (last visit wraps by 2:00 PM). No in-person home visits or Nagpur field travel operate after 2:00 PM IST—post-2:00 PM is reserved exclusively for remote calls and NRI family coordination. Each visit includes ~45–50 minutes of 1-on-1 clinical care plus family guidance.",

      areasEyebrow: "Nagpur Service Coverage",
      areasTitle: "Neighborhoods Covered Across Nagpur",
      areasLead: "Tap your neighborhood below to pre-select it in the booking form. Distance check & travel radius: .",
      areaCluster1Title: "West & Central Nagpur",
      areaCluster2Title: "South & Airport / MIHAN Corridor",
      areaCluster3Title: "East & North Corridors",
      areaNote: "Outside these areas or need an outer-corridor assessment? Message on WhatsApp with your PIN code to check feasibility and travel fee.",

      priceEyebrow: "Transparent Package Structure",
      priceTitle: "Clear Home-Visit Pricing (Nagpur Rate Card)",
      priceLead: "Transparent 1-on-1 home-visit fees calibrated for Nagpur (45–50 min sessions; no hidden machine surcharges or lock-in contracts).",
      p1Tag: "First Visit / Single Session",
      p1Title: "Home Assessment & Treatment Session",
      p1Price: "INR 1,000",
      p1Sub: "45–50 min 1-on-1 visit • Standard single-visit fee",
      p1Li1: "Detailed history, movement & pain baseline check",
      p1Li2: "First hands-on therapy / mobility session",
      p1Li3: "Written or WhatsApp home-exercise plan for family",
      p1Btn: "Book Initial Visit",

      p2Tag: "Most Practical for Post-Op / Stroke",
      p2Title: "10-Session Recovery Pack",
      p2Price: "INR 8,500",
      p2Sub: "INR 850 / visit (15% package savings) • 2–3 week block",
      p2Li1: "Consistent 7:00 AM – 2:00 PM slot reservation",
      p2Li2: "Progressive milestone reassessment on Visit 5 & Visit 10",
      p2Li3: "Caregiver transfer & safety coaching included",
      p2Btn: "Enquire for 10-Session Pack",

      p3Tag: "Continuity & Senior Care",
      p3Title: "Local Monthly Senior Mobility Plan (12 Visits)",
      p3Price: "INR 9,600 / mo",
      p3Sub: "INR 800 / visit (3x/week local Nagpur continuity)",
      p3Li1: "Planned 3x weekly home sessions in Nagpur",
      p3Li2: "Coordination with your treating Nagpur doctor's notes",
      p3Li3: "For NRI weekly English video/photo updates, see NRI Care below",
      p3Btn: "Check Monthly Plan",

      nriBannerTitle: "Living Abroad? Arrange Verified Home Physio for Your Parents in Nagpur.",
      nriBannerText: "Dedicated NRI Parents Care plans (INR 14,000 / USD 155 for 12 visits; INR 22,500 / USD 250 for 20 visits) with 7:00 AM – 2:00 PM Nagpur home visits and post-2:00 PM remote family updates.",
      nriBannerBtn: "Explore NRI Parents Care →",

      stepsEyebrow: "Simple 4-Step Process",
      stepsTitle: "What Happens After You Message",
      s1Title: "1. Share Area & Brief History",
      s1Text: "Send your Nagpur neighborhood, patient age, primary concern, and preferred 7:00 AM – 2:00 PM time window via WhatsApp.",
      s2Title: "2. Confirm Visit & Reports",
      s2Text: "Keep any recent discharge summary, X-ray/MRI, or doctor referral handy. Neha confirms slot availability and fee upfront.",
      s3Title: "3. Structured Home Assessment",
      s3Text: "On Visit 1, we evaluate pain, joint motion, balance, and home safety—then begin safe, tailored treatment.",
      s4Title: "4. Steady Progress & Home Plan",
      s4Text: "Receive simple exercises (explained in EN/HI/MR) and caregiver tips so recovery continues between sessions.",

      faqEyebrow: "Common Questions",
      faqTitle: "Frequently Asked Questions",
      fq1Q: "What happens during the first home physiotherapy visit?",
      fq1A: "The first visit (~45–50 minutes) covers clinical history review, checking surgical discharge notes or scans, assessing movement, strength, and home fall risks, performing safe initial treatment, and explaining a realistic rehab plan to the patient and family.",
      fq2Q: "Do I need a doctor's prescription or hospital discharge summary?",
      fq2A: "For post-surgical (TKR, ACL, spine, cardiac) or recent stroke/fracture cases, please share your orthopaedic, neuro, or cardiac discharge summary and follow-up clearance so home exercises match your surgeon's timeline. For chronic neck/back stiffness, an initial physiotherapy evaluation determines suitability or if physician review is needed.",
      fq3Q: "What equipment should the family keep ready at home?",
      fq3A: "A firm bed or mat with clear walking space, a sturdy chair with armrests, loose comfortable clothing, and any prescribed walker/stick/brace. Neha brings essential portable assessment/therapy tools (such as bands or portable modalities as clinically indicated).",
      fq4Q: "Which Nagpur areas and timings are covered?",
      fq4A: "Home visits operate strictly 7:00 AM – 2:00 PM IST (last visit finishes by 2:00 PM; no field visits past 2:00 PM) across Civil Lines, Dharampeth, Ramdaspeth, Bajaj Nagar, Laxmi Nagar, Shankar Nagar, Pratap Nagar, Sadar, Wardhaman Nagar, Manish Nagar, Besa, Koradi Road, Hingna, and MIHAN . Post-2:00 PM IST is reserved for remote/NRI family calls.",
      fq5Q: "Can NRI children in the US, UK, UAE, Canada, or Australia book for parents in Nagpur?",
      fq5A: "Yes. Visit our dedicated NRI Parents Care page for monthly Nagpur home-visit plans that include weekly WhatsApp video/photo progress summaries (shared strictly with the parent's and family's consent) and indicative USD/GBP/AED billing options.",
      fq6Q: "Do you guarantee a 100% cure or fixed recovery speed?",
      fq6A: "No ethical clinician can guarantee a cure or exact recovery percentage. Outcomes vary by condition severity, age, surgical healing, medical comorbidities, and exercise consistency. We set honest, measurable functional goals (such as safer walking or easier stair use) and communicate progress transparently.",
      fq7Q: "What are Neha Gautam's qualifications and 'Dr.' title usage in India?",
      fq7A: "Neha Gautam holds a Bachelor of Physiotherapy (BPT) from RGUHS, Bengaluru July 2024, with clinical rotations at NIMHANS, SGITO, Sagar Hospitals, Sparsh Hospital, and practice at Active Care Spine Clinic, Nagpur . Because Indian regulatory guidance on the 'Dr.' prefix for physiotherapists remains under appellate review (following the Sept 2025 DGHS directive/withdrawal and Feb–Mar 2026 Kerala HC Division Bench appeal admission), this website uses 'Neha Gautam, BPT — Physiotherapist' conservatively.",

      footerAboutTitle: "Neha Gautam, BPT — Physiotherapist",
      footerAboutText: "Ethical, evidence-informed home-visit physiotherapy in Nagpur, Maharashtra (7:00 AM – 2:00 PM IST; post-2:00 PM remote/NRI coordination). Languages: English, हिन्दी, मराठी.",
      footerLinksTitle: "Quick Links",
      footerLinkHome: "Home Visits Nagpur",
      footerLinkNri: "NRI Parents Care (EN)",
      footerLinkAreas: "Service Areas",
      footerLinkFaq: "FAQ & Scope",
      footerContactTitle: "Booking & Verification",
      footerPhoneLabel: "WhatsApp / Phone:",
      footerEmailLabel: "Email:",
      footerCompliance: "Clinical & Advertising Compliance Note: No patient testimonials, star ratings, before/after photos, or cure guarantees are used on this site. Home physiotherapy is NOT a substitute for emergency medical care—for acute chest pain, sudden severe neurological deficits, fever, or trauma emergencies, call 108 or visit the nearest hospital emergency department immediately.",

      mobileBookBtn: "WhatsApp Book",
      mobileNriBtn: "NRI Parents",
      modalTitle: "Confirm & Copy WhatsApp Booking Request",
      modalAlert: "WhatsApp direct booking ready for +91 9834577948.",
      modalCopyBtn: "Copy Message",
      modalCopiedBtn: "Copied to Clipboard!",
      modalCloseBtn: "Close"
    },

    hi: {
      pageTitle: "नागपुर में होम फिजियोथेरेपी | नेहा गौतम, BPT — फिजियोथेरेपिस्ट",
      utilHours: "होम विजिट समय: सुबह 7:00 – दोपहर 2:00 बजे IST • नागपुर",
      utilLangs: "परामर्श भाषाएँ: English • हिन्दी • मराठी",
      utilNri: "विदेश (NRI) में रहने वाले बच्चों के लिए माता-पिता केयर →",
      brandName: "नेहा गौतम, BPT",
      brandSub: "फिजियोथेरेपिस्ट • नागपुर में घर पर सेवा",
      navServices: "उपचार सेवाएँ",
      navAreas: "नागपुर क्षेत्र",
      navPricing: "शुल्क",
      navCreds: "योग्यता",
      navFaq: "सामान्य प्रश्न",
      headerCta: "WhatsApp बुकिंग",

      heroEyebrow: "नागपुर, महाराष्ट्र में विश्वसनीय होम-विजिट फिजियोथेरेपी",
      heroTitle: "नागपुर में आपके घर पर सुरक्षित और व्यवस्थित फिजियोथेरेपी देखभाल।",
      heroLead: "ऑपरेशन के बाद की रिहैबिलिटेशन, स्ट्रोक/लकवा रिकवरी, बुजुर्गों के संतुलन व चलने-फिरने की क्षमता, और गर्दन व कमर दर्द के लिए व्यक्तिगत होम सेशन—सुबह 7:00 से दोपहर 2:00 बजे के बीच (अंतिम विजिट 2:00 PM तक समाप्त), हिन्दी, मराठी और अंग्रेजी में।",
      badgeDegree: "BPT, RGUHS बेंगलुरु (2019–2024)",
      badgeLang: "हिन्दी • मराठी • English",
      badgeReg: "BPT अर्हताप्राप्त • भारत",
      heroCtaPrimary: "WhatsApp पर होम विजिट बुक करें",
      heroCtaNri: "NRI परिवारों (विदेश) के लिए सेवा →",
      factScheduleTitle: "सुबह व दोपहर होम विजिट (7:00 AM – 2:00 PM)",
      factScheduleText: "दोपहर 2:00 बजे के बाद कोई फील्ड विजिट नहीं। बुजुर्गों और पोस्ट-ऑप रिकवरी के लिए ताज़गी भरा समय; 2:00 PM के बाद रिमोट व NRI परिवार कॉल के लिए आरक्षित।",
      factTrainingTitle: "प्रमाणित क्लिनिकल प्रशिक्षण",
      factTrainingText: "NIMHANS, SGITO, Sagar Hospitals, Sparsh Hospital (बेंगलुरु) और Active Care Spine Clinic (नागपुर)।",
      factEthicsTitle: "ईमानदार व पारदर्शी देखभाल",
      factEthicsText: "स्पष्ट जांच, व्यावहारिक लक्ष्य, कोई नकली रिव्यू नहीं और 'गारंटीड इलाज' जैसे भ्रामक दावे नहीं।",
      factContactTitle: "पुष्ट संपर्क नंबर",
      factContactText: "WhatsApp और कॉल: +91 9834577948",

      bookTitle: "होम विजिट स्लॉट का अनुरोध करें",
      bookSubtitle: "अपना नागपुर इलाका और समस्या चुनें—आपका WhatsApp संदेश अपने आप तैयार हो जाएगा।",
      labelArea: "नागपुर का इलाका",
      labelCondition: "मुख्य समस्या / आवश्यकता",
      labelSlot: "पसंदीदा समय (सुबह 7:00 – दोपहर 2:00)",
      previewHeading: "भेजने के लिए तैयार WhatsApp संदेश:",
      bookSubmitBtn: "WhatsApp पर बुक करें (+91 9834577948)",
      bookSafetyNote: "सभी बुकिंग सीधे नेहा गौतम, BPT द्वारा कन्फर्म की जाती हैं। आपातकालीन मेडिकल लक्षणों के लिए तुरंत 108 पर कॉल करें या नजदीकी अस्पताल जाएँ।",

      credsEyebrow: "शैक्षणिक योग्यता, क्लिनिकल अनुभव एवं BPT इंटर्नशिप",
      credsTitle: "नागपुर स्पाइन क्लिनिक अनुभव और बेंगलुरु BPT रोटेटरी इंटर्नशिप",
      credsLead: "पोस्ट-ग्रेजुएट नागपुर क्लिनिक अनुभव और फरवरी–अगस्त 2024 की बेंगलुरु BPT क्लिनिकल रोटेटरी इंटर्नशिप—बिना किसी बढ़ा-चढ़ाकर किए गए दावों के।",
      credsBannerTitle: "नेहा गौतम, BPT — फिजियोथेरेपिस्ट",
      credsBannerBody: "बैचलर ऑफ फिजियोथेरेपी (BPT), राजीव गांधी स्वास्थ्य विज्ञान विश्वविद्यालय (RGUHS), बेंगलुरु July 2024। राज्य/राष्ट्रीय परिषद पंजीकरण (MSOTPT / NCAHP): । BPT क्लिनिकल रोटेटरी इंटर्नशिप फरवरी–अगस्त 2024 में NIMHANS, SGITO, Sagar Hospitals और Sparsh Hospital (बेंगलुरु) में पूर्ण। पदनाम नोट: ।",

      rot1Date: "पोस्ट-ग्रेजुएट अनुभव • दिसंबर 2024 – दिसंबर 2025 ",
      rot1Title: "Active Care Physiotherapy – नेक व बैक-पेन क्लिनिक, नागपुर",
      rot1Text: "नॉन-सर्जिकल स्पाइन (रीढ़) उपचार, स्पोर्ट्स इंजरी रिहैबिलिटेशन, फंक्शनल मोबिलिटी व स्ट्रेंथ ट्रेनिंग और व्यक्तिगत होम एक्सरसाइज प्लान।",
      rot2Date: "BPT इंटर्नशिप • जून 2024 – अगस्त 2024",
      rot2Title: "NIMHANS, बेंगलुरु (न्यूरोलॉजिकल रिहैब)",
      rot2Text: "सुपरविजन में पोस्ट-सर्जिकल व न्यूरोलॉजिकल रिहैबिलिटेशन, गेट (चलने) की ट्रेनिंग और इलेक्ट्रोथेरेपी ।",
      rot3Date: "BPT इंटर्नशिप • अप्रैल 2024 – मई 2024",
      rot3Title: "संजय गांधी इंस्टीट्यूट ऑफ ट्रॉमा एंड ऑर्थोपेडिक्स (SGITO), बेंगलुरु",
      rot3Text: "हड्डी व ट्रॉमा रिहैब, व्यक्तिगत घरेलू व्यायाम योजना और व्हीलचेयर मूल्यांकन/सुझाव ।",
      rot4Date: "BPT इंटर्नशिप • मार्च–अप्रैल 2024 एवं मई–जून 2024",
      rot4Title: "सागर हॉस्पिटल्स, बेंगलुरु (कार्डियक रिहैबिलिटेशन)",
      rot4Text: "हृदय सर्जरी के बाद की रिहैब—सुरक्षित सहनशक्ति, श्वास तकनीक और क्रमिक शक्ति प्रशिक्षण।",
      rot5Date: "BPT इंटर्नशिप • फरवरी 2024 – मार्च 2024",
      rot5Title: "स्पर्श हॉस्पिटल, बेंगलुरु (स्पोर्ट्स इंजरी रिहैब)",
      rot5Text: "लिगामेंट चोट, जोड़ खिसकने, फ्रैक्चर और मांसपेशियों के खिंचाव के लिए मैनुअल थेरेपी, इलेक्ट्रोथेरेपी और प्रोग्रेसिव स्ट्रेंथ प्रोटोकॉल।",
      rot6Date: "मुख्य होम-विजिट सेवाएँ",
      rot6Title: "प्रमाणित तकनीकें एवं  कौशल",
      rot6Text: "मुख्य सेवाएँ: थेरेप्यूटिक एक्सरसाइज, मैनुअल थेरेपी, गेट ट्रेनिंग, संतुलन व इलेक्ट्रोथेरेपी। अतिरिक्त कौशल (Dry Needling, Kinesio Taping, Women's Health, Weight Management, AHA BLS 2024)  सत्यापन के अधीन हैं।",

      condEyebrow: "होम-विजिट सेवाएँ (सुबह 7:00 – दोपहर 2:00 IST)",
      condTitle: "घर पर उपलब्ध फिजियोथेरेपी सेवाएँ",
      condLead: "बुजुर्गों, अस्पताल से छुट्टी के बाद यात्रा करने में असमर्थ मरीजों और नागपुर में व्यक्तिगत 1-ऑन-1 देखभाल चाहने वाले परिवारों के लिए उपयुक्त।",
      c1Title: "सर्जरी के बाद ऑर्थो रिहैब (TKR / THR / ACL / स्पाइन)",
      c1Text: "घुटने या कूल्हे के प्रत्यारोपण, लिगामेंट सर्जरी, फ्रैक्चर या रीढ़ के ऑपरेशन के बाद घर पर सुरक्षित रिकवरी।",
      c1List1: "घुटने मोड़ने, मांसपेशियों की सक्रियता और वॉकर/छड़ी के सुरक्षित उपयोग की ट्रेनिंग",
      c1List2: "बिस्तर से उठने, बाथरूम जाने और सीढ़ियाँ चढ़ने का आत्मविश्वास",
      c1List3: "आपके ऑर्थोपेडिक सर्जन की डिस्चार्ज सलाह के अनुसार चरणबद्ध प्रगति",

      c2Title: "स्ट्रोक (लकवा) और न्यूरोलॉजिकल रिहैबिलिटेशन",
      c2Text: "मरीज के अपने घर के माहौल में धैर्यपूर्ण मोटर रिकवरी और दैनिक स्वतंत्रता का अभ्यास।",
      c2List1: "करवट बदलने, बैठने-खड़े होने का संतुलन और सुरक्षित चलने का अभ्यास",
      c2List2: "हाथ-पैर की कार्यक्षमता और अकड़न कम करने के लिए लक्षित व्यायाम",
      c2List3: "परिवार के सदस्यों/केयरगिवर को मरीज को सुरक्षित संभालने का प्रशिक्षण",

      c3Title: "बुजुर्गों का संतुलन, ताकत और गिरने से बचाव",
      c3Text: "चलते समय लड़खड़ाहट, जोड़ों की जकड़न या गिरने के डर से जूझ रहे वरिष्ठ नागरिकों के लिए सुरक्षित कार्यक्रम।",
      c3List1: "घर में फिसलन/बाधाओं (कालीन, बाथरूम, रोशनी) की सुरक्षा जांच",
      c3List2: "वॉकर, छड़ी की सही ऊंचाई या व्हीलचेयर फिट की जांच",
      c3List3: "बाहर रहने वाले बच्चों के लिए साप्ताहिक WhatsApp अपडेट का विकल्प",

      c4Title: "गर्दन, कमर और नॉन-सर्जिकल स्पाइन दर्द",
      c4Text: "सर्वाइकल स्पॉन्डिलोसिस, कमर दर्द, साइटिका जैसे लक्षण और लंबे समय बैठकर काम करने से होने वाले दर्द का आकलन।",
      c4List1: "MIHAN / वर्क-फ्रॉम-होम प्रोफेशनल्स और गृहिणियों के लिए पोस्चर सुधार",
      c4List2: "सौम्य मैनुअल थेरेपी, मोबिलिटी और कोर स्टेबिलिटी अभ्यास",
      c4List3: "सरल दैनिक होम-एक्सरसाइज रूटीन जिसे आप आसानी से जारी रख सकें",

      scheduleBoxTitle: "होम विजिट समय और सेशन की रूपरेखा",
      scheduleBoxText: "होम विजिट सोमवार से शनिवार सुबह 7:00 बजे से दोपहर 2:00 बजे IST तक उपलब्ध हैं (अंतिम विजिट दोपहर 2:00 बजे तक समाप्त हो जाती है; )। दोपहर 2:00 बजे के बाद कोई होम विजिट या नागपुर फील्ड वर्क नहीं होता—यह समय केवल ऑनलाइन/रिमोट और NRI परिवार कॉल के लिए आरक्षित है। प्रत्येक सेशन लगभग 45–50 मिनट का होता है ।",

      areasEyebrow: "नागपुर सेवा क्षेत्र",
      areasTitle: "नागपुर में कवर किए जाने वाले प्रमुख इलाके",
      areasLead: "बुकिंग फॉर्म में चुनने के लिए नीचे अपने इलाके पर क्लिक करें। दूरी सीमा: ।",
      areaCluster1Title: "पश्चिम और मध्य नागपुर",
      areaCluster2Title: "दक्षिण और एयरपोर्ट / MIHAN कॉरिडोर",
      areaCluster3Title: "पूर्व और उत्तर नागपुर",
      areaNote: "यदि आपका क्षेत्र इस सूची से बाहर है, तो उपलब्धता और विजिट शुल्क जानने के लिए WhatsApp पर अपना PIN कोड भेजें।",

      priceEyebrow: "पारदर्शी पैकेज संरचना",
      priceTitle: "स्पष्ट होम विजिट शुल्क (नागपुर रेट कार्ड)",
      priceLead: "नागपुर के लिए पारदर्शी 1-ऑन-1 होम विजिट शुल्क (45–50 मिनट सेशन ; कोई छिपा मशीन शुल्क या लॉक-इन कॉन्ट्रैक्ट नहीं)।",
      p1Tag: "पहली जांच / सिंगल सेशन",
      p1Title: "होम असेसमेंट एवं ट्रीटमेंट सेशन",
      p1Price: "INR 1,000",
      p1Sub: "45–50 मिनट व्यक्तिगत विजिट • मानक सिंगल विजिट शुल्क",
      p1Li1: "मरीज के इतिहास, दर्द और मूवमेंट की विस्तृत जांच",
      p1Li2: "पहले ही दिन सुरक्षित थेरेपी व मोबिलिटी सेशन",
      p1Li3: "परिवार के लिए आसान होम-एक्सरसाइज गाइड",
      p1Btn: "पहला सेशन बुक करें",

      p2Tag: "सर्जरी / स्ट्रोक के बाद सबसे उपयोगी",
      p2Title: "10-सेशन रिकवरी पैक",
      p2Price: "INR 8,500",
      p2Sub: "INR 850 / विजिट (15% पैकेज बचत) • 2–3 सप्ताह की योजना",
      p2Li1: "सुबह 7:00 – दोपहर 2:00 के स्लॉट में नियमित प्राथमिकता",
      p2Li2: "5वें और 10वें विजिट पर प्रगति का पुनर्मूल्यांकन",
      p2Li3: "परिवार/केयरगिवर को सुरक्षित सहायता प्रशिक्षण",
      p2Btn: "10-सेशन पैक के बारे में पूछें",

      p3Tag: "निरंतर देखभाल और बुजुर्गों के लिए",
      p3Title: "लोकल मासिक सीनियर मोबिलिटी प्लान (12 विजिट)",
      p3Price: "INR 9,600 / माह",
      p3Sub: "INR 800 / विजिट (सप्ताह में 3 दिन नागपुर निरंतर देखभाल)",
      p3Li1: "नागपुर में सप्ताह में 3 दिन निर्धारित होम विजिट",
      p3Li2: "आपके नागपुर डॉक्टर के निर्देशों के साथ समन्वय",
      p3Li3: "NRI साप्ताहिक अंग्रेजी वीडियो/फोटो रिपोर्ट के लिए नीचे NRI केयर देखें",
      p3Btn: "मासिक प्लान जानें",

      nriBannerTitle: "विदेश में रहते हैं? नागपुर में अपने माता-पिता के लिए होम फिजियोथेरेपी व्यवस्थित करें।",
      nriBannerText: "NRI परिवारों के लिए विशेष मासिक केयर प्लान (12 विजिट: INR 14,000 / USD 155; 20 विजिट: INR 22,500 / USD 250) — सुबह 7:00 – दोपहर 2:00 नागपुर होम विजिट और दोपहर 2:00 के बाद रिमोट परिवार अपडेट सहित।",
      nriBannerBtn: "NRI Parents Care पेज देखें →",

      stepsEyebrow: "आसान 4-चरणीय प्रक्रिया",
      stepsTitle: "संपर्क करने के बाद की प्रक्रिया",
      s1Title: "1. इलाका और समस्या साझा करें",
      s1Text: "WhatsApp पर अपना नागपुर क्षेत्र, मरीज की उम्र, समस्या और सुबह 7:00 – दोपहर 2:00 के बीच का पसंदीदा समय लिखें।",
      s2Title: "2. समय और रिपोर्ट कन्फर्म करें",
      s2Text: "ताजा डिस्चार्ज समरी या X-ray/MRI पास रखें। नेहा विजिट समय और शुल्क पहले ही स्पष्ट बता देंगी।",
      s3Title: "3. घर पर विस्तृत जांच",
      s3Text: "पहले विजिट में दर्द, जोड़ों की गति, संतुलन और घर की सुरक्षा देखकर सुरक्षित उपचार शुरू किया जाता है।",
      s4Title: "4. निरंतर प्रगति व होम प्लान",
      s4Text: "दो सेशन के बीच घर पर करने के लिए आसान व्यायाम (EN/HI/MR में समझाकर) और परिवार को टिप्स दिए जाते हैं।",

      faqEyebrow: "अक्सर पूछे जाने वाले प्रश्न",
      faqTitle: "सामान्य प्रश्न (FAQ)",
      fq1Q: "पहली होम फिजियोथेरेपी विजिट में क्या होता है?",
      fq1A: "पहली विजिट (लगभग 45–50 मिनट ) में मेडिकल रिपोर्ट व सर्जरी डिस्चार्ज नोट की समीक्षा, दर्द, ताकत और गिरने के जोखिम की जांच, सुरक्षित प्रारंभिक उपचार और परिवार को व्यावहारिक रिकवरी योजना समझाना शामिल है।",
      fq2Q: "क्या डॉक्टर की पर्ची या डिस्चार्ज समरी आवश्यक है?",
      fq2A: "सर्जरी (TKR, ACL, स्पाइन, कार्डियक) या हाल ही के स्ट्रोक/फ्रैक्चर के मामलों में अपने सर्जन या न्यूरोलॉजिस्ट की डिस्चार्ज समरी और फॉलो-अप सलाह जरूर दिखाएं। सामान्य कमर या गर्दन दर्द के लिए प्रारंभिक मूल्यांकन में उपयुक्तता जांची जाती है।",
      fq3Q: "परिवार को घर पर क्या तैयारी रखनी होगी?",
      fq3A: "समतल बिस्तर या मैट, चलने के लिए थोड़ी खाली जगह, आर्मरेस्ट वाली मजबूत कुर्सी, आरामदायक कपड़े और उपयोग किए जाने वाले वॉकर/छड़ी। आवश्यक पोर्टेबल अभ्यास उपकरण नेहा साथ लाती हैं।",
      fq4Q: "नागपुर के कौन-से इलाके और समय उपलब्ध हैं?",
      fq4A: "सिविल लाइंस, धरमपेठ, रामदासपेठ, बजाज नगर, लक्ष्मी नगर, शंकर नगर, प्रताप नगर, सदर, वर्धमान नगर, मनीष नगर, बेसा, कोराडी रोड, हिंगना और MIHAN में सुबह 7:00 से दोपहर 2:00 बजे IST तक (अंतिम विजिट 2:00 PM तक समाप्त; 2:00 PM के बाद कोई होम विजिट नहीं) सेवा उपलब्ध है । दोपहर 2:00 बजे के बाद का समय केवल रिमोट/NRI परिवार कॉल के लिए है।",
      fq5Q: "क्या अमेरिका, यूके, यूएई, कनाडा या ऑस्ट्रेलिया में रहने वाले बच्चे अपने माता-पिता के लिए बुकिंग कर सकते हैं?",
      fq5A: "हाँ। हमारे NRI Parents Care पेज पर मासिक होम-विजिट प्लान की पूरी जानकारी है, जिसमें मरीज व परिवार की सहमति से साप्ताहिक WhatsApp वीडियो/फोटो प्रगति रिपोर्ट और USD/GBP/AED बिलिंग विकल्प शामिल हैं।",
      fq6Q: "क्या आप 100% इलाज या निश्चित समय में ठीक होने की गारंटी देती हैं?",
      fq6A: "कोई भी नैतिक स्वास्थ्य विशेषज्ञ 'गारंटीड इलाज' का दावा नहीं कर सकता। सुधार की गति समस्या की गंभीरता, उम्र, सर्जरी की स्थिति और नियमित अभ्यास पर निर्भर करती है। हम ईमानदार लक्ष्य और पारदर्शी प्रगति पर ध्यान देते हैं।",
      fq7Q: "नेहा गौतम की योग्यता और भारत में 'Dr.' शीर्षक की स्थिति क्या है?",
      fq7A: "नेहा गौतम ने RGUHS बेंगलुरु से BPT July 2024 किया है और NIMHANS, SGITO, Sagar Hospitals, Sparsh Hospital व Active Care Spine Clinic नागपुर में प्रशिक्षण/कार्य किया है । सितंबर 2025 के DGHS आदेश/वापसी और फरवरी–मार्च 2026 की केरल हाई कोर्ट डिविजन बेंच अपील सुनवाई के चलते भारत में 'Dr.' उपसर्ग अभी विचाराधीन है, इसलिए यहाँ सुरक्षित रूप से 'नेहा गौतम, BPT — फिजियोथेरेपिस्ट' लिखा गया है ।",

      footerAboutTitle: "नेहा गौतम, BPT — फिजियोथेरेपिस्ट",
      footerAboutText: "नागपुर, महाराष्ट्र में नैतिक और प्रमाण-आधारित होम फिजियोथेरेपी सेवा (सुबह 7:00 – दोपहर 2:00 IST; दोपहर 2:00 के बाद रिमोट/NRI कॉल)। भाषाएँ: English, हिन्दी, मराठी।",
      footerLinksTitle: "त्वरित लिंक",
      footerLinkHome: "नागपुर होम विजिट",
      footerLinkNri: "NRI माता-पिता केयर (EN)",
      footerLinkAreas: "सेवा क्षेत्र",
      footerLinkFaq: "प्रश्न व नियम",
      footerContactTitle: "बुकिंग एवं सत्यापन",
      footerPhoneLabel: "WhatsApp / फ़ोन:",
      footerEmailLabel: "ईमेल:",
      footerCompliance: "चिकित्सीय व विज्ञापन अनुपालन: इस वेबसाइट पर कोई नकली रिव्यू, स्टार रेटिंग, पहले/बाद की तस्वीरें या 'गारंटीड इलाज' के दावे नहीं हैं। होम फिजियोथेरेपी आपातकालीन चिकित्सा का विकल्प नहीं है—सीने में तेज दर्द, अचानक कमजोरी/बोलने में कठिनाई या गंभीर चोट की स्थिति में तुरंत 108 पर कॉल करें या अस्पताल जाएँ।",

      mobileBookBtn: "WhatsApp बुकिंग",
      mobileNriBtn: "NRI केयर",
      modalTitle: "WhatsApp बुकिंग संदेश जांचें और कॉपी करें",
      modalAlert: "फ़ोन नंबर प्लेसहोल्डर सक्रिय है: +91 9834577948। site/app.js में सही नंबर डालने पर यह बटन सीधे WhatsApp खोलेगा।",
      modalCopyBtn: "संदेश कॉपी करें",
      modalCopiedBtn: "कॉपी हो गया!",
      modalCloseBtn: "बंद करें"
    },

    mr: {
      pageTitle: "नागपूरमध्ये घरपोच फिजिओथेरपी | नेहा गौतम, BPT — फिजिओथेरपिस्ट",
      utilHours: "होम व्हिजिट वेळ: सकाळी 7:00 – दुपारी 2:00 IST • नागपूर",
      utilLangs: "सेवा भाषा: English • हिन्दी • मराठी",
      utilNri: "परदेशातील (NRI) मुलांसाठी पालकांची काळजी →",
      brandName: "नेहा गौतम, BPT",
      brandSub: "फिजिओथेरपिस्ट • नागपूरमध्ये घरपोच सेवा",
      navServices: "उपचार सेवा",
      navAreas: "नागपूर विभाग",
      navPricing: "शुल्क",
      navCreds: "प्रशिक्षण",
      navFaq: "नेहमीचे प्रश्न",
      headerCta: "WhatsApp बुकिंग",

      heroEyebrow: "नागपूर, महाराष्ट्र येथे विश्वासार्ह घरपोच फिजिओथेरपी",
      heroTitle: "नागपूरमध्ये तुमच्या घरी सुरक्षित आणि शास्त्रशुद्ध फिजिओथेरपी उपचार.",
      heroLead: "शस्त्रक्रियेनंतरचे पुनर्वसन, स्ट्रोक/पक्षाघात रिकव्हरी, ज्येष्ठांचा समतोल व चालण्याची क्षमता, आणि मान-कंबरदुखीसाठी घरीच वैयक्तिक सेशन—सकाळी 7:00 ते दुपारी 2:00 दरम्यान (शेवटची भेट दुपारी 2:00 पर्यंत पूर्ण), मराठी, हिन्दी आणि इंग्रजीमध्ये.",
      badgeDegree: "BPT, RGUHS बेंगळुरू (2019–2024)",
      badgeLang: "मराठी • हिन्दी • English",
      badgeReg: "BPT पात्र • भारत",
      heroCtaPrimary: "WhatsApp वर होम व्हिजिट बुक करा",
      heroCtaNri: "परदेशातील NRI कुटुंबांसाठी →",
      factScheduleTitle: "सकाळ व दुपारच्या होम व्हिजिट (7:00 AM – 2:00 PM)",
      factScheduleText: "दुपारी 2:00 नंतर कोणत्याही होम व्हिजिट नाहीत. ज्येष्ठ नागरिकांसाठी सकाळचा ताजा वेळ अधिक उपयुक्त; 2:00 PM नंतरचा वेळ रिमोट आणि NRI कुटुंब संवादासाठी राखीव.",
      factTrainingTitle: "मान्यताप्राप्त हॉस्पिटल प्रशिक्षण",
      factTrainingText: "NIMHANS, SGITO, Sagar Hospitals, Sparsh Hospital (बेंगळुरू) व Active Care Spine Clinic (नागपूर).",
      factEthicsTitle: "प्रामाणिक आणि पारदर्शक उपचार",
      factEthicsText: "स्पष्ट तपासणी, वास्तववादी ध्येये, कोणतेही खोटे रिव्ह्यू नाहीत आणि 'खात्रीशीर बरे होण्याचा' दावा नाही.",
      factContactTitle: "थेट संपर्क क्रमांक",
      factContactText: "WhatsApp व कॉल: +91 9834577948",

      bookTitle: "होम व्हिजिटची वेळ मागवा",
      bookSubtitle: "तुमचा नागपूर भाग आणि तक्रार निवडा—WhatsApp संदेश आपोआप तयार होईल.",
      labelArea: "नागपूरमधील परिसर",
      labelCondition: "मुख्य गरज / त्रास",
      labelSlot: "सोयीची वेळ (सकाळी 7:00 – दुपारी 2:00)",
      previewHeading: "पाठवण्यासाठी तयार WhatsApp संदेश:",
      bookSubmitBtn: "WhatsApp वर बुक करा (+91 9834577948)",
      bookSafetyNote: "सर्व अपॉइंटमेंट थेट नेहा गौतम, BPT यांच्याकडून निश्चित केल्या जातात. तातडीच्या वैद्यकीय लक्षणांसाठी ताबडतोब 108 वर संपर्क साधा.",

      credsEyebrow: "शैक्षणिक पात्रता, क्लिनिकल अनुभव व BPT इंटर्नशिप",
      credsTitle: "नागपूर स्पाइन क्लिनिक अनुभव आणि बेंगळुरू BPT रोटेटरी इंटर्नशिप",
      credsLead: "पदव्युत्तर नागपूर क्लिनिक अनुभव व फेब्रुवारी–ऑगस्ट 2024 मधील बेंगळुरू BPT क्लिनिकल इंटर्नशिप—कोणत्याही अतिशयोक्तीशिवाय.",
      credsBannerTitle: "नेहा गौतम, BPT — फिजिओथेरपिस्ट",
      credsBannerBody: "बॅचलर ऑफ फिजिओथेरपी (BPT), राजीव गांधी युनिव्हर्सिटी ऑफ हेल्थ सायन्सेस (RGUHS), बेंगळुरू July 2024. राज्य/राष्ट्रीय परिषद नोंदणी (MSOTPT / NCAHP): . BPT क्लिनिकल रोटेटरी इंटर्नशिप फेब्रुवारी–ऑगस्ट 2024 मध्ये NIMHANS, SGITO, Sagar Hospitals व Sparsh Hospital (बेंगळुरू) येथे पूर्ण. पदनाम सूचना: .",

      rot1Date: "पदव्युत्तर क्लिनिकल अनुभव • डिसेंबर 2024 – डिसेंबर 2025 ",
      rot1Title: "Active Care Physiotherapy – मान व कंबरदुखी क्लिनिक, नागपूर",
      rot1Text: "शस्त्रक्रियेविना मणक्याचे उपचार, क्रीडा दुखापत पुनर्वसन, हालचाल व ताकद वाढवणारे प्रशिक्षण आणि वैयक्तिक घरगुती व्यायाम योजना.",
      rot2Date: "BPT इंटर्नशिप • जून 2024 – ऑगस्ट 2024",
      rot2Title: "NIMHANS, बेंगळुरू (न्यूरोलॉजिकल पुनर्वसन)",
      rot2Text: "तज्ज्ञांच्या देखरेखीखाली शस्त्रक्रियेनंतरचे व न्यूरोलॉजिकल पुनर्वसन, चालण्याचे प्रशिक्षण आणि इलेक्ट्रोथेरपी .",
      rot3Date: "BPT इंटर्नशिप • एप्रिल 2024 – मे 2024",
      rot3Title: "संजय गांधी इन्स्टिट्यूट ऑफ ट्रॉमा अँड ऑर्थोपेडिक्स (SGITO), बेंगळुरू",
      rot3Text: "हाडांचे व ट्रॉमा पुनर्वसन, घरगुती व्यायाम योजना आणि व्हीलचेअर तपासणी व शिफारस .",
      rot4Date: "BPT इंटर्नशिप • मार्च–एप्रिल 2024 व मे–जून 2024",
      rot4Title: "सागर हॉस्पिटल्स, बेंगळुरू (कार्डियाक पुनर्वसन)",
      rot4Text: "हृदय शस्त्रक्रियेनंतरची काळजी—सुरक्षित स्टॅमिना, श्वसन व्यायाम आणि टप्प्याटप्प्याने ताकद वाढवणे.",
      rot5Date: "BPT इंटर्नशिप • फेब्रुवारी 2024 – मार्च 2024",
      rot5Title: "स्पर्श हॉस्पिटल, बेंगळुरू (स्पोर्ट्स इंजरी पुनर्वसन)",
      rot5Text: "लिगामेंट दुखापत, सांधा निखळणे, फ्रॅक्चर व स्नायू ताण यासाठी मॅन्युअल थेरपी, इलेक्ट्रोथेरपी आणि स्ट्रेंथ प्रोटोकॉल.",
      rot6Date: "मुख्य घरपोच उपचार पद्धती",
      rot6Title: "प्रमाणित पद्धती आणि  कौशल्ये",
      rot6Text: "मुख्य सेवा: थेरप्यूटिक एक्सरसाइज, मॅन्युअल थेरपी, चालण्याचे प्रशिक्षण, समतोल व इलेक्ट्रोथेरपी. अतिरिक्त कौशल्ये (Dry Needling, Kinesio Taping, Women's Health, Weight Management, AHA BLS 2024)  पडताळणीअंती प्रसिद्ध केली जातील.",

      condEyebrow: "घरपोच उपचार सेवा (सकाळी 7:00 – दुपारी 2:00 IST)",
      condTitle: "घरी उपलब्ध असलेले फिजिओथेरपी उपचार",
      condLead: "ज्येष्ठ नागरिक, शस्त्रक्रियेनंतर प्रवास करू न शकणारे रुग्ण आणि नागपूरमध्ये 1-ऑन-1 वैयक्तिक काळजी हवी असलेल्या कुटुंबांसाठी उपयुक्त.",
      c1Title: "शस्त्रक्रियेनंतर ऑर्थो रिहॅब (TKR / THR / ACL / मणका)",
      c1Text: "गुडघा किंवा खुबा बदलणे, लिगामेंट शस्त्रक्रिया, फ्रॅक्चर किंवा मणक्याच्या शस्त्रक्रियेनंतर घरी सुरक्षित रिकव्हरी.",
      c1List1: "गुडघा वाकवणे, स्नायू सक्रिय करणे आणि वॉकर/काठीच्या सुरक्षित वापराचे प्रशिक्षण",
      c1List2: "पायऱ्या चढणे आणि बाथरूम/बेडवरून उठण्याचा आत्मविश्वास",
      c1List3: "तुमच्या ऑर्थोपेडिक सर्जनच्या डिस्चार्ज सल्ल्यानुसार टप्प्याटप्प्याने प्रगती",

      c2Title: "स्ट्रोक (पक्षाघात) आणि न्यूरोलॉजिकल पुनर्वसन",
      c2Text: "रुग्णाच्या ओळखीच्या घरातील वातावरणात संयमाने हालचाल सुधारणे आणि दैनंदिन स्वावलंबन वाढवणे.",
      c2List1: "बेडवर वळणे, बसणे-उभे राहण्याचा समतोल आणि सुरक्षित चालण्याचा सराव",
      c2List2: "हात व पायांची हालचाल सुधारणे आणि आखडलेपणा कमी करणे",
      c2List3: "घरातील काळजीवाहकांना रुग्णाला सुरक्षित हाताळण्याचे प्रशिक्षण",

      c3Title: "ज्येष्ठांचा समतोल, ताकद आणि पडण्यापासून संरक्षण",
      c3Text: "चालताना तोल जाणे, सांध्यांचा कडकपणा किंवा पडण्याची भीती असलेल्या ज्येष्ठ पालकांसाठी सुरक्षित व्यायाम.",
      c3List1: "घरातील अडथळे (गालिचे, बाथरूम, प्रकाश) तपासणी व सुरक्षितता सल्ला",
      c3List2: "वॉकर/काठीची योग्य उंची किंवा व्हीलचेअर तंदुरुस्ती तपासणी",
      c3List3: "परदेशातील किंवा बाहेरगावी असलेल्या मुलांसाठी साप्ताहिक WhatsApp अपडेट पर्याय",

      c4Title: "मान, कंबर आणि शस्त्रक्रियेविना मणक्याचे दुखणे",
      c4Text: "सर्व्हायकल स्पॉन्डिलोसिस, कंबरदुखी, सायटिका सारखी लक्षणे आणि संगणकासमोर बसून होणाऱ्या ताणासाठी उपचार.",
      c4List1: "MIHAN / वर्क-फ्रॉम-होम कर्मचारी आणि गृहिणींसाठी योग्य पोश्चर सल्ला",
      c4List2: "सौम्य मॅन्युअल थेरपी, हालचाल वाढवणारे व कोअर स्ट्रेंथ व्यायाम",
      c4List3: "दररोज घरी सहज करता येणारी स्पष्ट व्यायाम योजना",

      scheduleBoxTitle: "होम व्हिजिटची वेळ आणि सेशनची रचना",
      scheduleBoxText: "सोमवार ते शनिवार सकाळी 7:00 ते दुपारी 2:00 IST या वेळेतच होम व्हिजिट उपलब्ध आहेत (शेवटची भेट दुपारी 2:00 पर्यंत पूर्ण होते; ). दुपारी 2:00 नंतर कोणत्याही होम व्हिजिट किंवा नागपूर फील्ड सेवा घेतल्या जात नाहीत—तो वेळ केवळ रिमोट व NRI कुटुंब संवादासाठी राखीव आहे. प्रत्येक सेशन अंदाजे 45–50 मिनिटांचा असतो .",

      areasEyebrow: "नागपूर सेवा विभाग",
      areasTitle: "नागपूरमधील समाविष्ट परिसर",
      areasLead: "बुकिंग फॉर्ममध्ये निवडण्यासाठी खालील परिसरावर क्लिक करा. अंतर व प्रवास मर्यादा: .",
      areaCluster1Title: "पश्चिम आणि मध्य नागपूर",
      areaCluster2Title: "दक्षिण आणि विमानतळ / MIHAN भाग",
      areaCluster3Title: "पूर्व आणि उत्तर नागपूर",
      areaNote: "तुमचा भाग या यादीत नसल्यास उपलब्धता व व्हिजिट शुल्कासाठी तुमचा PIN कोड WhatsApp वर पाठवा.",

      priceEyebrow: "पारदर्शक शुल्क रचना",
      priceTitle: "स्पष्ट होम व्हिजिट पॅकेजेस (नागपूर दरपत्रक)",
      priceLead: "नागपूरसाठी पारदर्शक 1-ऑन-1 घरपोच सेवा शुल्क (45–50 मिनिटे सेशन ; कोणतेही छुपे मशीन शुल्क किंवा सक्तीचे करार नाहीत).",
      p1Tag: "पहिली तपासणी / सिंगल सेशन",
      p1Title: "होम असेसमेंट आणि उपचार सेशन",
      p1Price: "INR 1,000",
      p1Sub: "45–50 मिनिटे वैयक्तिक भेट • सिंगल व्हिजिट शुल्क",
      p1Li1: "रुग्णाचा इतिहास, दुखणे आणि हालचालीची सविस्तर तपासणी",
      p1Li2: "पहिल्या भेटीतच सुरक्षित थेरपी आणि हालचाल सराव",
      p1Li3: "कुटुंबासाठी सोपी घरगुती व्यायाम मार्गदर्शिका",
      p1Btn: "पहिली भेट बुक करा",

      p2Tag: "शस्त्रक्रिया / स्ट्रोकनंतर सर्वाधिक उपयुक्त",
      p2Title: "10-सेशन रिकव्हरी पॅक",
      p2Price: "INR 8,500",
      p2Sub: "INR 850 / भेट (15% पॅकेज बचत) • 2–3 आठवड्यांचा टप्पा",
      p2Li1: "सकाळी 7:00 – दुपारी 2:00 मधील नियमित वेळेची नोंदणी",
      p2Li2: "5व्या आणि 10व्या सेशनला प्रगतीची पुन्हा तपासणी",
      p2Li3: "काळजीवाहक सुरक्षितता व हालचाल प्रशिक्षण समाविष्ट",
      p2Btn: "10-सेशन पॅकची माहिती घ्या",

      p3Tag: "नियमित काळजी आणि ज्येष्ठ नागरिक",
      p3Title: "लोकल मासिक सीनियर मोबिलिटी प्लॅन (12 भेटी)",
      p3Price: "INR 9,600 / महिना",
      p3Sub: "INR 800 / भेट (आठवड्यातून 3 दिवस नागपूर नियमित काळजी)",
      p3Li1: "नागपूरमध्ये आठवड्यातून 3 दिवस ठरलेल्या होम व्हिजिट",
      p3Li2: "तुमच्या नागपूर डॉक्टरांच्या सल्ल्यानुसार समन्वय",
      p3Li3: "NRI साप्ताहिक इंग्रजी व्हिडिओ/फोटो अहवालासाठी खालील NRI सेवा पहा",
      p3Btn: "मासिक प्लॅन तपासा",

      nriBannerTitle: "परदेशात राहता? नागपूरमधील तुमच्या आई-वडिलांसाठी घरी फिजिओथेरपीची सोय करा.",
      nriBannerText: "NRI कुटुंबांसाठी विशेष मासिक सेवा (12 भेटी: INR 14,000 / USD 155; 20 भेटी: INR 22,500 / USD 250) — सकाळी 7:00 – दुपारी 2:00 नागपूर होम व्हिजिट आणि दुपारी 2:00 नंतर रिमोट कुटुंब अहवालासह.",
      nriBannerBtn: "NRI Parents Care पान पहा →",

      stepsEyebrow: "सोपी 4-टप्प्यांची पद्धत",
      stepsTitle: "संदेश पाठवल्यानंतर काय होते",
      s1Title: "1. परिसर आणि तक्रार कळवा",
      s1Text: "WhatsApp वर तुमचा नागपूर भाग, रुग्णाचे वय, त्रास आणि सकाळी 7:00 – दुपारी 2:00 मधील सोयीची वेळ पाठवा.",
      s2Title: "2. वेळ आणि रिपोर्ट निश्चित करा",
      s2Text: "अलीकडील डिस्चार्ज समरी किंवा X-ray/MRI तयार ठेवा. नेहा उपलब्धता आणि शुल्क आधीच स्पष्ट करतील.",
      s3Title: "3. घरी सविस्तर तपासणी",
      s3Text: "पहिल्या भेटीत दुखणे, सांध्यांची हालचाल, समतोल आणि घराची सुरक्षितता पाहून उपचार सुरू केले जातात.",
      s4Title: "4. सातत्यपूर्ण प्रगती व घरचा सराव",
      s4Text: "दोन सेशनच्या मधल्या काळात करण्यासाठी सोपे व्यायाम (मराठी/हिन्दी/इंग्रजीत समजावून) व काळजीवाहकांना टिप्स.",

      faqEyebrow: "नेहमीचे प्रश्न",
      faqTitle: "वारंवार विचारले जाणारे प्रश्न (FAQ)",
      fq1Q: "पहिल्या होम फिजिओथेरपी भेटीत काय केले जाते?",
      fq1A: "पहिल्या भेटीत (सुमारे 45–50 मिनिटे ) वैद्यकीय इतिहास व शस्त्रक्रियेचे रिपोर्ट तपासणे, हालचाल, ताकद व पडण्याचा धोका तपासणे, सुरक्षित प्राथमिक उपचार देणे आणि कुटुंबाला वास्तववादी प्लॅन समजावून सांगणे यांचा समावेश असतो.",
      fq2Q: "डॉक्टरांची चिठ्ठी किंवा डिस्चार्ज समरी आवश्यक आहे का?",
      fq2A: "शस्त्रक्रिया (TKR, ACL, मणका, हृदय) किंवा अलीकडील स्ट्रोक/फ्रॅक्चरनंतर तुमच्या सर्जन किंवा न्यूरोलॉजिस्टची डिस्चार्ज समरी दाखवणे गरजेचे आहे. मान व कंबरदुखीसाठी पहिल्या तपासणीतच उपचाराची योग्य दिशा ठरवली जाते.",
      fq3Q: "कुटुंबाने घरी कोणती तयारी ठेवावी?",
      fq3A: "सपाट गादी किंवा चटई, चालण्यासाठी थोडी मोकळी जागा, हात ठेवता येणारी मजबूत खुर्ची, सैल कपडे आणि वॉकर/काठी. गरजेची पोर्टेबल साधने नेहा सोबत आणतात.",
      fq4Q: "नागपूरमध्ये कोणते भाग आणि वेळ उपलब्ध आहे?",
      fq4A: "सिव्हिल लाइन्स, धरमपेठ, रामदासपेठ, बजाज नगर, लक्ष्मी नगर, शंकर नगर, प्रताप नगर, सदर, वर्धमान नगर, मनीष नगर, बेसा, कोराडी रोड, हिंगणा आणि MIHAN मध्ये सकाळी 7:00 ते दुपारी 2:00 IST पर्यंत (शेवटची भेट 2:00 PM पर्यंत पूर्ण; 2:00 PM नंतर होम व्हिजिट नाही) सेवा उपलब्ध आहे . दुपारी 2:00 नंतरचा वेळ केवळ रिमोट/NRI कुटुंब संवादासाठी आहे.",
      fq5Q: "अमेरिका, यूके, यूएई, कॅनडा किंवा ऑस्ट्रेलियातील मुले आपल्या पालकांसाठी बुकिंग करू शकतात का?",
      fq5A: "होय. आमच्या NRI Parents Care पानावर मासिक पॅकेजेस, पालक व कुटुंबाच्या संमतीने साप्ताहिक WhatsApp व्हिडिओ/फोटो अहवाल आणि USD/GBP/AED बिलिंग पर्यायांची संपूर्ण माहिती दिली आहे.",
      fq6Q: "तुम्ही 100% बरे होण्याची किंवा ठराविक दिवसांत पूर्ण बरे होण्याची गॅरंटी देता का?",
      fq6A: "कोणतेही नैतिक आरोग्यतज्ज्ञ 'खात्रीशीर बरे होण्याचा' दावा करत नाहीत. सुधारणा ही आजाराची तीव्रता, वय, शस्त्रक्रियेची स्थिती आणि नियमित व्यायामावर अवलंबून असते. आम्ही प्रामाणिक उद्दिष्टे आणि पारदर्शक प्रगतीवर भर देतो.",
      fq7Q: "नेहा गौतम यांची पात्रता आणि भारतातील 'Dr.' उपसर्गाबाबत नियम काय आहेत?",
      fq7A: "नेहा गौतम यांनी RGUHS बेंगळुरू येथून BPT July 2024 पूर्ण केले असून NIMHANS, SGITO, Sagar Hospitals, Sparsh Hospital व Active Care Spine Clinic नागपूर येथे प्रशिक्षण/काम केले आहे . सप्टेंबर 2025 च्या DGHS पत्राची माघार व फेब्रुवारी–मार्च 2026 मधील केरळ हायकोर्ट डिव्हिजन बेंच अपिलामुळे भारतात 'Dr.' उपसर्ग विषय प्रलंबित असल्याने येथे काळजीपूर्वक 'नेहा गौतम, BPT — फिजिओथेरपिस्ट' वापरले आहे .",

      footerAboutTitle: "नेहा गौतम, BPT — फिजिओथेरपिस्ट",
      footerAboutText: "नागपूर, महाराष्ट्रमध्ये प्रामाणिक आणि पुराव्यावर आधारित घरपोच फिजिओथेरपी (सकाळी 7:00 – दुपारी 2:00 IST; दुपारी 2:00 नंतर रिमोट/NRI संवाद). भाषा: मराठी, हिन्दी, English.",
      footerLinksTitle: "महत्त्वाचे दुवे",
      footerLinkHome: "नागपूर होम व्हिजिट",
      footerLinkNri: "NRI पालकांची काळजी (EN)",
      footerLinkAreas: "सेवा विभाग",
      footerLinkFaq: "प्रश्न व नियम",
      footerContactTitle: "बुकिंग आणि पडताळणी",
      footerPhoneLabel: "WhatsApp / फोन:",
      footerEmailLabel: "ईमेल:",
      footerCompliance: "आरोग्य व जाहिरात नियमावली: या संकेतस्थळावर कोणतेही खोटे अभिप्राय, स्टार रेटिंग, आधी/नंतरचे फोटो किंवा 'गॅरंटीड उपचारांचे' दावे नाहीत. होम फिजिओथेरपी ही तातडीच्या वैद्यकीय उपचारांचा पर्याय नाही—छातीत दुखणे, अचानक अशक्तपणा किंवा गंभीर दुखापत झाल्यास ताबडतोब 108 वर कॉल करा किंवा रुग्णालयात जा.",

      mobileBookBtn: "WhatsApp बुकिंग",
      mobileNriBtn: "NRI सेवा",
      modalTitle: "WhatsApp बुकिंग संदेश तपासा व कॉपी करा",
      modalAlert: "फोन नंबर प्लेसहोल्डर सक्रिय आहे: +91 9834577948. site/app.js मध्ये खरा नंबर टाकल्यानंतर हे बटण थेट WhatsApp उघडेल.",
      modalCopyBtn: "संदेश कॉपी करा",
      modalCopiedBtn: "कॉपी झाले!",
      modalCloseBtn: "बंद करा"
    }
  };

  var state = {
    lang: "en",
    area: AREAS[0],
    conditionId: "post_surgical",
    slotIndex: 0
  };

  function getStoredLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var urlLang = params.get("lang");
      if (urlLang && I18N[urlLang]) {
        return urlLang;
      }
      var saved = window.localStorage.getItem("ng_physio_lang");
      if (saved && I18N[saved]) {
        return saved;
      }
    } catch (e) {
      // Ignore storage / query access errors
    }
    return "en";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem("ng_physio_lang", lang);
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.toString());
    } catch (e) {
      // Ignore errors in restricted file:// contexts
    }
  }

  function getSelectedConditionLabel() {
    var list = CONDITIONS[state.lang] || CONDITIONS.en;
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === state.conditionId) {
        return list[i].label;
      }
    }
    return list[0].label;
  }

  function getSelectedSlotLabel() {
    var slots = SLOTS[state.lang] || SLOTS.en;
    return slots[state.slotIndex] || slots[0];
  }

  function buildBookingMessage() {
    var cond = getSelectedConditionLabel();
    var slot = getSelectedSlotLabel();
    if (state.lang === "hi") {
      return (
        "नमस्ते नेहा जी, मुझे नागपुर में होम फिजियोथेरेपी के लिए समय चाहिए।\n" +
        "• इलाका: " + state.area + "\n" +
        "• आवश्यकता: " + cond + "\n" +
        "• पसंदीदा समय: " + slot + "\n" +
        "कृपया उपलब्धता और शुल्क की जानकारी दें।"
      );
    }
    if (state.lang === "mr") {
      return (
        "नमस्कार नेहा ताई/मॅडम, नागपूरमध्ये घरपोच फिजिओथेरपीसाठी अपॉइंटमेंट हवी आहे.\n" +
        "• परिसर: " + state.area + "\n" +
        "• तक्रार/गरज: " + cond + "\n" +
        "• सोयीची वेळ: " + slot + "\n" +
        "कृपया उपलब्ध वेळ आणि शुल्क कळवा."
      );
    }
    return (
      "Hello Neha, I would like to enquire about a Home Physiotherapy visit in Nagpur.\n" +
      "• Area: " + state.area + "\n" +
      "• Care Need: " + cond + "\n" +
      "• Preferred Slot: " + slot + "\n" +
      "Please share available slot timing and visit details."
    );
  }

  function populateSelects() {
    var areaSelect = document.getElementById("area-select");
    var condSelect = document.getElementById("condition-select");
    var slotSelect = document.getElementById("slot-select");

    if (areaSelect) {
      areaSelect.innerHTML = "";
      AREAS.forEach(function (area) {
        var opt = document.createElement("option");
        opt.value = area;
        opt.textContent = area;
        if (area === state.area) {
          opt.selected = true;
        }
        areaSelect.appendChild(opt);
      });
    }

    if (condSelect) {
      condSelect.innerHTML = "";
      (CONDITIONS[state.lang] || CONDITIONS.en).forEach(function (item) {
        var opt = document.createElement("option");
        opt.value = item.id;
        opt.textContent = item.label;
        if (item.id === state.conditionId) {
          opt.selected = true;
        }
        condSelect.appendChild(opt);
      });
    }

    if (slotSelect) {
      slotSelect.innerHTML = "";
      (SLOTS[state.lang] || SLOTS.en).forEach(function (label, idx) {
        var opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = label;
        if (idx === state.slotIndex) {
          opt.selected = true;
        }
        slotSelect.appendChild(opt);
      });
    }
  }

  function updateAreaPills() {
    var pills = document.querySelectorAll(".area-pill[data-area]");
    pills.forEach(function (btn) {
      var isMatch = btn.getAttribute("data-area") === state.area;
      btn.classList.toggle("is-selected", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
  }

  function updateBookingPreview() {
    var previewEl = document.getElementById("whatsapp-preview-text");
    if (previewEl) {
      previewEl.textContent = buildBookingMessage();
    }
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) {
      lang = "en";
    }
    state.lang = lang;
    var dict = I18N[lang];

    // Set <html lang>
    var htmlLangMap = { en: "en-IN", hi: "hi-IN", mr: "mr-IN" };
    document.documentElement.setAttribute("lang", htmlLangMap[lang] || "en-IN");

    if (dict.pageTitle && document.body.getAttribute("data-page") === "home") {
      document.title = dict.pageTitle;
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    var langButtons = document.querySelectorAll(".lang-btn[data-lang]");
    langButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    populateSelects();
    updateAreaPills();
    updateBookingPreview();
    syncPricingPlaceholders();
  }

  function syncPricingPlaceholders() {
    var p = SITE_CONFIG.pricing;
    var map = {
      "price-single": p.singleVisitInr,
      "price-ten": p.tenPackInr,
      "price-monthly": p.monthlySeniorInr,
      "price-nri-steady-inr": p.nriSteadyInr,
      "price-nri-steady-usd": p.nriSteadyUsd,
      "price-nri-steady-gbp": p.nriSteadyGbp,
      "price-nri-steady-aed": p.nriSteadyAed,
      "price-nri-intensive-inr": p.nriIntensiveInr,
      "price-nri-intensive-usd": p.nriIntensiveUsd,
      "price-nri-intensive-gbp": p.nriIntensiveGbp,
      "price-nri-intensive-aed": p.nriIntensiveAed
    };
    Object.keys(map).forEach(function (attr) {
      document.querySelectorAll('[data-price-slot="' + attr + '"]').forEach(function (el) {
        el.textContent = map[attr];
      });
    });
  }

  function openWhatsAppOrPreview(customMessage) {
    var message = customMessage || buildBookingMessage();
    var digits = (SITE_CONFIG.whatsappDigits || "").replace(/[^0-9]/g, "");

    if (digits.length >= 10 && digits.indexOf("X") === -1) {
      var liveUrl = "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
      window.open(liveUrl, "_blank", "noopener,noreferrer");
      return;
    }

    var modal = document.getElementById("whatsapp-modal");
    var textarea = document.getElementById("modal-msg-box");
    var copyBtn = document.getElementById("modal-copy-btn");
    if (!modal || !textarea) {
      return;
    }
    textarea.value = message;
    if (copyBtn) {
      var dict = I18N[state.lang] || I18N.en;
      copyBtn.textContent = dict.modalCopyBtn;
    }
    modal.setAttribute("aria-hidden", "false");
    var closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeModal() {
    var modal = document.getElementById("whatsapp-modal");
    if (modal) {
      modal.setAttribute("aria-hidden", "true");
    }
  }

  function init() {
    syncPricingPlaceholders();

    var isHome = document.body.getAttribute("data-page") === "home";
    if (isHome) {
      applyLanguage(getStoredLang());
    }

    // Language switcher clicks
    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextLang = btn.getAttribute("data-lang");
        saveLang(nextLang);
        applyLanguage(nextLang);
      });
    });

    // Form selects
    var areaSelect = document.getElementById("area-select");
    if (areaSelect) {
      areaSelect.addEventListener("change", function () {
        state.area = areaSelect.value;
        updateAreaPills();
        updateBookingPreview();
      });
    }

    var condSelect = document.getElementById("condition-select");
    if (condSelect) {
      condSelect.addEventListener("change", function () {
        state.conditionId = condSelect.value;
        updateBookingPreview();
      });
    }

    var slotSelect = document.getElementById("slot-select");
    if (slotSelect) {
      slotSelect.addEventListener("change", function () {
        state.slotIndex = parseInt(slotSelect.value, 10) || 0;
        updateBookingPreview();
      });
    }

    // Interactive locality pills
    document.querySelectorAll(".area-pill[data-area]").forEach(function (pill) {
      pill.addEventListener("click", function () {
        state.area = pill.getAttribute("data-area");
        if (areaSelect) {
          areaSelect.value = state.area;
        }
        updateAreaPills();
        updateBookingPreview();
        var card = document.getElementById("quick-book");
        if (card && typeof card.scrollIntoView === "function") {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });

    // WhatsApp action buttons (supports custom preset message via data-wa-message)
    document.querySelectorAll("[data-wa-trigger]").forEach(function (trigger) {
      trigger.addEventListener("click", function (ev) {
        ev.preventDefault();
        var custom = trigger.getAttribute("data-wa-message");
        openWhatsAppOrPreview(custom || "");
      });
    });

    // Modal controls
    var closeBtn = document.getElementById("modal-close-btn");
    var footerCloseBtn = document.getElementById("modal-close-footer");
    var modalBackdrop = document.getElementById("whatsapp-modal");
    var copyBtn = document.getElementById("modal-copy-btn");

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }
    if (footerCloseBtn) {
      footerCloseBtn.addEventListener("click", closeModal);
    }
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", function (ev) {
        if (ev.target === modalBackdrop) {
          closeModal();
        }
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        closeModal();
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var textarea = document.getElementById("modal-msg-box");
        if (!textarea) {
          return;
        }
        var dict = I18N[state.lang] || I18N.en;
        var text = textarea.value;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            copyBtn.textContent = dict.modalCopiedBtn;
          }).catch(function () {
            textarea.select();
            document.execCommand("copy");
            copyBtn.textContent = dict.modalCopiedBtn;
          });
        } else {
          textarea.select();
          document.execCommand("copy");
          copyBtn.textContent = dict.modalCopiedBtn;
        }
      });
    }
  }

  window.NGPhysio = {
    openBooking: openWhatsAppOrPreview
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
