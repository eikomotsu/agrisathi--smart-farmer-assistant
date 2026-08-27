import { Language } from '../types';

export interface TranslationDictionary {
  appName: string;
  appSubtitle: string;
  tagline: string;
  nav: {
    home: string;
    market: string;
    scan: string;
    experts: string;
    farm: string;
    schemes: string;
    chopal: string;
  };
  dashboard: {
    proDashboard: string;
    greeting: string;
    weatherCard: string;
    viewHistorical: string;
    moisture: string;
    wind: string;
    aiTasks: string;
    cropHealing: string;
    farmingPlan: string;
    marketInsights: string;
    expertChatCard: string;
    expertChatSub: string;
    marketPulse: string;
    todayChange: string;
    sprayIdeal: string;
    sprayWarning: string;
    sprayHazard: string;
    changeLocation: string;
  };
  sathiEye: {
    satelliteAI: string;
    title: string;
    ndviLayer: string;
    ndwiLayer: string;
    thermalLayer: string;
    chlorophyllLayer: string;
    recalibrate: string;
    processing: string;
    exportReport: string;
    healthScore: string;
    nitrogenStatus: string;
    zones: string;
    pestZone: string;
    optimalZone: string;
  };
  disease: {
    title: string;
    subtitle: string;
    uploadTitle: string;
    uploadDesc: string;
    selectImage: string;
    takeLivePhoto: string;
    closeCamera: string;
    capture: string;
    startDiagnosis: string;
    analyzing: string;
    verifiedBadge: string;
    organicPlan: string;
    chemicalPlan: string;
    precautions: string;
    addToCart: string;
    listenAudio: string;
    stopAudio: string;
    shareReport: string;
    printReport: string;
    scanHistory: string;
  };
  expert: {
    title: string;
    role: string;
    status: string;
    placeholder: string;
    sathiListening: string;
    startVoice: string;
    stopVoice: string;
    quickPrompts: string;
    clearChat: string;
    exportChat: string;
    listenVoice: string;
  };
  farm: {
    title: string;
    subtitle: string;
    registerPlot: string;
    soilAnalysis: string;
    nutriN: string;
    nutriP: string;
    nutriK: string;
    calcDosage: string;
    lifecycle: string;
    actionLog: string;
    estimatedYield: string;
    netProfit: string;
    tasksTitle: string;
    addTask: string;
    pending: string;
    completed: string;
  };
  market: {
    title: string;
    subtitle: string;
    tabMarket: string;
    tabMandi: string;
    tabSell: string;
    searchPlaceholder: string;
    all: string;
    supplies: string;
    rental: string;
    equipment: string;
    fastDelivery: string;
    guaranteed: string;
    orderNow: string;
    postListing: string;
    liveMandi: string;
    perQuintal: string;
    priceAlert: string;
  };
  schemes: {
    title: string;
    subtitle: string;
    checkEligibility: string;
    allSchemes: string;
    financial: string;
    insurance: string;
    machinery: string;
    irrigation: string;
    benefit: string;
    documents: string;
    applyNow: string;
    quizTitle: string;
    quizPrompt: string;
    landholdingLabel: string;
    categoryLabel: string;
    seeEligible: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    subtotal: string;
    proceedCheckout: string;
    taxesNotice: string;
  };
  checkout: {
    title: string;
    addressHeading: string;
    paymentHeading: string;
    placeOrder: string;
    successTitle: string;
    successDesc: string;
    orderIdLabel: string;
    trackingNotice: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    appName: 'AgriSathi Pro',
    appSubtitle: 'Next-Gen Smart Farmer Assistant',
    tagline: 'Precision AI for Indian Agriculture',
    nav: {
      home: 'Home',
      market: 'Market',
      scan: 'Scan AI',
      experts: 'Expert AI',
      farm: 'My Farm',
      schemes: 'Schemes',
      chopal: 'Chopal',
    },
    dashboard: {
      proDashboard: 'Pro Agro Dashboard',
      greeting: 'Namaste',
      weatherCard: 'Micro-Climate & Spray Index',
      viewHistorical: '7-Day Trends & Spray Radar',
      moisture: 'Soil Moisture',
      wind: 'Wind Speed',
      aiTasks: 'Intelligent AI Actions',
      cropHealing: 'Crop Healing (AI Scan)',
      farmingPlan: 'Fertilizer & Plot Planner',
      marketInsights: 'Live APMC Mandi Rates',
      expertChatCard: 'Connect with Agri AI',
      expertChatSub: 'Instant Multilingual Voice Support',
      marketPulse: 'Market Pulse Live',
      todayChange: 'TODAY',
      sprayIdeal: 'Ideal Spray Conditions',
      sprayWarning: 'Spray with Caution',
      sprayHazard: 'High Wind / Rain Hazard',
      changeLocation: 'Change Location',
    },
    sathiEye: {
      satelliteAI: 'Pro Sathi Satellite AI',
      title: 'Sathi Eye™ Precision Field Monitor',
      ndviLayer: 'NDVI (Crop Vigor)',
      ndwiLayer: 'NDWI (Moisture Stress)',
      thermalLayer: 'Thermal Stress',
      chlorophyllLayer: 'Chlorophyll Index',
      recalibrate: 'Recalibrate Scan',
      processing: 'Processing Telemetry...',
      exportReport: 'Export PDF Report',
      healthScore: 'Overall Field Health',
      nitrogenStatus: 'Nitrogen Uptake',
      zones: 'Zone Analytics',
      pestZone: 'PEST ANOMALY DETECTED',
      optimalZone: 'OPTIMAL VEGETATIVE VIGOR',
    },
    disease: {
      title: 'AI Crop Diagnostic Hub',
      subtitle: 'Instant pathology diagnosis, organic remedies & chemical dosages with ICAR standards.',
      uploadTitle: 'Upload or Capture Crop Image',
      uploadDesc: 'Take a clear close-up photo of the affected leaf, stem, or fruit.',
      selectImage: 'Choose Image File',
      takeLivePhoto: 'Use Live Camera',
      closeCamera: 'Close Camera',
      capture: 'Capture Photo',
      startDiagnosis: 'Run AI Pathology Scan',
      analyzing: 'Analyzing Cellular Biomarkers...',
      verifiedBadge: 'Verified by AgriSathi Botanical AI',
      organicPlan: 'Organic & Bio-Control Remedies',
      chemicalPlan: 'Chemical Control & Precise Dosages',
      precautions: 'Safety & Spraying Precautions',
      addToCart: 'Order Recommended Cure',
      listenAudio: 'Listen to Diagnosis (Voice)',
      stopAudio: 'Stop Voice',
      shareReport: 'Share Report',
      printReport: 'Print / Save PDF',
      scanHistory: 'Recent Diagnostic History',
    },
    expert: {
      title: 'AgriSathi AI Expert',
      role: 'Agronomy Consultant',
      status: 'Online & Ready',
      placeholder: 'Ask about crop pest, fertilizer dosage, weather, or government schemes...',
      sathiListening: 'Sathi Listening... Speak in your language',
      startVoice: 'Voice Input',
      stopVoice: 'Stop Listening',
      quickPrompts: 'Quick Advisory Suggestions',
      clearChat: 'Clear History',
      exportChat: 'Export Conversation',
      listenVoice: 'Read Aloud',
    },
    farm: {
      title: 'Farm Precision Command Center',
      subtitle: 'Automated lifecycle tracking, soil N-P-K calibration and yield forecasting.',
      registerPlot: 'Register New Plot',
      soilAnalysis: 'Soil Health & N-P-K NutriGauges',
      nutriN: 'Nitrogen (N)',
      nutriP: 'Phosphorus (P)',
      nutriK: 'Potassium (K)',
      calcDosage: 'ICAR Fertilizer Dosage Calculator',
      lifecycle: 'Active Crop Lifecycle Timeline',
      actionLog: 'Scheduled Farm Tasks',
      estimatedYield: 'Projected Net Profit',
      netProfit: 'NET MARGIN',
      tasksTitle: 'Daily Farm Activities',
      addTask: 'Add Custom Task',
      pending: 'Pending',
      completed: 'Done',
    },
    market: {
      title: 'Agri Marketplace & APMC Mandi',
      subtitle: 'Direct supplies, machinery rentals, and live transparent APMC prices.',
      tabMarket: 'Buy Supplies & Rentals',
      tabMandi: 'Live Mandi Intelligence',
      tabSell: 'Kisan Direct (Sell Harvest)',
      searchPlaceholder: 'Search seeds, tractors, fertilizers, solar pumps...',
      all: 'All Products',
      supplies: 'Farm Inputs',
      rental: 'Machinery Rentals',
      equipment: 'Smart Tools',
      fastDelivery: 'Direct Delivery',
      guaranteed: '100% Genuine',
      orderNow: 'Add to Cart',
      postListing: 'List Your Harvest',
      liveMandi: 'APMC Live Feed',
      perQuintal: '/ Quintal',
      priceAlert: 'Set Price Alert',
    },
    schemes: {
      title: 'Government Schemes & Subsidies',
      subtitle: 'Official Central & State agricultural subsidy programs with 1-click eligibility check.',
      checkEligibility: 'Subsidy Eligibility Quiz',
      allSchemes: 'All Schemes',
      financial: 'Direct Income',
      insurance: 'Crop Insurance',
      machinery: 'Mechanization Subsidies',
      irrigation: 'Solar & Drip Irrigation',
      benefit: 'Financial Benefit',
      documents: 'Documents Checklist',
      applyNow: 'Official Portal',
      quizTitle: 'Instant Subsidy Calculator',
      quizPrompt: 'Select your land size and farmer category to calculate eligible government aid:',
      landholdingLabel: 'Landholding Size (Acres)',
      categoryLabel: 'Farmer Category',
      seeEligible: 'Calculate Matching Subsidies',
    },
    cart: {
      title: 'Your Agricultural Cart',
      emptyTitle: 'Your Cart is Empty',
      emptyDesc: 'Explore certified seeds, fertilizers, and rental tools in the Marketplace.',
      subtotal: 'Order Subtotal',
      proceedCheckout: 'Proceed to Secure Checkout',
      taxesNotice: 'Subsidies and delivery calculated at checkout',
    },
    checkout: {
      title: 'Complete Farm Supply Order',
      addressHeading: 'Delivery Location (Village / Tehsil)',
      paymentHeading: 'Payment & Subsidy Method',
      placeOrder: 'Confirm & Place Order',
      successTitle: 'Order Placed Successfully! 🌾',
      successDesc: 'Your supplies have been reserved. Track dispatch via SMS/WhatsApp.',
      orderIdLabel: 'Order Reference ID',
      trackingNotice: 'Expected delivery to your local Gram Panchayat in 48 hours.',
    },
  },
  hi: {
    appName: 'कृषि साथी प्रो',
    appSubtitle: 'स्मार्ट किसान सहायक 🌾',
    tagline: 'भारतीय कृषि के लिए सटीक एआई तकनीक',
    nav: {
      home: 'होम',
      market: 'बाज़ार',
      scan: 'रोग पहचान',
      experts: 'कृषि विशेषज्ञ',
      farm: 'मेरा खेत',
      schemes: 'सरकारी योजनाएं',
      chopal: 'किसान चौपाल',
    },
    dashboard: {
      proDashboard: 'प्रो किसान डैशबोर्ड',
      greeting: 'नमस्ते',
      weatherCard: 'मौसम और छिड़काव परामर्श',
      viewHistorical: '7-दिवसीय मौसम एवं छिड़काव रडार',
      moisture: 'मिट्टी की नमी',
      wind: 'हवा की गति',
      aiTasks: 'स्मार्ट एआई कार्य',
      cropHealing: 'फसल उपचार (एआई स्कैन)',
      farmingPlan: 'उर्वरक एवं खेत योजना',
      marketInsights: 'लाइव मंडी भाव',
      expertChatCard: 'कृषि एआई विशेषज्ञ से पूछें',
      expertChatSub: 'अपनी भाषा में तुरंत आवाज़ से बात करें',
      marketPulse: 'लाइव मंडी हलचल',
      todayChange: 'आज का बदलाव',
      sprayIdeal: 'कीटनाशक छिड़काव के लिए उत्तम समय',
      sprayWarning: 'सावधानी से छिड़काव करें',
      sprayHazard: 'तेज हवा / बारिश का खतरा - छिड़काव न करें',
      changeLocation: 'स्थान बदलें',
    },
    sathiEye: {
      satelliteAI: 'साथी सैटेलाइट एआई',
      title: 'साथी आई™ सैटेलाइट खेत निगरानी',
      ndviLayer: 'एनडीवीआई (फसल हरियाली)',
      ndwiLayer: 'एनडीडब्ल्यूआई (नमी तनाव)',
      thermalLayer: 'तापमान तनाव',
      chlorophyllLayer: 'क्लोरोफिल सूचकांक',
      recalibrate: 'खेत स्कैन रीकैलिब्रेट करें',
      processing: 'सैटेलाइट डेटा प्रोसेस हो रहा है...',
      exportReport: 'पीडीएफ रिपोर्ट डाउनलोड करें',
      healthScore: 'खेत का समग्र स्वास्थ्य',
      nitrogenStatus: 'नाइट्रोजन स्तर',
      zones: 'जोन विश्लेषण',
      pestZone: 'कीट / रोग का खतरा मिला',
      optimalZone: 'उत्कृष्ट फसल वृद्धि',
    },
    disease: {
      title: 'एआई फसल रोग निदान केंद्र',
      subtitle: 'तुरंत फसल रोग पहचान, जैविक उपाय और सटीक रासायनिक खुराक (ICAR मानक)।',
      uploadTitle: 'फसल की फोटो अपलोड करें या खींचें',
      uploadDesc: 'प्रभावित पत्ते, तने या फल की साफ़ फोटो लें।',
      selectImage: 'गैलरी से फोटो चुनें',
      takeLivePhoto: 'कैमरा चालू करें',
      closeCamera: 'कैमरा बंद करें',
      capture: 'फोटो खींचें',
      startDiagnosis: 'रोग पहचान शुरू करें',
      analyzing: 'फसल रोग का विश्लेषण हो रहा है...',
      verifiedBadge: 'कृषि साथी वनस्पति एआई द्वारा प्रमाणित',
      organicPlan: 'जैविक एवं प्राकृतिक उपचार',
      chemicalPlan: 'रासायनिक नियंत्रण और सटीक खुराक',
      precautions: 'छिड़काव एवं सुरक्षा सावधानियां',
      addToCart: 'अनुशंसित दवा अभी ऑर्डर करें',
      listenAudio: 'रिपोर्ट सुनें (आवाज़ में)',
      stopAudio: 'आवाज़ रोकें',
      shareReport: 'रिपोर्ट शेयर करें',
      printReport: 'प्रिंट / पीडीएफ सेव करें',
      scanHistory: 'हाल के स्कैन की जानकारी',
    },
    expert: {
      title: 'कृषि साथी एआई विशेषज्ञ',
      role: 'वरिष्ठ कृषि वैज्ञानिक',
      status: 'ऑनलाइन उपलब्ध',
      placeholder: 'फसल रोग, खाद की मात्रा, मौसम या सरकारी योजनाओं के बारे में पूछें...',
      sathiListening: 'साथी सुन रहा है... अपनी भाषा में बोलें',
      startVoice: 'आवाज़ से पूछें',
      stopVoice: 'सुनना बंद करें',
      quickPrompts: 'त्वरित सवाल सुझाव',
      clearChat: 'बातचीत साफ़ करें',
      exportChat: 'बातचीत डाउनलोड करें',
      listenVoice: 'बोलकर सुनाएं',
    },
    farm: {
      title: 'फार्म प्रबंधन कमांड सेंटर',
      subtitle: 'फसल जीवनचक्र ट्रैकिंग, मिट्टी एन-पी-के विश्लेषण और उपज लाभ पूर्वानुमान।',
      registerPlot: 'नया खेत पंजीकृत करें',
      soilAnalysis: 'मिट्टी स्वास्थ्य एवं एन-पी-के पोषक मीटर',
      nutriN: 'नाइट्रोजन (N)',
      nutriP: 'फास्फोरस (P)',
      nutriK: 'पोटैशियम (K)',
      calcDosage: 'सटीक उर्वरक खुराक कैलकुलेटर',
      lifecycle: 'सक्रिय फसल वृद्धि चरण',
      actionLog: 'खेत के आगामी कार्य',
      estimatedYield: 'अनुमानित शुद्ध लाभ',
      netProfit: 'शुद्ध मुनाफा',
      tasksTitle: 'दैनिक खेत गतिविधियां',
      addTask: 'नया कार्य जोड़ें',
      pending: 'बाकी है',
      completed: 'पूरा हुआ',
    },
    market: {
      title: 'कृषि बाज़ार और एपीएमसी मंडी',
      subtitle: 'प्रमाणित बीज-खाद, किराए पर ट्रैक्टर और पारदर्शी मंडी भाव।',
      tabMarket: 'सामान खरीदें एवं किराए पर लें',
      tabMandi: 'लाइव मंडी भाव',
      tabSell: 'किसान डायरेक्ट (फसल बेचें)',
      searchPlaceholder: 'बीज, ट्रैक्टर, जैविक खाद, सोलर पंप खोजें...',
      all: 'सभी उत्पाद',
      supplies: 'खाद-बीज एवं दवाएं',
      rental: 'किराये की मशीनें',
      equipment: 'कृषि उपकरण',
      fastDelivery: 'गांव तक सीधी डिलीवरी',
      guaranteed: '100% असली उत्पाद',
      orderNow: 'कार्ट में जोड़ें',
      postListing: 'अपनी फसल बेचने के लिए दर्ज करें',
      liveMandi: 'एपीएमसी लाइव भाव',
      perQuintal: '/ क्विंटल',
      priceAlert: 'मूल्य चेतावनी सेट करें',
    },
    schemes: {
      title: 'सरकारी योजनाएं एवं सब्सिडी',
      subtitle: 'केंद्र एवं राज्य सरकार की कृषि योजनाएं — 1 मिनट में पात्रता जांचें।',
      checkEligibility: 'सब्सिडी पात्रता क्विज़',
      allSchemes: 'सभी योजनाएं',
      financial: 'आय सहायता',
      insurance: 'फसल बीमा',
      machinery: 'यंत्रीकरण सब्सिडी',
      irrigation: 'सोलर एवं ड्रिप सिंचाई',
      benefit: 'वित्तीय लाभ',
      documents: 'ज़रूरी दस्तावेज़',
      applyNow: 'आधिकारिक पोर्टल',
      quizTitle: 'तुरंत सरकारी सब्सिडी कैलकुलेटर',
      quizPrompt: 'अपनी ज़मीन और किसान श्रेणी चुनकर सरकारी लाभ जानें:',
      landholdingLabel: 'ज़मीन का रकबा (एकड़)',
      categoryLabel: 'किसान श्रेणी',
      seeEligible: 'पात्र सब्सिडी योजनाएं देखें',
    },
    cart: {
      title: 'आपकी खरीदारी कार्ट',
      emptyTitle: 'आपकी कार्ट खाली है',
      emptyDesc: 'कृषि बाज़ार से प्रमाणित खाद, बीज एवं उपकरण चुनें।',
      subtotal: 'कुल राशि',
      proceedCheckout: 'सुरक्षित चेकआउट करें',
      taxesNotice: 'सब्सिडी छूट चेकआउट पर लागू होगी',
    },
    checkout: {
      title: 'कृषि सामग्री ऑर्डर पूरा करें',
      addressHeading: 'डिलीवरी पता (गाँव / तहसील)',
      paymentHeading: 'भुगतान एवं सब्सिडी विकल्प',
      placeOrder: 'ऑर्डर कन्फर्म करें',
      successTitle: 'ऑर्डर सफलतापूर्वक दर्ज हुआ! 🌾',
      successDesc: 'आपकी कृषि सामग्री बुक हो गई है। एसएमएस से सूचना भेजी गई है।',
      orderIdLabel: 'ऑर्डर संदर्भ संख्या',
      trackingNotice: '48 घंटे के भीतर आपकी ग्राम पंचायत में डिलीवरी।',
    },
  },
  te: {
    appName: 'అగ్రిసాథి ప్రో',
    appSubtitle: 'స్మార్ట్ రైతు సహాయకుడు 🌾',
    tagline: 'భారతీయ వ్యవసాయం కోసం అధునాతన ఏఐ సాంకేతికత',
    nav: {
      home: 'హోమ్',
      market: 'మార్కెట్',
      scan: 'తెగులు స్కానింగ్',
      experts: 'వ్యవసాయ నిపుణులు',
      farm: 'నా పొలం',
      schemes: 'ప్రభుత్వ పథకాలు',
      chopal: 'రైతు సభ',
    },
    dashboard: {
      proDashboard: 'ప్రో రైతు డ్యాష్‌బోర్డ్',
      greeting: 'నమస్కారం',
      weatherCard: 'వాతావరణం & మందుల పిచికారీ సూచన',
      viewHistorical: '7 రోజుల వాతావరణం & పిచికారీ రాడార్',
      moisture: 'నేల తేమ',
      wind: 'గాలి వేగం',
      aiTasks: 'స్మార్ట్ ఏఐ పనులు',
      cropHealing: 'పంట వైద్యం (ఏఐ స్కాన్)',
      farmingPlan: 'ఎరువులు & పొలం ప్రణాళిక',
      marketInsights: 'లైవ్ మార్కెట్ ధరలు',
      expertChatCard: 'వ్యవసాయ ఏఐని అడగండి',
      expertChatSub: 'మీ భాషలో తక్షణ వాయిస్ సహాయం',
      marketPulse: 'మార్కెట్ ధరల స్థితి',
      todayChange: 'ఈ రోజు మార్పు',
      sprayIdeal: 'పిచికారీకి అనుకూలమైన సమయం',
      sprayWarning: 'జాగ్రత్తగా పిచికారీ చేయండి',
      sprayHazard: 'వర్షం / బలమైన గాలి ప్రమాదం - పిచికారీ చేయవద్దు',
      changeLocation: 'ప్రాంతం మార్చండి',
    },
    sathiEye: {
      satelliteAI: 'సాథి ఉపగ్రహ ఏఐ',
      title: 'సాథి ఐ™ శాటిలైట్ పొలం పర్యవేక్షణ',
      ndviLayer: 'ఎన్‌డివిఐ (పంట పచ్చదనం)',
      ndwiLayer: 'ఎన్‌డిడబ్ల్యుఐ (తేమ ఒత్తిడి)',
      thermalLayer: 'ఉష్ణోగ్రత ఒత్తిడి',
      chlorophyllLayer: 'క్లోరోఫిల్ సూచిక',
      recalibrate: 'పొలం రీ-స్కాన్ చేయండి',
      processing: 'ఉపగ్రహ డేటా ప్రాసెస్ అవుతోంది...',
      exportReport: 'పిడిఎఫ్ రిపోర్ట్ డౌన్‌లోడ్',
      healthScore: 'మొత్తం పొలం ఆరోగ్యం',
      nitrogenStatus: 'నత్రజని స్థాయి',
      zones: 'జోన్ విశ్లేషణ',
      pestZone: 'తెగులు సంకేతం కనుగొనబడింది',
      optimalZone: 'అద్భుతమైన పంట పెరుగుదల',
    },
    disease: {
      title: 'ఏఐ పంట తెగుళ్ల నిర్ధారణ కేంద్రం',
      subtitle: 'తక్షణ తెగులు గుర్తింపు, సేంద్రీయ నివారణలు & ఖచ్చితమైన మందుల మోతాదు (ICAR ప్రమాణాలు).',
      uploadTitle: 'పంట ఫోటో తీయండి లేదా అప్‌లోడ్ చేయండి',
      uploadDesc: 'బాధిత ఆకు, కాండం లేదా కాయ యొక్క స్పష్టమైన ఫోటో తీయండి.',
      selectImage: 'గ్యాలరీ నుండి ఫోటో ఎంచుకోండి',
      takeLivePhoto: 'కెమెరా ఆన్ చేయండి',
      closeCamera: 'కెమెరా ఆపండి',
      capture: 'ఫోటో తీయండి',
      startDiagnosis: 'తెగులు విశ్లేషణ ప్రారంభించండి',
      analyzing: 'పంట కణాల విశ్లేషణ జరుగుతోంది...',
      verifiedBadge: 'అగ్రిసాథి ఏఐ ద్వారా ధృవీకరించబడింది',
      organicPlan: 'సేంద్రీయ & సహజ నివారణలు',
      chemicalPlan: 'రసాయన మందులు & ఖచ్చితమైన మోతాదు',
      precautions: 'రక్షణ మరియు పిచికారీ జాగ్రత్తలు',
      addToCart: 'సిఫార్సు చేసిన మందును ఆర్డర్ చేయండి',
      listenAudio: 'నివేదిక వినండి (వాయిస్)',
      stopAudio: 'వాయిస్ ఆపండి',
      shareReport: 'రిపోర్ట్ షేర్ చేయండి',
      printReport: 'ప్రింట్ / పిడిఎఫ్ సేవ్ చేయండి',
      scanHistory: 'గత స్కాన్ వివరాలు',
    },
    expert: {
      title: 'అగ్రిసాథి ఏఐ నిపుణుడు',
      role: 'సీనియర్ వ్యవసాయ శాస్త్రవేత్త',
      status: 'ఆన్‌లైన్‌లో ఉన్నారు',
      placeholder: 'పంట తెగుళ్లు, ఎరువుల మోతాదు, వాతావరణం గురించి అడగండి...',
      sathiListening: 'సాథి వింటున్నాడు... మాట్లాడండి',
      startVoice: 'వాయిస్ మాట్లాడండి',
      stopVoice: 'వాయిస్ ఆపండి',
      quickPrompts: 'త్వరిత ప్రశ్న సూచనలు',
      clearChat: 'చాట్ క్లియర్ చేయండి',
      exportChat: 'చాట్ డౌన్‌లోడ్',
      listenVoice: 'వాయిస్ ప్లే చేయండి',
    },
    farm: {
      title: 'వ్యవసాయ నిర్వహణ కేంద్రం',
      subtitle: 'పంట దశల ట్రాకింగ్, నేల పోషకాల విశ్లేషణ మరియు దిగుబడి లాభాల అంచనా.',
      registerPlot: 'కొత్త పొలం నమోదు చేయండి',
      soilAnalysis: 'నేల ఆరోగ్యం & ఎన్-పి-కె గేజ్‌లు',
      nutriN: 'నత్రజని (N)',
      nutriP: 'భాస్వరం (P)',
      nutriK: 'పొటాష్ (K)',
      calcDosage: 'ఎరువుల ఖచ్చితమైన మోతాదు కాలిక్యులేటర్',
      lifecycle: 'పంట పెరుగుదల దశలు',
      actionLog: 'రాబోయే వ్యవసాయ పనులు',
      estimatedYield: 'అంచనా నికర లాభం',
      netProfit: 'నికర లాభం',
      tasksTitle: 'రోజువారీ వ్యవసాయ పనులు',
      addTask: 'కొత్త పని జోడించండి',
      pending: 'బాకీ ఉంది',
      completed: 'పూర్తయింది',
    },
    market: {
      title: 'వ్యవసాయ మార్కెట్ & మార్కెట్ ధరలు',
      subtitle: 'నాణ్యమైన విత్తనాలు-ఎరువులు, యంత్రాల అద్దె మరియు మార్కెట్ లైవ్ ధరలు.',
      tabMarket: 'కొనుగోలు & అద్దెకు తీసుకోండి',
      tabMandi: 'మార్కెట్ యార్డ్ ధరలు',
      tabSell: 'రైతు డైరెక్ట్ (పంట అమ్మండి)',
      searchPlaceholder: 'విత్తనాలు, ట్రాక్టర్లు, సోలార్ పంపులు వెతకండి...',
      all: 'అన్ని ఉత్పత్తులు',
      supplies: 'ఎరువులు & విత్తనాలు',
      rental: 'యంత్రాల అద్దె',
      equipment: 'వ్యవసాయ పరికరాలు',
      fastDelivery: 'గ్రామానికి నేరుగా డెలివరీ',
      guaranteed: '100% నమ్మకమైనవి',
      orderNow: 'కార్ట్‌లో జోడించండి',
      postListing: 'పంట అమ్మకానికి నమోదు చేయండి',
      liveMandi: 'మార్కెట్ లైవ్ రేట్లు',
      perQuintal: '/ క్వింటాల్',
      priceAlert: 'ధర అలర్ట్ సెట్ చేయండి',
    },
    schemes: {
      title: 'ప్రభుత్వ పథకాలు & రాయితీలు',
      subtitle: 'కేంద్ర, రాష్ట్ర ప్రభుత్వ పథకాలు — అర్హతను తక్షణమే తనిఖీ చేయండి.',
      checkEligibility: 'సబ్సిడీ అర్హత క్విజ్',
      allSchemes: 'అన్ని పథకాలు',
      financial: 'ఆర్థిక సహాయం',
      insurance: 'పంట బీమా',
      machinery: 'యంత్రాల రాయితీ',
      irrigation: 'సోలార్ & బిందు సేద్యం',
      benefit: 'ఆర్థిక ప్రయోజనం',
      documents: 'కావలసిన పత్రాలు',
      applyNow: 'అధికారిక వెబ్‌సైట్',
      quizTitle: 'తక్షణ రాయితీ కాలిక్యులేటర్',
      quizPrompt: 'మీ భూమి విస్తీర్ణం ఎంచుకుని రాయితీలను తెలుసుకోండి:',
      landholdingLabel: 'భూమి విస్తీర్ణం (ఎకరాలు)',
      categoryLabel: 'రైతు విభాగం',
      seeEligible: 'అర్హతగల పథకాలను చూడండి',
    },
    cart: {
      title: 'మీ షాపింగ్ కార్ట్',
      emptyTitle: 'కార్ట్ ఖాళీగా ఉంది',
      emptyDesc: 'మార్కెట్ నుండి నాణ్యమైన విత్తనాలు, ఎరువులను ఎంచుకోండి.',
      subtotal: 'మొత్తం ధర',
      proceedCheckout: 'చెక్‌అవుట్‌కు వెళ్లండి',
      taxesNotice: 'సబ్సిడీ తగ్గింపు చెక్‌అవుట్ వద్ద వర్తిస్తుంది',
    },
    checkout: {
      title: 'ఆర్డర్ పూర్తి చేయండి',
      addressHeading: 'డెలివరీ చిరునామా (గ్రామం / మండలం)',
      paymentHeading: 'చెల్లింపు మరియు సబ్సిడీ విధానం',
      placeOrder: 'ఆర్డర్ నిర్ధారించండి',
      successTitle: 'ఆర్డర్ విజయవంతంగా నమోదైంది! 🌾',
      successDesc: 'మీ వ్యవసాయ వస్తువులు బుక్ అయ్యాయి. వివరాలు ఎస్ఎంఎస్ ద్వారా పంపబడ్డాయి.',
      orderIdLabel: 'ఆర్డర్ ఐడి',
      trackingNotice: '48 గంటల్లో మీ గ్రామ పంచాయతీకి డెలివరీ చేయబడుతుంది.',
    },
  },
  mr: {
    appName: 'कृषी साथी प्रो',
    appSubtitle: 'स्मार्ट शेतकरी मित्र 🌾',
    tagline: 'भारतीय शेतीसाठी प्रगत एआय तंत्रज्ञान',
    nav: {
      home: 'मुख्यपृष्ठ',
      market: 'बाजारपेठ',
      scan: 'रोग निदान',
      experts: 'कृषी तज्ज्ञ',
      farm: 'माझी शेती',
      schemes: 'सरकारी योजना',
      chopal: 'शेतकरी चौपाल',
    },
    dashboard: {
      proDashboard: 'प्रो शेतकरी डॅशबोर्ड',
      greeting: 'नमस्कार',
      weatherCard: 'हवामान आणि फवारणी सल्ला',
      viewHistorical: '७-दिवसीय हवामान आणि फवारणी रडार',
      moisture: 'मातीतील ओलावा',
      wind: 'वाऱ्याचा वेग',
      aiTasks: 'स्मार्ट एआय कामे',
      cropHealing: 'पीक उपचार (एआय स्कॅन)',
      farmingPlan: 'खत व शेती नियोजन',
      marketInsights: 'थेट कृषी उत्पन्न बाजार भाव',
      expertChatCard: 'कृषी एआय तज्ज्ञांशी बोला',
      expertChatSub: 'आपल्या भाषेत थेट आवाजात बोला',
      marketPulse: 'बाजार भाव स्थिती',
      todayChange: 'आजचा बदल',
      sprayIdeal: 'फवारणीसाठी अनुकूल वेळ',
      sprayWarning: 'काळजीपूर्वक फवारणी करा',
      sprayHazard: 'जोरदार वारा / पावसाचा धोका - फवारणी करू नका',
      changeLocation: 'ठिकाण बदला',
    },
    sathiEye: {
      satelliteAI: 'साथी सॅटेलाईट एआय',
      title: 'साथी आय™ उपग्रह शेत देखरेख',
      ndviLayer: 'एनडीव्हीआय (पिकाची हिरवळ)',
      ndwiLayer: 'एनडीडब्ल्यूआय (ओलावा ताण)',
      thermalLayer: 'तापमान ताण',
      chlorophyllLayer: 'क्लोरोफिल निर्देशांक',
      recalibrate: 'शेत पुन्हा स्कॅन करा',
      processing: 'उपग्रह माहिती प्रक्रिया होत आहे...',
      exportReport: 'पीडीएफ अहवाल डाऊनलोड करा',
      healthScore: 'शेताचे एकूण आरोग्य',
      nitrogenStatus: 'नायट्रोजन पातळी',
      zones: 'विभाग विश्लेषण',
      pestZone: 'कीड / रोगाचा प्रादुर्भाव आढळला',
      optimalZone: 'उत्तम पीक वाढ',
    },
    disease: {
      title: 'एआय पीक रोग निदान केंद्र',
      subtitle: 'झटपट पीक रोग ओळख, सेंद्रिय उपाय आणि अचूक रासायनिक मात्रा (ICAR मानके).',
      uploadTitle: 'पिकाचा फोटो अपलोड करा किंवा काढा',
      uploadDesc: 'बाधित पान, खोड किंवा फळाचा स्पष्ट फोटो घ्या.',
      selectImage: 'गॅलरीतून फोटो निवडा',
      takeLivePhoto: 'कॅमेरा सुरू करा',
      closeCamera: 'कॅमेरा बंद करा',
      capture: 'फोटो काढा',
      startDiagnosis: 'रोग तपासणी सुरू करा',
      analyzing: 'रोगाचे विश्लेषण होत आहे...',
      verifiedBadge: 'कृषी साथी एआय द्वारे प्रमाणित',
      organicPlan: 'सेंद्रिय व नैसर्गिक उपाय',
      chemicalPlan: 'रासायनिक औषधे व अचूक प्रमाण',
      precautions: 'सुरक्षा आणि फवारणी दक्षता',
      addToCart: 'शिफारस केलेले औषध खरेदी करा',
      listenAudio: 'अहवाल ऐका (आवाजात)',
      stopAudio: 'आवाज थांबवा',
      shareReport: 'अहवाल शेअर करा',
      printReport: 'प्रिंट / पीडीएफ सेव्ह करा',
      scanHistory: 'मागील स्कॅन माहिती',
    },
    expert: {
      title: 'कृषी साथी एआय तज्ज्ञ',
      role: 'वरिष्ठ कृषी शास्त्रज्ञ',
      status: 'ऑनलाइन उपलब्ध',
      placeholder: 'पीक कीड, खतांची मात्रा, हवामान किंवा सरकारी योजनांबद्दल विचारा...',
      sathiListening: 'साथी ऐकत आहे... बोला',
      startVoice: 'आवाजाने विचारा',
      stopVoice: 'थांबवा',
      quickPrompts: 'महत्त्वाचे प्रश्न पर्याय',
      clearChat: 'चॅट साफ करा',
      exportChat: 'चॅट डाऊनलोड',
      listenVoice: 'ऐका',
    },
    farm: {
      title: 'शेत व्यवस्थापन केंद्र',
      subtitle: 'पीक वाढ टप्पे ट्रॅकिंग, माती परीक्षण आणि नफा अंदाज.',
      registerPlot: 'नवीन शेत नोंदवा',
      soilAnalysis: 'माती आरोग्य व एन-पी-के पोषक मीटर',
      nutriN: 'नायट्रोजन (N)',
      nutriP: 'फॉस्फरस (P)',
      nutriK: 'पोटॅश (K)',
      calcDosage: 'अचूक खत मात्रा कॅल्क्युलेटर',
      lifecycle: 'सक्रिय पीक वाढ टप्पे',
      actionLog: 'शेतातील आगामी कामे',
      estimatedYield: 'अंदाजे निव्वळ नफा',
      netProfit: 'निव्वळ नफा',
      tasksTitle: 'दैनिक शेती कामे',
      addTask: 'नवीन काम जोडा',
      pending: 'बाकी',
      completed: 'पूर्ण',
    },
    market: {
      title: 'कृषी बाजारपेठ आणि बाजार भाव',
      subtitle: 'प्रमाणित खते-बियाणे, ट्रॅक्टर भाडे आणि थेट बाजार भाव.',
      tabMarket: 'खरेदी करा व भाड्याने घ्या',
      tabMandi: 'थेट कृषी बाजार भाव',
      tabSell: 'किसान डायरेक्ट (पीक विका)',
      searchPlaceholder: 'बियाणे, ट्रॅक्टर, सोलर पंप शोधा...',
      all: 'सर्व उत्पादने',
      supplies: 'खते व औषधे',
      rental: 'भाड्याची यंत्रे',
      equipment: 'कृषी अवजारे',
      fastDelivery: 'गावापर्यंत थेट डिलिव्हरी',
      guaranteed: '१००% खात्रीशीर',
      orderNow: 'कार्टमध्ये जोडा',
      postListing: 'आपले पीक विकण्यासाठी नोंदवा',
      liveMandi: 'थेट बाजार भाव',
      perQuintal: '/ क्विंटल',
      priceAlert: 'दर सूचना सेट करा',
    },
    schemes: {
      title: 'सरकारी योजना व अनुदान',
      subtitle: 'केंद्र व राज्य सरकारी कृषी योजना — १ मिनिटात पात्रता तपासा.',
      checkEligibility: 'अनुदान पात्रता चाचणी',
      allSchemes: 'सर्व योजना',
      financial: 'थेट आर्थिक मदत',
      insurance: 'पीक विमा',
      machinery: 'यंत्रसामग्री अनुदान',
      irrigation: 'सोलर व ठिबक सिंचन',
      benefit: 'आर्थिक लाभ',
      documents: 'आवश्यक कागदपत्रे',
      applyNow: 'अधिकृत पोर्टल',
      quizTitle: 'झटपट सरकारी अनुदान कॅल्क्युलेटर',
      quizPrompt: 'आपली जमीन व शेतकरी वर्ग निवडून अनुदान तपासा:',
      landholdingLabel: 'जमीन क्षेत्र (एकर)',
      categoryLabel: 'शेतकरी वर्ग',
      seeEligible: 'पात्र योजना तपासा',
    },
    cart: {
      title: 'तुमची खरेदी कार्ट',
      emptyTitle: 'कार्ट रिकामी आहे',
      emptyDesc: 'बाजारपेठेतून दर्जेदार बियाणे व खते निवडा.',
      subtotal: 'एकूण रक्कम',
      proceedCheckout: 'सुरक्षित चेकआउट करा',
      taxesNotice: 'अनुदान सूट चेकआउटवर लागू होईल',
    },
    checkout: {
      title: 'ऑर्डर पूर्ण करा',
      addressHeading: 'डिलिव्हरी पत्ता (गाव / तालुका)',
      paymentHeading: 'पेमेंट व अनुदान पर्याय',
      placeOrder: 'ऑर्डर निश्चित करा',
      successTitle: 'ऑर्डर यशस्वीपणे नोंदवली! 🌾',
      successDesc: 'तुमचे साहित्य आरक्षित झाले आहे. एसएमएस द्वारे माहिती पाठवली आहे.',
      orderIdLabel: 'ऑर्डर संदर्भ क्रमांक',
      trackingNotice: '४८ तासांत आपल्या ग्रामपंचायतीमध्ये डिलिव्हरी.',
    },
  },
};
