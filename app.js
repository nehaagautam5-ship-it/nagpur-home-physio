/* ==========================================================================
   Neha Gautam, BPT — Home Physiotherapy in Nagpur
   Trilingual Switcher (EN / HI / MR), Condition->Plan Recommender,
   Nagpur Locality Sync & Live wa.me/919834577948 Booking Controller
   ========================================================================== */

(function () {
  "use strict";

  var SITE_CONFIG = {
    whatsappDisplay: "+91 9834577948",
    whatsappDigits: "919834577948",
    emailDisplay: "nehaagautam5@gmail.com"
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
      {
        id: "post_surgical",
        label: "Post-Surgical Rehab (TKR / THR / ACL / Spine)",
        planTitle: "10-Session Recovery Pack — ₹8,500",
        planDesc: "Recommended for consistent early joint motion, gait progression, and ₹850/visit value after hospital discharge."
      },
      {
        id: "stroke_neuro",
        label: "Stroke & Neurological Rehabilitation",
        planTitle: "10-Session Pack (₹8,500) or Monthly 12-Visit Plan (₹9,600)",
        planDesc: "Structured 3x–5x weekly sessions focusing on bed mobility, sit-to-stand balance, walking confidence, and caregiver guidance."
      },
      {
        id: "elderly_balance",
        label: "Elderly Balance & Fall Prevention",
        planTitle: "Monthly Senior Mobility Plan (12 Visits) — ₹9,600/mo",
        planDesc: "3x weekly morning visits (₹800/visit) to strengthen legs, check home fall hazards, and keep seniors steadily active."
      },
      {
        id: "neck_back",
        label: "Neck, Back & Non-Surgical Spine Pain",
        planTitle: "Initial Home Assessment & Treatment — ₹1,000",
        planDesc: "45–50 min 1-on-1 evaluation, targeted manual therapy, and customized daily home exercise plan."
      },
      {
        id: "cardiac_sports",
        label: "Post-Cardiac / Sports Injury Rehab (with doctor clearance)",
        planTitle: "Initial Assessment (₹1,000) → 10-Session Pack (₹8,500)",
        planDesc: "Begins with doctor-cleared baseline pacing or joint stability testing, followed by progressive strength conditioning."
      }
    ],
    hi: [
      {
        id: "post_surgical",
        label: "ऑपरेशन के बाद रिहैब (TKR / THR / ACL / स्पाइन)",
        planTitle: "10-सेशन रिकवरी पैक — ₹8,500",
        planDesc: "अस्पताल से छुट्टी के बाद नियमित मोशन, चलने की ट्रेनिंग और ₹850/विजिट के संतुलित विकल्प के लिए उपयुक्त।"
      },
      {
        id: "stroke_neuro",
        label: "स्ट्रोक और न्यूरोलॉजिकल रिहैबिलिटेशन",
        planTitle: "10-सेशन पैक (₹8,500) या मासिक 12-विजिट प्लान (₹9,600)",
        planDesc: "संतुलन, बैठने-उठने, सुरक्षित चलने और परिवार केयरगिवर प्रशिक्षण के लिए सप्ताह में 3–5 व्यवस्थित सेशन।"
      },
      {
        id: "elderly_balance",
        label: "बुजुर्गों का संतुलन और गिरने से बचाव",
        planTitle: "मासिक सीनियर मोबिलिटी प्लान (12 विजिट) — ₹9,600/माह",
        planDesc: "सप्ताह में 3 सुबह के सेशन (₹800/विजिट)—पैरों की ताकत, वॉकर फिट और घर की सुरक्षा जांच के लिए।"
      },
      {
        id: "neck_back",
        label: "गर्दन, कमर और नॉन-सर्जिकल स्पाइन दर्द",
        planTitle: "होम असेसमेंट एवं ट्रीटमेंट सेशन — ₹1,000",
        planDesc: "45–50 मिनट की विस्तृत जांच, लक्षित मैनुअल थेरेपी और सरल दैनिक होम एक्सरसाइज गाइड।"
      },
      {
        id: "cardiac_sports",
        label: "कार्डियक / स्पोर्ट्स चोट रिहैब (डॉक्टर की सलाह अनुसार)",
        planTitle: "प्रारंभिक जांच (₹1,000) → 10-सेशन पैक (₹8,500)",
        planDesc: "डॉक्टर की मंजूरी के अनुसार सुरक्षित सहनशक्ति और क्रमिक स्ट्रेंथ कंडीशनिंग।"
      }
    ],
    mr: [
      {
        id: "post_surgical",
        label: "शस्त्रक्रियेनंतरची फिजिओथेरपी (TKR / THR / ACL / मणका)",
        planTitle: "10-सेशन रिकव्हरी पॅक — ₹8,500",
        planDesc: "हॉस्पिटल डिस्चार्जनंतर सांध्यांची हालचाल, चालण्याचा सराव आणि ₹850/भेट अशा नियोजित उपचारांसाठी योग्य."
      },
      {
        id: "stroke_neuro",
        label: "स्ट्रोक व न्यूरोलॉजिकल पुनर्वसन",
        planTitle: "10-सेशन पॅक (₹8,500) किंवा मासिक 12-भेट प्लॅन (₹9,600)",
        planDesc: "समतोल, बसणे-उभे राहणे, चालण्याची क्षमता आणि घरच्या काळजीवाहकांच्या प्रशिक्षणासाठी आठवड्यातून 3–5 सेशन."
      },
      {
        id: "elderly_balance",
        label: "ज्येष्ठांचा समतोल आणि पडण्यापासून संरक्षण",
        planTitle: "मासिक सीनियर मोबिलिटी प्लॅन (12 भेटी) — ₹9,600/महिना",
        planDesc: "आठवड्यातून 3 सकाळच्या भेटी (₹800/भेट)—पायांची ताकद, वॉकर तपासणी आणि घर सुरक्षिततेसाठी."
      },
      {
        id: "neck_back",
        label: "मान, कंबर आणि शस्त्रक्रियेविना मणक्याचे दुखणे",
        planTitle: "होम असेसमेंट आणि उपचार सेशन — ₹1,000",
        planDesc: "45–50 मिनिटांची सविस्तर तपासणी, सौम्य मॅन्युअल थेरपी आणि रोजची सोपी व्यायाम योजना."
      },
      {
        id: "cardiac_sports",
        label: "हृदय शस्त्रक्रियेनंतर / क्रीडा दुखापत पुनर्वसन",
        planTitle: "प्राथमिक तपासणी (₹1,000) → 10-सेशन पॅक (₹8,500)",
        planDesc: "डॉक्टरांच्या परवानगीनुसार सुरक्षित स्टॅमिना आणि टप्प्याटप्प्याने ताकद वाढवणारा सराव."
      }
    ]
  };

  var SLOTS = {
    en: [
      "7:00 AM – 9:00 AM",
      "9:00 AM – 11:30 AM",
      "11:30 AM – 1:45 PM",
      "Flexible between 7:00 AM – 2:00 PM"
    ],
    hi: [
      "सुबह 7:00 – 9:00 बजे",
      "सुबह 9:00 – 11:30 बजे",
      "सुबह 11:30 – दोपहर 1:45 बजे",
      "सुबह 7:00 – दोपहर 2:00 के बीच कोई भी समय"
    ],
    mr: [
      "सकाळी 7:00 – 9:00 वाजता",
      "सकाळी 9:00 – 11:30 वाजता",
      "सकाळी 11:30 – दुपारी 1:45 वाजता",
      "सकाळी 7:00 – दुपारी 2:00 दरम्यान सोयीची वेळ"
    ]
  };

  var I18N = {
    en: {
      pageTitle: "Home Physiotherapy in Nagpur | Neha Gautam, BPT — Physiotherapist",
      utilHours: "Nagpur Home Visits: 7:00 AM – 2:00 PM IST • Mon–Sat",
      utilLangs: "English • हिन्दी • मराठी",
      utilNri: "NRI Parents Care in Nagpur →",
      brandName: "Neha Gautam, BPT",
      brandSub: "Physiotherapist • Home Visits in Nagpur",
      navConditions: "Conditions",
      navBook: "Book Visit",
      navPricing: "Pricing",
      navAreas: "Areas",
      navCreds: "Credentials",
      navFaq: "FAQ",
      headerCta: "WhatsApp",

      heroEyebrow: "Nagpur Home Physiotherapy • 7:00 AM – 2:00 PM IST",
      heroTitle: "Thoughtful, One-on-One Physiotherapy in the Comfort of Home.",
      heroLead: "Hospital-trained home rehabilitation for post-surgical recovery, stroke mobility, senior balance, and neck or back pain—served across Nagpur in English, Hindi, and Marathi during calm morning and midday hours (last visit wraps by 2:00 PM).",
      credStrip1: "BPT, RGUHS (2019–2024)",
      credStrip2: "Active Care Spine Clinic, Nagpur (Dec 2024 – Dec 2025)",
      credStrip3: "Internship: NIMHANS · SGITO · Sagar · Sparsh",
      heroCtaPrimary: "Book Home Visit on WhatsApp",
      heroCtaNri: "For NRI Children Abroad →",
      heroContactLine: "Direct WhatsApp & Calls: +91 9834577948  •  nehaagautam5@gmail.com",
      glassBadgeTitle: "Home Visits 7:00 AM – 2:00 PM IST",
      glassBadgeSub: "EN / हिं / म  •  Post-2 PM Remote & NRI Calls",
      photoCaption: "Illustrative home rehabilitation setting",

      condEyebrow: "Clinical Focus at Home",
      condTitle: "Conditions Supported in Your Nagpur Residence",
      condLead: "Unhurried 1-on-1 clinical sessions tailored for aging parents, post-discharge patients avoiding traffic, and busy professionals.",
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
      c4Text: "Targeted assessment and active rehabilitation for cervical spondylosis, low-back stiffness, sciatica-like symptoms, and posture strain.",
      c4List1: "Ergonomic adjustments for MIHAN/WFH professionals & homemakers",
      c4List2: "Gentle manual therapy, mobility work, and core stabilization",
      c4List3: "Clear daily home-exercise plan you can sustain independently",

      scheduleBoxTitle: "Daily Schedule Discipline (7:00 AM – 2:00 PM IST Physical Window)",
      scheduleBoxText: "In-person Nagpur home visits operate Monday to Saturday between 7:00 AM and 2:00 PM IST (last visit wraps by 2:00 PM). Post-2:00 PM IST is dedicated exclusively to remote coaching and live NRI family coordination calls. Each home visit runs ~45–50 minutes plus family guidance.",

      bookEyebrow: "Interactive Care Selector",
      bookTitle: "Match Your Concern to a Care Plan & Request a Morning Slot",
      bookLead: "Select the primary need, Nagpur locality, and preferred morning window to see the recommended plan and open a pre-filled WhatsApp message to +91 9834577948.",
      labelCondition: "1. Select Primary Care Need",
      labelArea: "2. Nagpur Locality",
      labelSlot: "3. Preferred Morning / Midday Slot (7 AM – 2 PM)",
      recPlanLabel: "Recommended Care Plan",
      previewHeading: "Live WhatsApp booking message (+91 9834577948):",
      bookSubmitBtn: "Send WhatsApp Request (+91 9834577948)",
      copyMsgBtn: "Copy Message Text",
      copiedMsgBtn: "Copied!",
      bookSafetyNote: "Handled directly by Neha Gautam, BPT. For chest pain, sudden stroke symptoms, or acute trauma, call 108 or visit the nearest hospital ER.",

      priceEyebrow: "Transparent Nagpur Fee Structure",
      priceTitle: "Simple Packages Without Hidden Add-Ons",
      priceLead: "Clear, upfront INR pricing for 45–50 minute 1-on-1 home sessions in Nagpur—with zero extra machine fees or lock-in contracts.",
      p1Tag: "First Visit / Evaluation",
      p1Title: "Initial Assessment & Session",
      p1Price: "₹1,000",
      p1Sub: "Per 45–50 min home visit • Baseline evaluation & first therapy",
      p1Li1: "Detailed medical history, pain & mobility screening",
      p1Li2: "Initial hands-on manual therapy & guided movement",
      p1Li3: "Custom written/WhatsApp home-exercise plan",
      p1Btn: "Book Initial Visit",

      p2Tag: "Best Value • Post-Op & Stroke",
      p2Title: "10-Session Recovery Pack",
      p2Price: "₹8,500",
      p2Sub: "₹850 / visit (₹1,500 pack savings vs. single visits)",
      p2Li1: "Consistent 7:00 AM – 2:00 PM morning slot priority",
      p2Li2: "Milestone reassessment at Visit 5 and Visit 10",
      p2Li3: "Caregiver safe lifting & transfer coaching included",
      p2Btn: "Select 10-Session Pack",

      p3Tag: "Senior Continuity • 3x Weekly",
      p3Title: "Local Monthly Senior Plan (12 Visits)",
      p3Price: "₹9,600",
      p3Sub: "₹800 / visit • Ongoing local Nagpur balance & strength",
      p3Li1: "Scheduled 3x weekly morning home visits",
      p3Li2: "Alignment with your Nagpur doctor's review notes",
      p3Li3: "Option to upgrade to NRI Care for overseas family reporting",
      p3Btn: "Enquire Monthly Plan",

      nriBannerTitle: "Coordinating Care for Parents in Nagpur from Abroad?",
      nriBannerText: "Explore our dedicated NRI Parents Care plans (₹14,000 / $155 for 12 visits; ₹22,500 / $250 for 20 visits) featuring 7 AM–2 PM Nagpur home care, consent-based weekly WhatsApp progress updates, and post-2 PM IST family calls.",
      nriBannerBtn: "Explore NRI Parents Care →",

      areasEyebrow: "Nagpur Service Coverage",
      areasTitle: "14 Neighborhoods Served Across Nagpur",
      areasLead: "Tap any locality below to pre-select it in the Interactive Care Selector above.",
      areaCluster1Title: "West & Central Nagpur",
      areaCluster2Title: "South & Airport / MIHAN Corridor",
      areaCluster3Title: "East & North Corridors",
      areaNote: "Live nearby or along outer corridors? Message on WhatsApp with your Nagpur PIN code to confirm visit feasibility.",

      credsEyebrow: "Education, Experience & Clinical Internship",
      credsTitle: "Documented Clinical Training—Presented Without Hype",
      credsLead: "Every qualification and rotation below reflects Neha Gautam's verified academic and clinical record, with clear separation between her BPT internship and post-graduate clinic practice.",
      credsBannerTitle: "Neha Gautam, BPT — Physiotherapist",
      credsBannerBody: "Bachelor of Physiotherapy (BPT), Rajiv Gandhi University of Health Sciences (RGUHS), Bengaluru (2019–2024; graduated July 2024). Post-graduate Spine Clinic practice in Nagpur followed a structured 6-month Clinical Rotatory Internship in Bengaluru. Conservative professional title used in line with Indian regulatory guidance.",

      rot1Date: "Post-Graduate Experience • Dec 2024 – Dec 2025",
      rot1Title: "Active Care Physiotherapy – Neck & Back-Pain Clinic, Nagpur",
      rot1Text: "Non-surgical spine care, neck and back pain management, sports injury rehabilitation, functional mobility and strength training, and customized home exercise programs.",
      rot2Date: "BPT Clinical Rotatory Internship • Jun 2024 – Aug 2024",
      rot2Title: "NIMHANS, Bengaluru — Neurological Rehab",
      rot2Text: "Supervised post-surgical and neurological rehabilitation, gait retraining, functional mobility work, and electrotherapy modalities.",
      rot3Date: "BPT Clinical Rotatory Internship • Apr 2024 – May 2024",
      rot3Title: "SGITO, Bengaluru — Trauma & Orthopedics",
      rot3Text: "Orthopedic and trauma rehabilitation, individualized home exercise programs, and wheelchair assessments and prescriptions.",
      rot4Date: "BPT Clinical Rotatory Internship • Mar–Apr & May–Jun 2024",
      rot4Title: "Sagar Hospitals, Bengaluru — Cardiac Rehab",
      rot4Text: "Post-cardiac surgery rehabilitation focused on monitored cardiovascular endurance pacing, breathing mechanics, and progressive strength.",
      rot5Date: "BPT Clinical Rotatory Internship • Feb 2024 – Mar 2024",
      rot5Title: "Sparsh Hospital, Bengaluru — Sports Injury Rehab",
      rot5Text: "Rehabilitation for ligament tears, joint dislocations, fractures, and muscle strains using manual therapy, electrotherapy, and progressive loading.",
      rot6Date: "Core Home-Visit Scope",
      rot6Title: "Evidence-Informed Modalities & Ethics",
      rot6Text: "Therapeutic exercise prescription, manual therapy, post-operative gait retraining, elderly balance & fall-prevention training, and caregiver ergonomics—with zero exaggerated claims.",

      stepsEyebrow: "Calm Onboarding",
      stepsTitle: "What Happens After You Message",
      s1Title: "Share Area & History",
      s1Text: "Send your Nagpur neighborhood, patient age, primary concern, and preferred 7:00 AM – 2:00 PM morning slot on WhatsApp.",
      s2Title: "Review Reports Upfront",
      s2Text: "Keep any surgical discharge note, X-ray, or MRI handy. Visit timing and exact fee are confirmed transparently before arrival.",
      s3Title: "1-on-1 Home Evaluation",
      s3Text: "Visit 1 checks pain, joint motion, balance, and home fall risks—followed immediately by safe, tailored initial treatment.",
      s4Title: "Steady Home Continuity",
      s4Text: "Receive clear daily exercises explained in English, Hindi, or Marathi plus practical caregiver tips for between-visit safety.",

      faqEyebrow: "Common Questions",
      faqTitle: "Frequently Asked Questions",
      fq1Q: "What happens during the first home physiotherapy visit?",
      fq1A: "The initial ~45–50 minute session covers reviewing your medical history and surgical discharge summary or scans, evaluating pain, joint range, strength, and home fall hazards, delivering safe initial treatment, and mapping out realistic recovery milestones.",
      fq2Q: "Do I need a doctor's prescription or hospital discharge summary?",
      fq2A: "For recent surgeries (TKR, THR, ACL, spine, cardiac) or stroke/fractures, please share your surgeon's or neurologist's discharge summary and movement clearance so exercises follow their protocol. For chronic neck or back pain, an initial physiotherapy evaluation guides next steps.",
      fq3Q: "What should the family keep ready at home?",
      fq3A: "A firm bed or exercise mat with clear walking space, a sturdy chair with armrests, comfortable loose clothing, and any prescribed walker, cane, or brace.",
      fq4Q: "Which Nagpur neighborhoods and visit hours are covered?",
      fq4A: "Morning and midday home visits operate strictly between 7:00 AM and 2:00 PM IST (last visit wraps by 2:00 PM) across Civil Lines, Dharampeth, Ramdaspeth, Bajaj Nagar, Laxmi Nagar, Shankar Nagar, Pratap Nagar, Sadar, Wardhaman Nagar, Manish Nagar, Besa, Koradi Road, Hingna, and MIHAN. Post-2:00 PM IST is dedicated to remote/NRI family calls.",
      fq5Q: "Can NRI children abroad arrange care and receive weekly updates?",
      fq5A: "Yes. Our dedicated NRI Parents Care page details monthly 12-visit and 20-visit Nagpur home plans with consent-based weekly WhatsApp progress updates and indicative USD/GBP/AED billing options.",
      fq6Q: "Do you guarantee a complete cure or fixed timeline?",
      fq6A: "No ethical clinician can guarantee a cure or fixed recovery speed. Progress depends on diagnosis severity, age, surgical healing, and exercise consistency. We focus on honest functional goals such as safer transfers, steadier walking, and daily comfort.",
      fq7Q: "What are Neha Gautam's qualifications and professional title?",
      fq7A: "Neha Gautam holds a Bachelor of Physiotherapy (BPT) from RGUHS, Bengaluru (2019–2024), completed her Feb–Aug 2024 Clinical Rotatory Internship at NIMHANS, SGITO, Sagar Hospitals, and Sparsh Hospital, and practiced at Active Care Physiotherapy Spine Clinic, Nagpur (Dec 2024 – Dec 2025). In line with Indian regulatory caution and international clarity, she practices under the title 'Neha Gautam, BPT — Physiotherapist'.",

      footerAboutTitle: "Neha Gautam, BPT — Physiotherapist",
      footerAboutText: "Ethical, evidence-informed home-visit physiotherapy across Nagpur (7:00 AM – 2:00 PM IST; post-2:00 PM remote & NRI family coordination). Languages: English, हिन्दी, मराठी.",
      footerLinksTitle: "Navigation",
      footerLinkHome: "Nagpur Home Visits",
      footerLinkBook: "Care Selector",
      footerLinkNri: "NRI Parents Care (EN)",
      footerLinkAreas: "Nagpur Areas",
      footerLinkFaq: "FAQ",
      footerContactTitle: "Direct Contact",
      footerPhoneLabel: "WhatsApp / Phone:",
      footerEmailLabel: "Email:",
      footerCompliance: "Clinical & Advertising Compliance: No patient testimonials, star ratings, before/after photos, or cure guarantees are used on this website. Home physiotherapy is NOT a substitute for emergency medical care—for acute chest pain, sudden severe neurological symptoms, high fever, or major trauma, call 108 or visit the nearest hospital emergency department immediately.",

      mobileBookBtn: "WhatsApp Book",
      mobileNriBtn: "NRI Care"
    },

    hi: {
      pageTitle: "नागपुर में होम फिजियोथेरेपी | नेहा गौतम, BPT — फिजियोथेरेपिस्ट",
      utilHours: "नागपुर होम विजिट: सुबह 7:00 – दोपहर 2:00 बजे IST • सोम–शनि",
      utilLangs: "English • हिन्दी • मराठी",
      utilNri: "NRI माता-पिता केयर (नागपुर) →",
      brandName: "नेहा गौतम, BPT",
      brandSub: "फिजियोथेरेपिस्ट • नागपुर में घर पर सेवा",
      navConditions: "उपचार",
      navBook: "बुकिंग",
      navPricing: "शुल्क",
      navAreas: "इलाके",
      navCreds: "योग्यता",
      navFaq: "प्रश्न",
      headerCta: "WhatsApp",

      heroEyebrow: "नागपुर होम फिजियोथेरेपी • सुबह 7:00 – दोपहर 2:00 बजे IST",
      heroTitle: "आपके घर के सुकून में सुरक्षित, व्यक्तिगत फिजियोथेरेपी देखभाल।",
      heroLead: "ऑपरेशन के बाद की रिहैबिलिटेशन, स्ट्रोक रिकवरी, बुजुर्गों के संतुलन व चलने की क्षमता, और गर्दन या कमर दर्द के लिए अस्पताल-प्रशिक्षित होम सेशन—नागपुर में सुबह व दोपहर (अंतिम विजिट 2:00 PM तक समाप्त), हिन्दी, मराठी और अंग्रेजी में।",
      credStrip1: "BPT, RGUHS (2019–2024)",
      credStrip2: "Active Care स्पाइन क्लिनिक, नागपुर (Dec 2024 – Dec 2025)",
      credStrip3: "इंटर्नशिप: NIMHANS · SGITO · Sagar · Sparsh",
      heroCtaPrimary: "WhatsApp पर होम विजिट बुक करें",
      heroCtaNri: "विदेश (NRI) परिवारों के लिए →",
      heroContactLine: "सीधा WhatsApp और कॉल: +91 9834577948  •  nehaagautam5@gmail.com",
      glassBadgeTitle: "होम विजिट: सुबह 7:00 – दोपहर 2:00 IST",
      glassBadgeSub: "EN / हिं / म  •  2:00 PM के बाद रिमोट और NRI कॉल",
      photoCaption: "घरेलू रिहैबिलिटेशन का प्रतीकात्मक दृश्य",

      condEyebrow: "घर पर क्लिनिकल सेवाएँ",
      condTitle: "नागपुर में आपके घर पर उपलब्ध उपचार",
      condLead: "वरिष्ठ नागरिकों, अस्पताल से छुट्टी के बाद यात्रा न कर पाने वाले मरीजों और व्यक्तिगत 1-ऑन-1 देखभाल चाहने वाले परिवारों के लिए।",
      c1Title: "सर्जरी के बाद ऑर्थो रिहैब (TKR / THR / ACL / स्पाइन)",
      c1Text: "घुटने या कूल्हे के प्रत्यारोपण, लिगामेंट सर्जरी, फ्रैक्चर या रीढ़ के ऑपरेशन के बाद घर पर चरणबद्ध रिकवरी।",
      c1List1: "घुटने मोड़ने, मांसपेशियों की सक्रियता और वॉकर/छड़ी के सुरक्षित उपयोग की ट्रेनिंग",
      c1List2: "सीढ़ियाँ चढ़ने और बिस्तर/बाथरूम से उठने का आत्मविश्वास",
      c1List3: "आपके ऑर्थोपेडिक सर्जन की डिस्चार्ज सलाह के अनुसार प्रगति",

      c2Title: "स्ट्रोक (लकवा) और न्यूरोलॉजिकल रिहैबिलिटेशन",
      c2Text: "मरीज के अपने घर के परिचित माहौल में धैर्यपूर्ण मोटर रिकवरी और दैनिक स्वतंत्रता का अभ्यास।",
      c2List1: "करवट बदलने, बैठने-खड़े होने का संतुलन और सुरक्षित चलने की ट्रेनिंग",
      c2List2: "हाथ-पैर की कार्यक्षमता और अकड़न कम करने का अभ्यास",
      c2List3: "परिवार के केयरगिवर को मरीज को सुरक्षित संभालने का व्यावहारिक प्रशिक्षण",

      c3Title: "बुजुर्गों का संतुलन, ताकत और गिरने से बचाव",
      c3Text: "चलते समय लड़खड़ाहट, जोड़ों की जकड़न या गिरने के डर वाले वरिष्ठ नागरिकों के लिए सुरक्षित प्रशिक्षण।",
      c3List1: "घर में फिसलन व बाधाओं (कालीन, बाथरूम, रोशनी) की सुरक्षा जांच",
      c3List2: "वॉकर/छड़ी की सही ऊंचाई या व्हीलचेयर फिट की जांच",
      c3List3: "बाहर रहने वाले बच्चों के लिए साप्ताहिक प्रगति अपडेट का विकल्प",

      c4Title: "गर्दन, कमर और नॉन-सर्जिकल स्पाइन दर्द",
      c4Text: "सर्वाइकल स्पॉन्डिलोसिस, कमर जकड़न, साइटिका जैसे लक्षण और पोस्चर तनाव के लिए लक्षित उपचार।",
      c4List1: "MIHAN / वर्क-फ्रॉम-होम प्रोफेशनल्स और गृहिणियों के लिए एर्गोनॉमिक सुधार",
      c4List2: "सौम्य मैनुअल थेरेपी, मोबिलिटी और कोर स्टेबिलिटी अभ्यास",
      c4List3: "सरल दैनिक होम-एक्सरसाइज योजना जिसे आप स्वयं जारी रख सकें",

      scheduleBoxTitle: "दैनिक समय-सारणी अनुशासन (सुबह 7:00 – दोपहर 2:00 बजे IST)",
      scheduleBoxText: "नागपुर में इन-पर्सन होम विजिट सोमवार से शनिवार सुबह 7:00 से दोपहर 2:00 बजे IST तक उपलब्ध हैं (अंतिम विजिट 2:00 PM तक पूर्ण)। दोपहर 2:00 बजे के बाद केवल रिमोट/ऑनलाइन परामर्श और NRI परिवार कॉल किए जाते हैं। प्रत्येक सेशन लगभग 45–50 मिनट का होता है।",

      bookEyebrow: "इंटरैक्टिव केयर सेलेक्टर",
      bookTitle: "अपनी आवश्यकता के अनुसार प्लान चुनें और सुबह का स्लॉट बुक करें",
      bookLead: "नीचे मुख्य समस्या, नागपुर का इलाका और सुबह-दोपहर का समय चुनें—उपयुक्त प्लान और +91 9834577948 का WhatsApp संदेश तुरंत तैयार हो जाएगा।",
      labelCondition: "1. मुख्य समस्या / आवश्यकता चुनें",
      labelArea: "2. नागपुर का इलाका",
      labelSlot: "3. पसंदीदा समय (सुबह 7:00 – दोपहर 2:00)",
      recPlanLabel: "अनुशंसित केयर प्लान",
      previewHeading: "WhatsApp बुकिंग संदेश (+91 9834577948):",
      bookSubmitBtn: "WhatsApp पर भेजें (+91 9834577948)",
      copyMsgBtn: "संदेश कॉपी करें",
      copiedMsgBtn: "कॉपी हो गया!",
      bookSafetyNote: "सभी बुकिंग सीधे नेहा गौतम, BPT द्वारा संभाली जाती हैं। सीने में दर्द या गंभीर चोट की आपात स्थिति में तुरंत 108 पर कॉल करें।",

      priceEyebrow: "पारदर्शी नागपुर शुल्क",
      priceTitle: "बिना किसी छिपे चार्ज के सरल पैकेज",
      priceLead: "नागपुर में 45–50 मिनट के 1-ऑन-1 होम सेशन के लिए स्पष्ट INR शुल्क—कोई अतिरिक्त मशीन चार्ज नहीं।",
      p1Tag: "पहली विजिट / मूल्यांकन",
      p1Title: "प्रारंभिक जांच और ट्रीटमेंट",
      p1Price: "₹1,000",
      p1Sub: "प्रति 45–50 मिनट होम विजिट • बेसलाइन जांच व पहला उपचार",
      p1Li1: "विस्तृत मेडिकल इतिहास, दर्द और मूवमेंट जांच",
      p1Li2: "पहले ही दिन सुरक्षित मैनुअल थेरेपी व गति अभ्यास",
      p1Li3: "परिवार के लिए लिखित/WhatsApp होम एक्सरसाइज प्लान",
      p1Btn: "पहला सेशन बुक करें",

      p2Tag: "सर्जरी व स्ट्रोक के लिए सर्वश्रेष्ठ",
      p2Title: "10-सेशन रिकवरी पैक",
      p2Price: "₹8,500",
      p2Sub: "₹850 / विजिट (सिंगल विजिट की तुलना में ₹1,500 बचत)",
      p2Li1: "सुबह 7:00 – दोपहर 2:00 स्लॉट में नियमित प्राथमिकता",
      p2Li2: "5वें और 10वें सेशन पर प्रगति का पुनर्मूल्यांकन",
      p2Li3: "केयरगिवर को सुरक्षित संभालने का प्रशिक्षण शामिल",
      p2Btn: "10-सेशन पैक चुनें",

      p3Tag: "वरिष्ठ देखभाल • सप्ताह में 3 दिन",
      p3Title: "लोकल मासिक सीनियर प्लान (12 विजिट)",
      p3Price: "₹9,600",
      p3Sub: "₹800 / विजिट • नागपुर में नियमित संतुलन व ताकत",
      p3Li1: "सप्ताह में 3 दिन निर्धारित सुबह के होम विजिट",
      p3Li2: "आपके नागपुर डॉक्टर की सलाह के साथ समन्वय",
      p3Li3: "विदेश से साप्ताहिक रिपोर्ट हेतु NRI प्लान का विकल्प",
      p3Btn: "मासिक प्लान जानें",

      nriBannerTitle: "विदेश से नागपुर में अपने माता-पिता की देखभाल व्यवस्थित कर रहे हैं?",
      nriBannerText: "हमारा विशेष NRI Parents Care प्लान देखें (12 विजिट: ₹14,000 / $155; 20 विजिट: ₹22,500 / $250) — सुबह 7–2 बजे नागपुर विजिट, सहमति-आधारित साप्ताहिक WhatsApp रिपोर्ट और 2 PM के बाद लाइव परिवार कॉल सहित।",
      nriBannerBtn: "NRI Parents Care देखें →",

      areasEyebrow: "नागपुर सेवा क्षेत्र",
      areasTitle: "नागपुर के 14 प्रमुख इलाकों में होम सेवा",
      areasLead: "ऊपर बुकिंग सेलेक्टर में सीधे चुनने के लिए अपने इलाके पर क्लिक करें।",
      areaCluster1Title: "पश्चिम और मध्य नागपुर",
      areaCluster2Title: "दक्षिण और एयरपोर्ट / MIHAN कॉरिडोर",
      areaCluster3Title: "पूर्व और उत्तर नागपुर",
      areaNote: "क्या आपका घर इन इलाकों के आसपास है? उपलब्धता जांचने के लिए WhatsApp पर अपना PIN कोड भेजें।",

      credsEyebrow: "शिक्षा, अनुभव एवं क्लिनिकल इंटर्नशिप",
      credsTitle: "प्रमाणित क्लिनिकल प्रशिक्षण—सही और पारदर्शी जानकारी",
      credsLead: "नीचे BPT रोटेटरी इंटर्नशिप और नागपुर क्लिनिक के पोस्ट-ग्रेजुएट अनुभव को अलग-अलग स्पष्ट रूप से दर्शाया गया है।",
      credsBannerTitle: "नेहा गौतम, BPT — फिजियोथेरेपिस्ट",
      credsBannerBody: "बैचलर ऑफ फिजियोथेरेपी (BPT), राजीव गांधी स्वास्थ्य विज्ञान विश्वविद्यालय (RGUHS), बेंगलुरु (2019–2024; स्नातक जुलाई 2024)। बेंगलुरु में 6-माह की क्लिनिकल रोटेटरी इंटर्नशिप के बाद नागपुर में स्पाइन क्लिनिक प्रैक्टिस। भारतीय नियामक सावधानी के अनुसार 'नेहा गौतम, BPT — फिजियोथेरेपिस्ट' शीर्षक उपयोग किया गया है।",

      rot1Date: "पोस्ट-ग्रेजुएट अनुभव • दिसंबर 2024 – दिसंबर 2025",
      rot1Title: "Active Care Physiotherapy – नेक व बैक-पेन क्लिनिक, नागपुर",
      rot1Text: "नॉन-सर्जिकल स्पाइन उपचार, गर्दन व कमर दर्द प्रबंधन, स्पोर्ट्स इंजरी रिहैब, मोबिलिटी व स्ट्रेंथ ट्रेनिंग और व्यक्तिगत होम एक्सरसाइज प्रोग्राम।",
      rot2Date: "BPT क्लिनिकल रोटेटरी इंटर्नशिप • जून 2024 – अगस्त 2024",
      rot2Title: "NIMHANS, बेंगलुरु — न्यूरोलॉजिकल रिहैब",
      rot2Text: "सुपरविजन में पोस्ट-सर्जिकल एवं न्यूरोलॉजिकल रिहैबिलिटेशन, गेट ट्रेनिंग, फंक्शनल मोबिलिटी और इलेक्ट्रोथेरेपी।",
      rot3Date: "BPT क्लिनिकल रोटेटरी इंटर्नशिप • अप्रैल 2024 – मई 2024",
      rot3Title: "SGITO, बेंगलुरु — ट्रॉमा एवं ऑर्थोपेडिक्स",
      rot3Text: "हड्डी व ट्रॉमा रिहैब, व्यक्तिगत घरेलू व्यायाम योजना और व्हीलचेयर मूल्यांकन एवं सुझाव।",
      rot4Date: "BPT क्लिनिकल रोटेटरी इंटर्नशिप • मार्च–अप्रैल व मई–जून 2024",
      rot4Title: "सागर हॉस्पिटल्स, बेंगलुरु — कार्डियक रिहैब",
      rot4Text: "हृदय सर्जरी के बाद की रिहैब—सुरक्षित सहनशक्ति, श्वास तकनीक और क्रमिक शक्ति प्रशिक्षण।",
      rot5Date: "BPT क्लिनिकल रोटेटरी इंटर्नशिप • फरवरी 2024 – मार्च 2024",
      rot5Title: "स्पर्श हॉस्पिटल, बेंगलुरु — स्पोर्ट्स इंजरी रिहैब",
      rot5Text: "लिगामेंट चोट, जोड़ खिसकने, फ्रैक्चर और मांसपेशियों के खिंचाव के लिए मैनुअल थेरेपी व स्ट्रेंथ प्रोटोकॉल।",
      rot6Date: "मुख्य होम-विजिट दायरा",
      rot6Title: "प्रमाण-आधारित पद्धति एवं नैतिक मानक",
      rot6Text: "थेरेप्यूटिक एक्सरसाइज, मैनुअल थेरेपी, पोस्ट-ऑप गेट ट्रेनिंग, बुजुर्गों का संतुलन और केयरगिवर एर्गोनॉमिक्स—बिना किसी बढ़ा-चढ़ाकर किए गए दावों के।",

      stepsEyebrow: "सरल प्रक्रिया",
      stepsTitle: "संपर्क करने के बाद क्या होता है",
      s1Title: "इलाका व समस्या साझा करें",
      s1Text: "WhatsApp पर अपना नागपुर क्षेत्र, मरीज की उम्र, समस्या और सुबह 7:00 – दोपहर 2:00 का समय लिखें।",
      s2Title: "रिपोर्ट व शुल्क स्पष्ट करें",
      s2Text: "डिस्चार्ज समरी या X-ray/MRI पास रखें। आने से पहले ही समय और शुल्क स्पष्ट बताया जाता है।",
      s3Title: "घर पर विस्तृत जांच",
      s3Text: "पहली विजिट में दर्द, जोड़ों की गति, संतुलन और घर की सुरक्षा देखकर सुरक्षित उपचार शुरू किया जाता है।",
      s4Title: "नियमित घरेलू निरंतरता",
      s4Text: "अंग्रेजी, हिन्दी या मराठी में समझाए गए आसान व्यायाम और केयरगिवर टिप्स के साथ निरंतर प्रगति।",

      faqEyebrow: "सामान्य प्रश्न",
      faqTitle: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
      fq1Q: "पहली होम फिजियोथेरेपी विजिट में क्या होता है?",
      fq1A: "पहले ~45–50 मिनट के सेशन में मेडिकल इतिहास और डिस्चार्ज समरी की समीक्षा, दर्द, जोड़ों की गति, ताकत व गिरने के जोखिम की जांच, सुरक्षित प्रारंभिक उपचार और व्यावहारिक लक्ष्य तय किए जाते हैं।",
      fq2Q: "क्या डॉक्टर की पर्ची या डिस्चार्ज समरी जरूरी है?",
      fq2A: "हालिया सर्जरी (TKR, THR, ACL, स्पाइन, कार्डियक) या स्ट्रोक/फ्रैक्चर के लिए सर्जन या न्यूरोलॉजिस्ट की डिस्चार्ज समरी व अनुमति दिखाएं। सामान्य कमर या गर्दन दर्द में प्रारंभिक मूल्यांकन से दिशा तय होती है।",
      fq3Q: "परिवार को घर पर क्या तैयारी रखनी चाहिए?",
      fq3A: "समतल बिस्तर या मैट, चलने के लिए खाली जगह, आर्मरेस्ट वाली मजबूत कुर्सी, आरामदायक कपड़े और उपयोग में आने वाला वॉकर/छड़ी।",
      fq4Q: "नागपुर के कौन-से इलाके और समय उपलब्ध हैं?",
      fq4A: "सिविल लाइंस, धरमपेठ, रामदासपेठ, बजाज नगर, लक्ष्मी नगर, शंकर नगर, प्रताप नगर, सदर, वर्धमान नगर, मनीष नगर, बेसा, कोराडी रोड, हिंगना और MIHAN में सुबह 7:00 से दोपहर 2:00 बजे IST तक विजिट होते हैं। 2:00 PM के बाद रिमोट/NRI कॉल होते हैं।",
      fq5Q: "क्या विदेश में रहने वाले NRI बच्चे माता-पिता के लिए बुकिंग कर सकते हैं?",
      fq5A: "हाँ। हमारे NRI Parents Care पेज पर 12 और 20 विजिट के मासिक नागपुर प्लान, सहमति-आधारित साप्ताहिक WhatsApp अपडेट और USD/GBP/AED बिलिंग की पूरी जानकारी उपलब्ध है।",
      fq6Q: "क्या आप 100% इलाज या निश्चित समय की गारंटी देती हैं?",
      fq6A: "कोई भी नैतिक विशेषज्ञ गारंटीड इलाज का दावा नहीं कर सकता। सुधार समस्या की स्थिति, उम्र और नियमित अभ्यास पर निर्भर करता है। हम सुरक्षित चलने और दैनिक आराम जैसे व्यावहारिक लक्ष्यों पर काम करते हैं।",
      fq7Q: "नेहा गौतम की योग्यता और पेशेवर पदनाम क्या है?",
      fq7A: "नेहा गौतम ने RGUHS बेंगलुरु से BPT (2019–2024) किया है, फरवरी–अगस्त 2024 में NIMHANS, SGITO, Sagar Hospitals व Sparsh Hospital में इंटर्नशिप पूर्ण की है और Active Care Physiotherapy नागपुर (दिसंबर 2024 – दिसंबर 2025) में कार्य किया है। नियामक स्पष्टता के अनुरूप 'नेहा गौतम, BPT — फिजियोथेरेपिस्ट' पदनाम का उपयोग किया जाता है।",

      footerAboutTitle: "नेहा गौतम, BPT — फिजियोथेरेपिस्ट",
      footerAboutText: "नागपुर में नैतिक और प्रमाण-आधारित होम फिजियोथेरेपी (सुबह 7:00 – दोपहर 2:00 बजे IST; 2:00 PM के बाद रिमोट व NRI समन्वय)। भाषाएँ: English, हिन्दी, मराठी।",
      footerLinksTitle: "नेविगेशन",
      footerLinkHome: "नागपुर होम विजिट",
      footerLinkBook: "केयर सेलेक्टर",
      footerLinkNri: "NRI माता-पिता केयर (EN)",
      footerLinkAreas: "नागपुर इलाके",
      footerLinkFaq: "सामान्य प्रश्न",
      footerContactTitle: "सीधा संपर्क",
      footerPhoneLabel: "WhatsApp / फ़ोन:",
      footerEmailLabel: "ईमेल:",
      footerCompliance: "चिकित्सीय व विज्ञापन अनुपालन: इस वेबसाइट पर कोई नकली रिव्यू, स्टार रेटिंग, पहले/बाद की तस्वीरें या गारंटीड इलाज के दावे नहीं हैं। होम फिजियोथेरेपी आपातकालीन चिकित्सा का विकल्प नहीं है—सीने में तेज दर्द, अचानक कमजोरी या गंभीर चोट की स्थिति में तुरंत 108 पर कॉल करें।",

      mobileBookBtn: "WhatsApp बुकिंग",
      mobileNriBtn: "NRI केयर"
    },

    mr: {
      pageTitle: "नागपूरमध्ये घरपोच फिजिओथेरपी | नेहा गौतम, BPT — फिजिओथेरपिस्ट",
      utilHours: "नागपूर होम व्हिजिट: सकाळी 7:00 – दुपारी 2:00 IST • सोम–शनि",
      utilLangs: "English • हिन्दी • मराठी",
      utilNri: "NRI पालकांची काळजी (नागपूर) →",
      brandName: "नेहा गौतम, BPT",
      brandSub: "फिजिओथेरपिस्ट • नागपूरमध्ये घरपोच सेवा",
      navConditions: "उपचार",
      navBook: "बुकिंग",
      navPricing: "शुल्क",
      navAreas: "परिसर",
      navCreds: "पात्रता",
      navFaq: "प्रश्न",
      headerCta: "WhatsApp",

      heroEyebrow: "नागपूर घरपोच फिजिओथेरपी • सकाळी 7:00 – दुपारी 2:00 IST",
      heroTitle: "तुमच्या घरातील निवांतपणात सुरक्षित, वैयक्तिक फिजिओथेरपी उपचार.",
      heroLead: "शस्त्रक्रियेनंतरचे पुनर्वसन, स्ट्रोक रिकव्हरी, ज्येष्ठांचा समतोल व चालण्याची क्षमता आणि मान-कंबरदुखीसाठी हॉस्पिटल-प्रशिक्षित होम सेशन—नागपूरमध्ये सकाळ व दुपारच्या वेळेत (शेवटची भेट 2:00 PM पर्यंत पूर्ण), मराठी, हिन्दी आणि इंग्रजीमध्ये.",
      credStrip1: "BPT, RGUHS (2019–2024)",
      credStrip2: "Active Care स्पाइन क्लिनिक, नागपूर (Dec 2024 – Dec 2025)",
      credStrip3: "इंटर्नशिप: NIMHANS · SGITO · Sagar · Sparsh",
      heroCtaPrimary: "WhatsApp वर होम व्हिजिट बुक करा",
      heroCtaNri: "परदेशातील NRI कुटुंबांसाठी →",
      heroContactLine: "थेट WhatsApp व कॉल: +91 9834577948  •  nehaagautam5@gmail.com",
      glassBadgeTitle: "होम व्हिजिट: सकाळी 7:00 – दुपारी 2:00 IST",
      glassBadgeSub: "EN / हिं / म  •  2:00 PM नंतर रिमोट व NRI संवाद",
      photoCaption: "घरपोच पुनर्वसन सेवेचे प्रतीकात्मक छायाचित्र",

      condEyebrow: "घरी उपलब्ध क्लिनिकल उपचार",
      condTitle: "नागपूरमधील तुमच्या घरी मिळणाऱ्या सेवा",
      condLead: "ज्येष्ठ नागरिक, प्रवास करू न शकणारे रुग्ण आणि 1-ऑन-1 वैयक्तिक काळजी हवी असलेल्या कुटुंबांसाठी.",
      c1Title: "शस्त्रक्रियेनंतर ऑर्थो रिहॅब (TKR / THR / ACL / मणका)",
      c1Text: "गुडघा किंवा खुबा बदलणे, लिगामेंट शस्त्रक्रिया, फ्रॅक्चर किंवा मणक्याच्या शस्त्रक्रियेनंतर घरी टप्प्याटप्प्याने रिकव्हरी.",
      c1List1: "गुडघा वाकवणे, स्नायू सक्रिय करणे आणि वॉकर/काठीच्या सुरक्षित वापराचे प्रशिक्षण",
      c1List2: "पायऱ्या चढणे आणि बेड/बाथरूमवरून उठण्याचा आत्मविश्वास",
      c1List3: "तुमच्या ऑर्थोपेडिक सर्जनच्या डिस्चार्ज सल्ल्यानुसार योग्य प्रगती",

      c2Title: "स्ट्रोक (पक्षाघात) आणि न्यूरोलॉजिकल पुनर्वसन",
      c2Text: "रुग्णाच्या ओळखीच्या घरातील वातावरणात संयमाने हालचाल सुधारणे आणि दैनंदिन स्वावलंबन वाढवणे.",
      c2List1: "बेडवर वळणे, बसणे-उभे राहण्याचा समतोल आणि सुरक्षित चालण्याचा सराव",
      c2List2: "हात व पायांची हालचाल सुधारणे आणि आखडलेपणा कमी करणे",
      c2List3: "घरातील काळजीवाहकांना रुग्णाला सुरक्षित हाताळण्याचे प्रशिक्षण",

      c3Title: "ज्येष्ठांचा समतोल, ताकद आणि पडण्यापासून संरक्षण",
      c3Text: "चालताना तोल जाणे, सांध्यांचा कडकपणा किंवा पडण्याची भीती असलेल्या ज्येष्ठ पालकांसाठी सुरक्षित व्यायाम.",
      c3List1: "घरातील अडथळे (गालिचे, बाथरूम, प्रकाश) तपासणी व सुरक्षितता सल्ला",
      c3List2: "वॉकर/काठीची योग्य उंची किंवा व्हीलचेअर तपासणी",
      c3List3: "परदेशातील मुलांसाठी साप्ताहिक प्रगती अहवाल पर्याय",

      c4Title: "मान, कंबर आणि शस्त्रक्रियेविना मणक्याचे दुखणे",
      c4Text: "सर्व्हायकल स्पॉन्डिलोसिस, कंबरदुखी, सायटिका सारखी लक्षणे आणि पोश्चरच्या ताणासाठी लक्षित उपचार.",
      c4List1: "MIHAN / वर्क-फ्रॉम-होम कर्मचारी आणि गृहिणींसाठी पोश्चर सुधारणा",
      c4List2: "सौम्य मॅन्युअल थेरपी, हालचाल वाढवणारे व कोअर स्ट्रेंथ व्यायाम",
      c4List3: "दररोज घरी सहज करता येणारी स्पष्ट व्यायाम योजना",

      scheduleBoxTitle: "दैनिक वेळापत्रक शिस्त (सकाळी 7:00 – दुपारी 2:00 IST)",
      scheduleBoxText: "नागपूरमध्ये घरपोच भेटी सोमवार ते शनिवार सकाळी 7:00 ते दुपारी 2:00 IST दरम्यानच होतात (शेवटची भेट दुपारी 2:00 पर्यंत पूर्ण). दुपारी 2:00 नंतरचा वेळ केवळ रिमोट मार्गदर्शन आणि NRI कुटुंब संवादासाठी राखीव आहे. प्रत्येक भेट ~45–50 मिनिटांची असते.",

      bookEyebrow: "इंटरअ‍ॅक्टिव्ह केअर सिलेक्टर",
      bookTitle: "गरजेनुसार प्लॅन निवडा आणि सकाळचा स्लॉट बुक करा",
      bookLead: "तुमची तक्रार, नागपूर परिसर आणि सकाळची वेळ निवडा—योग्य प्लॅन आणि +91 9834577948 साठी WhatsApp संदेश आपोआप तयार होईल.",
      labelCondition: "1. मुख्य गरज / त्रास निवडा",
      labelArea: "2. नागपूरमधील परिसर",
      labelSlot: "3. सोयीची वेळ (सकाळी 7:00 – दुपारी 2:00)",
      recPlanLabel: "शिफारस केलेला केअर प्लॅन",
      previewHeading: "WhatsApp बुकिंग संदेश (+91 9834577948):",
      bookSubmitBtn: "WhatsApp वर पाठवा (+91 9834577948)",
      copyMsgBtn: "संदेश कॉपी करा",
      copiedMsgBtn: "कॉपी झाले!",
      bookSafetyNote: "सर्व बुकिंग थेट नेहा गौतम, BPT पाहतात. छातीत दुखणे किंवा गंभीर दुखापत झाल्यास ताबडतोब 108 वर कॉल करा.",

      priceEyebrow: "पारदर्शक नागपूर दरपत्रक",
      priceTitle: "कोणत्याही छुप्या शुल्काशिवाय स्पष्ट पॅकेजेस",
      priceLead: "नागपूरमधील 45–50 मिनिटांच्या 1-ऑन-1 होम सेशनसाठी स्पष्ट INR शुल्क—वेगळा मशीन चार्ज नाही.",
      p1Tag: "पहिली भेट / तपासणी",
      p1Title: "प्राथमिक तपासणी व उपचार",
      p1Price: "₹1,000",
      p1Sub: "प्रति 45–50 मिनिटे भेट • तपासणी आणि पहिली थेरपी",
      p1Li1: "सविस्तर वैद्यकीय इतिहास, दुखणे व हालचालीची तपासणी",
      p1Li2: "पहिल्या भेटीतच सुरक्षित मॅन्युअल थेरपी व सराव",
      p1Li3: "कुटुंबासाठी लिखित/WhatsApp घरगुती व्यायाम योजना",
      p1Btn: "पहिली भेट बुक करा",

      p2Tag: "शस्त्रक्रिया व स्ट्रोकसाठी सर्वोत्तम",
      p2Title: "10-सेशन रिकव्हरी पॅक",
      p2Price: "₹8,500",
      p2Sub: "₹850 / भेट (सिंगल भेटीपेक्षा ₹1,500 बचत)",
      p2Li1: "सकाळी 7:00 – दुपारी 2:00 मधील नियमित वेळेची नोंदणी",
      p2Li2: "5व्या आणि 10व्या सेशनला प्रगतीची पुन्हा तपासणी",
      p2Li3: "काळजीवाहक सुरक्षितता प्रशिक्षण समाविष्ट",
      p2Btn: "10-सेशन पॅक निवडा",

      p3Tag: "ज्येष्ठ काळजी • आठवड्यातून 3 दिवस",
      p3Title: "लोकल मासिक सीनियर प्लॅन (12 भेटी)",
      p3Price: "₹9,600",
      p3Sub: "₹800 / भेट • नागपूरमध्ये नियमित समतोल व ताकद",
      p3Li1: "आठवड्यातून 3 दिवस ठरलेल्या सकाळच्या होम व्हिजिट",
      p3Li2: "तुमच्या नागपूर डॉक्टरांच्या सल्ल्यानुसार समन्वय",
      p3Li3: "परदेशातून साप्ताहिक अहवालासाठी NRI प्लॅनचा पर्याय",
      p3Btn: "मासिक प्लॅन पहा",

      nriBannerTitle: "परदेशातून नागपूरमधील आई-वडिलांच्या काळजीचे नियोजन करताय?",
      nriBannerText: "आमचा विशेष NRI Parents Care प्लॅन पहा (12 भेटी: ₹14,000 / $155; 20 भेटी: ₹22,500 / $250) — सकाळी 7–2 नागपूर होम केअर, संमती-आधारित साप्ताहिक WhatsApp अहवाल आणि दुपारी 2 नंतर कुटुंब कॉलसह.",
      nriBannerBtn: "NRI Parents Care पहा →",

      areasEyebrow: "नागपूर सेवा विभाग",
      areasTitle: "नागपूरमधील 14 प्रमुख परिसरांमध्ये सेवा",
      areasLead: "वरच्या केअर सिलेक्टरमध्ये थेट निवडण्यासाठी खालील परिसरावर क्लिक करा.",
      areaCluster1Title: "पश्चिम आणि मध्य नागपूर",
      areaCluster2Title: "दक्षिण आणि विमानतळ / MIHAN भाग",
      areaCluster3Title: "पूर्व आणि उत्तर नागपूर",
      areaNote: "तुमचा भाग या भागांजवळ असल्यास उपलब्धतेसाठी WhatsApp वर तुमचा PIN कोड पाठवा.",

      credsEyebrow: "शिक्षण, अनुभव आणि क्लिनिकल इंटर्नशिप",
      credsTitle: "पडताळलेले क्लिनिकल प्रशिक्षण—कोणत्याही अतिशयोक्तीशिवाय",
      credsLead: "BPT रोटेटरी इंटर्नशिप आणि नागपूर स्पाइन क्लिनिकमधील पदव्युत्तर अनुभव खाली स्पष्टपणे वेगळा दर्शवला आहे.",
      credsBannerTitle: "नेहा गौतम, BPT — फिजिओथेरपिस्ट",
      credsBannerBody: "बॅचलर ऑफ फिजिओथेरपी (BPT), राजीव गांधी युनिव्हर्सिटी ऑफ हेल्थ सायन्सेस (RGUHS), बेंगळुरू (2019–2024; पदवी जुलै 2024). बेंगळुरूमध्ये 6 महिन्यांची क्लिनिकल रोटेटरी इंटर्नशिप पूर्ण करून नागपूरमध्ये स्पाइन क्लिनिक अनुभव. भारतीय नियामक मार्गदर्शनानुसार 'नेहा गौतम, BPT — फिजिओथेरपिस्ट' हे शीर्षक वापरले आहे.",

      rot1Date: "पदव्युत्तर अनुभव • डिसेंबर 2024 – डिसेंबर 2025",
      rot1Title: "Active Care Physiotherapy – मान व कंबरदुखी क्लिनिक, नागपूर",
      rot1Text: "शस्त्रक्रियेविना मणक्याचे उपचार, मान व कंबरदुखी व्यवस्थापन, स्पोर्ट्स दुखापत पुनर्वसन, हालचाल व ताकद प्रशिक्षण आणि वैयक्तिक घरगुती व्यायाम योजना.",
      rot2Date: "BPT क्लिनिकल रोटेटरी इंटर्नशिप • जून 2024 – ऑगस्ट 2024",
      rot2Title: "NIMHANS, बेंगळुरू — न्यूरोलॉजिकल पुनर्वसन",
      rot2Text: "तज्ज्ञांच्या देखरेखीखाली शस्त्रक्रियेनंतरचे व न्यूरोलॉजिकल पुनर्वसन, चालण्याचे प्रशिक्षण आणि इलेक्ट्रोथेरपी.",
      rot3Date: "BPT क्लिनिकल रोटेटरी इंटर्नशिप • एप्रिल 2024 – मे 2024",
      rot3Title: "SGITO, बेंगळुरू — ट्रॉमा आणि ऑर्थोपेडिक्स",
      rot3Text: "हाडांचे व ट्रॉमा पुनर्वसन, वैयक्तिक घरगुती व्यायाम योजना आणि व्हीलचेअर तपासणी व शिफारस.",
      rot4Date: "BPT क्लिनिकल रोटेटरी इंटर्नशिप • मार्च–एप्रिल व मे–जून 2024",
      rot4Title: "सागर हॉस्पिटल्स, बेंगळुरू — कार्डियाक पुनर्वसन",
      rot4Text: "हृदय शस्त्रक्रियेनंतरची काळजी—सुरक्षित स्टॅमिना, श्वसन व्यायाम आणि टप्प्याटप्प्याने ताकद वाढवणे.",
      rot5Date: "BPT क्लिनिकल रोटेटरी इंटर्नशिप • फेब्रुवारी 2024 – मार्च 2024",
      rot5Title: "स्पर्श हॉस्पिटल, बेंगळुरू — स्पोर्ट्स इंजरी पुनर्वसन",
      rot5Text: "लिगामेंट दुखापत, सांधा निखळणे, फ्रॅक्चर व स्नायू ताण यासाठी मॅन्युअल थेरपी व स्ट्रेंथ प्रोटोकॉल.",
      rot6Date: "मुख्य घरपोच सेवा कक्षा",
      rot6Title: "पुराव्यावर आधारित पद्धती आणि नैतिक मूल्ये",
      rot6Text: "थेरप्यूटिक एक्सरसाइज, मॅन्युअल थेरपी, पोस्ट-ऑप चालण्याचा सराव, ज्येष्ठांचा समतोल आणि काळजीवाहक मार्गदर्शन—अवास्तव दाव्यांशिवाय.",

      stepsEyebrow: "सोपी सुरुवात",
      stepsTitle: "संदेश पाठवल्यानंतर काय होते",
      s1Title: "परिसर आणि तक्रार कळवा",
      s1Text: "WhatsApp वर तुमचा नागपूर भाग, रुग्णाचे वय, त्रास आणि सकाळी 7:00 – दुपारी 2:00 मधील वेळ पाठवा.",
      s2Title: "रिपोर्ट व शुल्क निश्चित करा",
      s2Text: "डिस्चार्ज समरी किंवा X-ray/MRI तयार ठेवा. येण्यापूर्वीच वेळ आणि शुल्क स्पष्ट सांगितले जाते.",
      s3Title: "घरी सविस्तर तपासणी",
      s3Text: "पहिल्या भेटीत दुखणे, सांध्यांची हालचाल, समतोल आणि घराची सुरक्षितता पाहून सुरक्षित उपचार सुरू होतात.",
      s4Title: "घरगुती सरावात सातत्य",
      s4Text: "मराठी, हिन्दी किंवा इंग्रजीत समजावलेल्या सोप्या व्यायामांसह व काळजीवाहक टिप्ससह नियमित प्रगती.",

      faqEyebrow: "नेहमीचे प्रश्न",
      faqTitle: "वारंवार विचारले जाणारे प्रश्न (FAQ)",
      fq1Q: "पहिल्या होम फिजिओथेरपी भेटीत काय केले जाते?",
      fq1A: "पहिल्या ~45–50 मिनिटांच्या सेशनमध्ये वैद्यकीय इतिहास व डिस्चार्ज रिपोर्ट तपासणे, दुखणे, सांध्यांची हालचाल, ताकद व पडण्याचा धोका तपासणे, सुरक्षित प्राथमिक उपचार आणि वास्तववादी उद्दिष्टे ठरवणे यांचा समावेश असतो.",
      fq2Q: "डॉक्टरांची चिठ्ठी किंवा डिस्चार्ज समरी आवश्यक आहे का?",
      fq2A: "अलीकडील शस्त्रक्रिया (TKR, THR, ACL, मणका, हृदय) किंवा स्ट्रोक/फ्रॅक्चरनंतर सर्जन किंवा न्यूरोलॉजिस्टची डिस्चार्ज समरी दाखवणे गरजेचे आहे. मान व कंबरदुखीसाठी पहिल्या तपासणीत दिशा ठरवली जाते.",
      fq3Q: "कुटुंबाने घरी कोणती तयारी ठेवावी?",
      fq3A: "सपाट गादी किंवा चटई, चालण्यासाठी थोडी मोकळी जागा, हात ठेवता येणारी मजबूत खुर्ची, सैल कपडे आणि वॉकर/काठी.",
      fq4Q: "नागपूरमध्ये कोणते भाग आणि वेळ उपलब्ध आहे?",
      fq4A: "सिव्हिल लाइन्स, धरमपेठ, रामदासपेठ, बजाज नगर, लक्ष्मी नगर, शंकर नगर, प्रताप नगर, सदर, वर्धमान नगर, मनीष नगर, बेसा, कोराडी रोड, हिंगणा आणि MIHAN मध्ये सकाळी 7:00 ते दुपारी 2:00 IST पर्यंत होम व्हिजिट होतात. 2:00 PM नंतरचा वेळ रिमोट/NRI संवादासाठी आहे.",
      fq5Q: "परदेशातील NRI मुले आपल्या पालकांसाठी बुकिंग करू शकतात का?",
      fq5A: "होय. आमच्या NRI Parents Care पानावर 12 आणि 20 भेटींचे मासिक नागपूर प्लॅन, संमती-आधारित साप्ताहिक WhatsApp अपडेट आणि USD/GBP/AED बिलिंग पर्याय दिले आहेत.",
      fq6Q: "तुम्ही 100% बरे होण्याची किंवा ठराविक दिवसांची गॅरंटी देता का?",
      fq6A: "कोणतेही नैतिक आरोग्यतज्ज्ञ खात्रीशीर बरे होण्याचा दावा करत नाहीत. सुधारणा आजाराची तीव्रता, वय आणि नियमित व्यायामावर अवलंबून असते. आम्ही सुरक्षित चालणे आणि दैनंदिन आरामासारख्या प्रामाणिक उद्दिष्टांवर भर देतो.",
      fq7Q: "नेहा गौतम यांची पात्रता आणि व्यावसायिक पदनाम काय आहे?",
      fq7A: "नेहा गौतम यांनी RGUHS बेंगळुरू येथून BPT (2019–2024) पूर्ण केले असून फेब्रुवारी–ऑगस्ट 2024 मध्ये NIMHANS, SGITO, Sagar Hospitals व Sparsh Hospital येथे इंटर्नशिप केली आहे आणि Active Care Physiotherapy नागपूर (डिसेंबर 2024 – डिसेंबर 2025) येथे काम केले आहे. नियामक स्पष्टतेनुसार 'नेहा गौतम, BPT — फिजिओथेरपिस्ट' हे शीर्षक वापरले आहे.",

      footerAboutTitle: "नेहा गौतम, BPT — फिजिओथेरपिस्ट",
      footerAboutText: "नागपूरमध्ये प्रामाणिक आणि पुराव्यावर आधारित घरपोच फिजिओथेरपी (सकाळी 7:00 – दुपारी 2:00 IST; 2:00 PM नंतर रिमोट व NRI संवाद). भाषा: English, हिन्दी, मराठी.",
      footerLinksTitle: "दुवे",
      footerLinkHome: "नागपूर होम व्हिजिट",
      footerLinkBook: "केअर सिलेक्टर",
      footerLinkNri: "NRI पालकांची काळजी (EN)",
      footerLinkAreas: "नागपूर विभाग",
      footerLinkFaq: "प्रश्न",
      footerContactTitle: "थेट संपर्क",
      footerPhoneLabel: "WhatsApp / फोन:",
      footerEmailLabel: "ईमेल:",
      footerCompliance: "आरोग्य व जाहिरात नियमावली: या संकेतस्थळावर कोणतेही खोटे अभिप्राय, स्टार रेटिंग, आधी/नंतरचे फोटो किंवा खात्रीशीर उपचारांचे दावे नाहीत. होम फिजिओथेरपी ही तातडीच्या वैद्यकीय उपचारांचा पर्याय नाही—छातीत दुखणे, अचानक अशक्तपणा किंवा गंभीर दुखापत झाल्यास ताबडतोब 108 वर कॉल करा.",

      mobileBookBtn: "WhatsApp बुकिंग",
      mobileNriBtn: "NRI सेवा"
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
      // Ignore file:// errors
    }
  }

  function getConditionObj() {
    var list = CONDITIONS[state.lang] || CONDITIONS.en;
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === state.conditionId) {
        return list[i];
      }
    }
    return list[0];
  }

  function getSelectedSlotLabel() {
    var slots = SLOTS[state.lang] || SLOTS.en;
    return slots[state.slotIndex] || slots[0];
  }

  function buildBookingMessage() {
    var cond = getConditionObj();
    var slot = getSelectedSlotLabel();
    if (state.lang === "hi") {
      return (
        "नमस्ते नेहा जी, मुझे नागपुर में होम फिजियोथेरेपी के लिए अपॉइंटमेंट चाहिए।\n" +
        "• इलाका: " + state.area + "\n" +
        "• आवश्यकता: " + cond.label + "\n" +
        "• अनुमानित प्लान: " + cond.planTitle + "\n" +
        "• पसंदीदा समय: " + slot + "\n" +
        "कृपया उपलब्धता की पुष्टि करें।"
      );
    }
    if (state.lang === "mr") {
      return (
        "नमस्कार नेहा ताई/मॅडम, नागपूरमध्ये घरपोच फिजिओथेरपीसाठी अपॉइंटमेंट हवी आहे.\n" +
        "• परिसर: " + state.area + "\n" +
        "• तक्रार/गरज: " + cond.label + "\n" +
        "• निवडलेला प्लॅन: " + cond.planTitle + "\n" +
        "• सोयीची वेळ: " + slot + "\n" +
        "कृपया उपलब्ध वेळ कळवा."
      );
    }
    return (
      "Hello Neha, I would like to book a Home Physiotherapy visit in Nagpur.\n" +
      "• Area: " + state.area + "\n" +
      "• Care Need: " + cond.label + "\n" +
      "• Recommended Plan: " + cond.planTitle + "\n" +
      "• Preferred Slot: " + slot + "\n" +
      "Please confirm slot availability."
    );
  }

  function buildWaUrl(msg) {
    return "https://wa.me/" + SITE_CONFIG.whatsappDigits + "?text=" + encodeURIComponent(msg);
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
    document.querySelectorAll(".area-pill[data-area]").forEach(function (btn) {
      var active = btn.getAttribute("data-area") === state.area;
      btn.classList.toggle("is-selected", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function updateRecommendationAndPreview() {
    var cond = getConditionObj();
    var titleEl = document.getElementById("rec-plan-title");
    var descEl = document.getElementById("rec-plan-desc");
    var previewEl = document.getElementById("whatsapp-preview-text");

    if (titleEl) {
      titleEl.textContent = cond.planTitle;
    }
    if (descEl) {
      descEl.textContent = cond.planDesc;
    }

    var msg = buildBookingMessage();
    if (previewEl) {
      previewEl.textContent = msg;
    }

    var dynamicHref = buildWaUrl(msg);
    document.querySelectorAll("[data-wa-dynamic]").forEach(function (link) {
      link.setAttribute("href", dynamicHref);
    });
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) {
      lang = "en";
    }
    state.lang = lang;
    var dict = I18N[lang];

    var htmlLangMap = { en: "en-IN", hi: "hi-IN", mr: "mr-IN" };
    document.documentElement.setAttribute("lang", htmlLangMap[lang] || "en-IN");

    if (dict.pageTitle && document.body.getAttribute("data-page") === "home") {
      document.title = dict.pageTitle;
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    populateSelects();
    updateAreaPills();
    updateRecommendationAndPreview();
  }

  function copyText(text, btn, defaultLabel, copiedLabel) {
    var done = function () {
      if (!btn) return;
      btn.textContent = copiedLabel;
      setTimeout(function () {
        btn.textContent = defaultLabel;
      }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(done);
    } else {
      done();
    }
  }

  function initHome() {
    applyLanguage(getStoredLang());

    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextLang = btn.getAttribute("data-lang");
        saveLang(nextLang);
        applyLanguage(nextLang);
      });
    });

    var areaSelect = document.getElementById("area-select");
    if (areaSelect) {
      areaSelect.addEventListener("change", function () {
        state.area = areaSelect.value;
        updateAreaPills();
        updateRecommendationAndPreview();
      });
    }

    var condSelect = document.getElementById("condition-select");
    if (condSelect) {
      condSelect.addEventListener("change", function () {
        state.conditionId = condSelect.value;
        updateRecommendationAndPreview();
      });
    }

    var slotSelect = document.getElementById("slot-select");
    if (slotSelect) {
      slotSelect.addEventListener("change", function () {
        state.slotIndex = parseInt(slotSelect.value, 10) || 0;
        updateRecommendationAndPreview();
      });
    }

    // Locality pills scroll to Care Selector
    document.querySelectorAll(".area-pill[data-area]").forEach(function (pill) {
      pill.addEventListener("click", function () {
        state.area = pill.getAttribute("data-area");
        if (areaSelect) {
          areaSelect.value = state.area;
        }
        updateAreaPills();
        updateRecommendationAndPreview();
        var studio = document.getElementById("quick-book");
        if (studio && typeof studio.scrollIntoView === "function") {
          studio.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });

    // Pricing pack pre-select buttons
    document.querySelectorAll("[data-select-condition]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetCond = btn.getAttribute("data-select-condition");
        if (targetCond) {
          state.conditionId = targetCond;
          if (condSelect) {
            condSelect.value = targetCond;
          }
          updateRecommendationAndPreview();
          var studio = document.getElementById("quick-book");
          if (studio && typeof studio.scrollIntoView === "function") {
            studio.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      });
    });

    var copyBtn = document.getElementById("copy-wa-msg-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var dict = I18N[state.lang] || I18N.en;
        copyText(buildBookingMessage(), copyBtn, dict.copyMsgBtn, dict.copiedMsgBtn);
      });
    }
  }

  function initNri() {
    var countryEl = document.getElementById("nri-country");
    var areaEl = document.getElementById("nri-area");
    var planEl = document.getElementById("nri-plan");
    var previewEl = document.getElementById("nri-msg-preview");
    var waBtn = document.getElementById("nri-wa-submit");
    var copyBtn = document.getElementById("nri-copy-btn");

    function updateNriMessage() {
      var country = countryEl ? countryEl.value : "United States (EST / PST)";
      var area = areaEl ? areaEl.value : "Civil Lines";
      var plan = planEl ? planEl.value : "Steady Mobility Plan (12 Visits/mo — ₹14,000 / $155)";
      var msg =
        "Hello Neha, I am messaging from " + country + " regarding NRI Parents Care Home Physiotherapy in Nagpur.\n" +
        "• Parent's Nagpur Locality: " + area + "\n" +
        "• Plan of Interest: " + plan + "\n" +
        "• Schedule: 7:00 AM – 2:00 PM IST home visits + weekly consent-based WhatsApp progress report.\n" +
        "Could we schedule a brief intro call after 2:00 PM IST?";
      if (previewEl) {
        previewEl.textContent = msg;
      }
      if (waBtn) {
        waBtn.setAttribute("href", buildWaUrl(msg));
      }
      return msg;
    }

    if (countryEl || areaEl || planEl) {
      updateNriMessage();
      [countryEl, areaEl, planEl].forEach(function (el) {
        if (el) {
          el.addEventListener("change", updateNriMessage);
        }
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        copyText(updateNriMessage(), copyBtn, "Copy Inquiry Text", "Copied!");
      });
    }

    // Preset plan buttons scroll to builder
    document.querySelectorAll("[data-nri-plan]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-nri-plan");
        if (planEl && val) {
          planEl.value = val;
          updateNriMessage();
        }
        var builder = document.getElementById("nri-coordinator");
        if (builder && typeof builder.scrollIntoView === "function") {
          builder.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
  }

  function init() {
    var page = document.body.getAttribute("data-page");
    if (page === "home") {
      initHome();
    } else if (page === "nri") {
      initNri();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
