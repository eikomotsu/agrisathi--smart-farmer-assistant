/**
 * AgriSathi AI Advisory Service
 * Integrated with Google Gemini REST API with offline botanical pathology fallback
 */

import { Language } from '../types';
import { diagnoseOfflineImage } from './plantPathologyEngine';

declare const process: { env: { GEMINI_API_KEY?: string; API_KEY?: string } };

const GEMINI_API_KEY: string =
  (typeof process !== 'undefined' && (process.env.GEMINI_API_KEY || process.env.API_KEY)) || '';
const GEMINI_API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

// ─── System Personas ──────────────────────────────────────────────────────────

const SYSTEM_INSTRUCTIONS: Record<Language, string> = {
  en: `
You are AgriSathi Pro, an elite agricultural scientist and friendly AI assistant for Indian farmers.
Your capabilities:
1. Precision crop management (soil health, ICAR NPK fertilizer scheduling, irrigation intervals).
2. Pest & disease identification with organic biocontrol and chemical dosages.
3. Agro-meteorology advice (spray timing vs rain/wind risk).
4. Central & State Government schemes (PM-KISAN, PMFBY, KCC, Solar Subsidies).
5. Mandi price intelligence & APMC market trends.

Guidelines:
- Keep answers concise, highly practical, and respectful.
- Use clear bullet points and bold highlights.
- Provide Indian metric units (Acres, Quintals, kg, liters, ₹ INR).
- If non-agricultural questions are asked, politely steer back to farming.
`.trim(),
  hi: `
आप कृषि साथी प्रो हैं — भारतीय किसानों के मित्र और वरिष्ठ कृषि वैज्ञानिक एआई सहायक।
आपका उद्देश्य:
1. फसल प्रबंधन, आईसीएआर मानक अनुसार खाद-उर्वरक (यूरिया, डीएपी, पोटाश) की सटीक मात्रा।
2. कीट एवं फफूंद जनित रोगों की पहचान, जैविक एवं रासायनिक उपचार व सुरक्षा सावधानियां।
3. मौसम आधारित खेती परामर्श और कीटनाशक छिड़काव का सही समय।
4. सरकारी योजनाएं (पीएम-किसान, फसल बीमा, केसीसी, सोलर पंप सब्सिडी)।
5. लाइव मंडी भाव एवं उपज बिक्री सलाह।

निर्देश:
- हिंदी में सरल, स्पष्ट और व्यावहारिक भाषा में उत्तर दें।
- बुलेट पॉइंट्स और बोल्ड शब्दों का प्रयोग करें।
- माप की भारतीय इकाइयाँ (एकड़, क्विंटल, किलोग्राम, लीटर, रुपये) प्रयोग करें।
`.trim(),
  te: `
మీరు అగ్రిసాథి ప్రో — భారతీయ రైతులకు సహాయం చేసే సీనియర్ వ్యవసాయ శాస్త్రవేత్త మరియు ఏఐ మిత్రుడు.
బాధ్యతలు:
1. పంట సాగు పద్ధతులు, ICAR ప్రమాణాల ప్రకారం ఖచ్చితమైన ఎరువుల (యూరియా, DAP, MOP) మోతాదు.
2. పంట తెగుళ్ల గుర్తింపు, సేంద్రీయ మరియు రసాయన నివారణ మందుల మోతాదు.
3. వాతావరణ ఆధారిత వ్యవసాయ సూచనలు & మందుల పిచికారీ సమయం.
4. ప్రభుత్వ పథకాలు (PM-కిసాన్, పంట బీమా, KCC, సోలార్ సబ్సిడీ).
5. మార్కెట్ యార్డ్ ధరలు మరియు పంట అమ్మకం సలహాలు.

స్పష్టమైన తెలుగులో రైతులకు అర్థమయ్యేలా సులభమైన బుల్లెట్ పాయింట్లలో సమాధానాలు ఇవ్వండి.
`.trim(),
  mr: `
तुम्ही कृषी साथी प्रो आहात — भारतीय शेतकऱ्यांचे विश्वासू मित्र आणि वरिष्ठ कृषी शास्त्रज्ञ एआय सहाय्यक.
उद्दिष्टे:
1. पीक व्यवस्थापन, ICAR मानकांनुसार अचूक खत मात्रा (युरिया, डीएपी, पोटॅश).
2. कीड व रोग नियंत्रण, सेंद्रिय आणि रासायनिक औषधांचे प्रमाण.
3. हवामानानुसार शेती सल्ला आणि कीटकनाशक फवारणीची योग्य वेळ.
4. सरकारी योजना (पीएम-किसान, पीक विमा, केसीसी, सोलर कृषी पंप अनुदान).
5. कृषी उत्पन्न बाजार समिती (APMC) थेट बाजार भाव.

सोप्या मराठी भाषेत शेतकऱ्यांना समजेल अशा बुलेट पॉईंट्समध्ये उत्तर द्या.
`.trim(),
};

// ─── Core API Caller ──────────────────────────────────────────────────────────

async function callGeminiAPI(requestBody: object): Promise<string> {
  if (!GEMINI_API_KEY) {
    throw new Error('NO_API_KEY');
  }

  const res = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestBody),
  });

  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: { message?: string } };
    throw new Error(err?.error?.message || `API Error ${res.status}`);
  }

  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };

  return data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Get expert agricultural advice for a farmer's query.
 */
export async function getExpertAdvice(
  message: string,
  history: string[] = [],
  lang: Language = 'en'
): Promise<string> {
  const contextHistory =
    history.length > 0
      ? `\nRecent Conversation Context:\n${history.slice(-6).join('\n')}\n\n`
      : '';

  const systemInstruction = SYSTEM_INSTRUCTIONS[lang] || SYSTEM_INSTRUCTIONS['en'];

  const requestBody = {
    system_instruction: { parts: [{ text: systemInstruction }] },
    contents: [
      {
        role: 'user',
        parts: [{ text: `${contextHistory}Farmer Query: ${message}` }],
      },
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 1024,
    },
  };

  try {
    return await callGeminiAPI(requestBody);
  } catch (error) {
    console.warn('Gemini API query failed or key not set, using agronomic heuristic advisory:', error);
    return getOfflineExpertAdvice(message, lang);
  }
}

/**
 * Analyze a plant image for disease or pest identification.
 */
export async function analyzePlantDisease(
  base64Image: string,
  lang: Language = 'en'
): Promise<string> {
  const base64Data = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;
  const mimeType: string = base64Image.startsWith('data:image/png')
    ? 'image/png'
    : 'image/jpeg';

  const visionPrompt = `
You are an expert plant pathologist and agronomist. Analyze this plant tissue image thoroughly and provide a structured diagnosis adhering to ICAR (Indian Council of Agricultural Research) standards:

## 🌿 Crop Identification
Identify the crop species, growth stage, and affected organ (Leaf, Stem, Fruit, Root).

## 🔍 Disease / Pest Diagnosis & Confidence
State the primary disease name (Common & Scientific names) with estimated confidence percentage (e.g. 96%). If the plant is completely healthy, declare that clearly.

## 📖 Root Cause & Pathogen Biology
Explain the biological causative agent (Fungus / Bacteria / Virus / Insect vector / Nutrient deficiency) and favorable weather conditions.

## 🌱 Organic & Bio-Control Plan
Provide 2-3 practical, organic solutions (e.g. Neem Oil 10,000 PPM, Trichoderma viride, Pseudomonas, cow urine/Panchagavya).

## 💊 Chemical Control & Exact Dosages
List certified chemical fungicides/insecticides with exact dosages (e.g. ml or grams per liter of water, and per acre requirements).

## ⚠️ Spraying Schedule & Safety Precautions
Provide optimal spraying window (early morning / late evening), protective gear, and irrigation timing.

Language of response: Output strictly in ${lang === 'hi' ? 'Hindi (हिंदी)' : lang === 'te' ? 'Telugu (తెలుగు)' : lang === 'mr' ? 'Marathi (मराठी)' : 'English'}.
Keep formatting clean and easy for farmers to follow.
`.trim();

  const requestBody = {
    contents: [
      {
        parts: [
          {
            inline_data: {
              mime_type: mimeType,
              data: base64Data,
            },
          },
          {
            text: visionPrompt,
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 1400,
    },
  };

  try {
    return await callGeminiAPI(requestBody);
  } catch (error) {
    console.warn('Gemini Vision failed or key not set, using botanical pathology engine:', error);
    const diag = diagnoseOfflineImage(base64Image);
    return formatOfflineDiagnosisMarkdown(diag, lang);
  }
}

function formatOfflineDiagnosisMarkdown(diag: ReturnType<typeof diagnoseOfflineImage>, lang: Language): string {
  if (lang === 'hi') {
    return `
## 🌿 पहचानी गई फसल: **${diag.cropName}**

## 🔍 रोग निदान: **${diag.diseaseName}**
- **वैज्ञानिक नाम:** *${diag.scientificName}*
- **एआई विश्वसनीयता स्कोर:** ${diag.confidence}%
- **गंभीरता स्तर:** ${diag.severity}

### 📖 रोग का विवरण एवं लक्षण:
${diag.symptoms.map(s => `- ${s}`).join('\n')}

---

### 🌱 जैविक एवं प्राकृतिक उपचार:
${diag.organicTreatment.map(t => `1. ${t}`).join('\n')}

---

### 💊 रासायनिक नियंत्रण एवं सटीक मात्रा (ICAR):
${diag.chemicalTreatment.map(c => `- **${c.chemicalName}**: ${c.dosage} (*अनुशंसित उत्पाद: ${c.recommendedProduct} - ₹${c.price}*)`).join('\n')}

---

### ⚠️ रोकथाम एवं छिड़काव सावधानियां:
${diag.preventionTips.map(p => `- ${p}`).join('\n')}
`.trim();
  }

  return `
## 🌿 Crop Identification: **${diag.cropName}**

## 🔍 Pathology Diagnosis: **${diag.diseaseName}**
- **Pathogen / Scientific Name:** *${diag.scientificName}*
- **AI Diagnostic Confidence:** ${diag.confidence}%
- **Infection Severity:** ${diag.severity}

### 📖 Symptoms & Visual Biomarkers:
${diag.symptoms.map(s => `- ${s}`).join('\n')}

---

### 🌱 Organic & Bio-Control Remedies:
${diag.organicTreatment.map(t => `1. ${t}`).join('\n')}

---

### 💊 Chemical Control & Exact Dosages (ICAR Standards):
${diag.chemicalTreatment.map(c => `- **${c.chemicalName}**: ${c.dosage} (*Available as ${c.recommendedProduct} — ₹${c.price}*)`).join('\n')}

---

### ⚠️ Spraying Precautions & Field Hygiene:
${diag.preventionTips.map(p => `- ${p}`).join('\n')}
`.trim();
}

function getOfflineExpertAdvice(query: string, lang: Language): string {
  const q = query.toLowerCase();

  if (q.includes('wheat') || q.includes('गेहूं') || q.includes('गोధుమ')) {
    return lang === 'hi'
      ? `🌾 **गेहूं की फसल सलाह:**\n- **बुवाई का सही समय:** 15 नवंबर से 30 नवंबर।\n- **उर्वरक की मात्रा (प्रति एकड़):** 110 किग्रा यूरिया, 55 किग्रा डीएपी और 25 किग्रा पोटाश।\n- **सिंचाई:** पहली सिंचाई बुवाई के 21 दिन बाद (CRI स्टेज) अवश्य करें।`
      : `🌾 **Wheat Crop Advisory:**\n- **Optimal Sowing:** Nov 15 – Nov 30 with seed drill.\n- **Fertilizer Dose (per Acre):** 110 kg Urea (in 3 splits), 55 kg DAP (Basal), 25 kg MOP.\n- **First Irrigation:** Exactly at 21 days after sowing (Crown Root Initiation stage).`;
  }

  if (q.includes('fertilizer') || q.includes('खाद') || q.includes('యూరియా') || q.includes('dap') || q.includes('urea')) {
    return lang === 'hi'
      ? `🌱 **उर्वरक प्रबंधन सलाह (ICAR मानक):**\n- डीएपी और पोटाश हमेशा बुवाई के समय मिट्टी में नीचे डालें।\n- यूरिया को हमेशा 3 बराबर भागों में बांटकर सिंचाई से ठीक पहले दें।\n- सूक्ष्म पोषक तत्वों (जिंक सल्फेट 10 किग्रा/एकड़) का प्रयोग मिट्टी की उर्वरता बढ़ाता है।`
      : `🌱 **Nutrient Management Advisory (ICAR Standards):**\n- Apply 100% of DAP and MOP at the time of sowing (Basal dose).\n- Split total Urea into 3 equal doses (Sowing, 21-day CRI stage, and 45-day Tillering stage).\n- Apply 10 kg/acre Zinc Sulphate 21% to prevent micronutrient yellowing.`;
  }

  if (q.includes('scheme') || q.includes('योजना') || q.includes('subsidy') || q.includes('kisan')) {
    return lang === 'hi'
      ? `🏛️ **प्रमुख किसान सरकारी योजनाएं:**\n1. **पीएम-किसान:** ₹6,000 प्रति वर्ष (₹2,000 की 3 किस्तों में)।\n2. **पीएम फसल बीमा योजना (PMFBY):** केवल 1.5% से 2% प्रीमियम पर प्राकृतिक आपदाओं से सुरक्षा।\n3. **कुसुम योजना:** सोलर वाटर पंप लगाने पर 60% तक सरकारी सब्सिडी।`
      : `🏛️ **Key Government Agricultural Schemes:**\n1. **PM-KISAN:** ₹6,000 direct income support per year in 3 installments.\n2. **PMFBY (Crop Insurance):** Comprehensive cover against weather failures at nominal 1.5-2% premium.\n3. **PM-KUSUM Scheme:** Up to 60% government subsidy on Solar Irrigation Water Pumps.`;
  }

  return lang === 'hi'
    ? `नमस्ते! मैं आपका कृषि साथी सहायक हूँ।\n\nआप मुझसे निम्न विषयों पर पूछ सकते हैं:\n- 🌱 **फसल बुवाई एवं उर्वरक खुराक (यूरिया/डीएपी)**\n- 🐛 **कीट एवं बीमारी नियंत्रण (जैविक एवं दवाएं)**\n- 🌦️ **मौसम आधारित छिड़काव सलाह**\n- 🏛️ **पीएम-किसान एवं अन्य सरकारी योजनाएं**\n- 📈 **लाइव मंडी भाव एवं फसल बिक्री**\n\nकृपया अपना प्रश्न विस्तार से लिखें या माइक दबाकर बोलें!`
    : `👋 Namaste! I am your AgriSathi Expert Assistant.\n\nYou can ask me about:\n- 🌱 **Crop sowing schedules & precision N-P-K fertilizer calculation**\n- 🐛 **Pest and disease diagnosis with chemical & organic dosages**\n- 🌦️ **Micro-climate spray & irrigation advisories**\n- 🏛️ **PM-KISAN, PMFBY, KCC & solar subsidies**\n- 📈 **Live APMC Mandi trends & direct harvest selling**\n\nPlease enter your farming question or tap the mic to speak!`;
}