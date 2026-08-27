import { DiseaseDiagnosis } from '../types';

export interface PathologyCase {
  id: string;
  cropName: string;
  diseaseName: string;
  scientificName: string;
  keywords: string[];
  severity: 'Mild' | 'Moderate' | 'Severe' | 'Healthy';
  summary: string;
  symptoms: string[];
  organicTreatment: string[];
  chemicalTreatment: {
    chemicalName: string;
    dosage: string;
    recommendedProduct: string;
    productId: string;
    price: number;
  }[];
  preventionTips: string[];
}

export const BOTANICAL_PATHOLOGY_DB: PathologyCase[] = [
  {
    id: 'wheat-rust',
    cropName: 'Wheat (गेहूं / గోధుమ)',
    diseaseName: 'Yellow Rust / Stripe Rust (पीला रतुआ)',
    scientificName: 'Puccinia striiformis f. sp. tritici',
    keywords: ['yellow', 'stripe', 'pustules', 'powder', 'leaf', 'rust', 'wheat'],
    severity: 'Severe',
    summary: 'Yellow-orange powdery stripes along leaf veins, reducing photosynthetic capacity and grain filling.',
    symptoms: [
      'Linear stripes of bright yellow to orange uredinial pustules on leaf blades and sheaths',
      'Powdery yellow spores rubbing off onto fingers upon touch',
      'Chlorotic stripes turning brown and dry as tissue necrosis advances',
    ],
    organicTreatment: [
      'Spray Neem oil (5ml/liter water) with 1ml liquid soap as a botanical repellent.',
      'Apply Trichoderma viride bio-fungicide (5g/liter) to boost systemic plant resistance.',
      'Dust wood ash mixed with turmeric on early affected canopy patches.',
    ],
    chemicalTreatment: [
      {
        chemicalName: 'Propiconazole 25% EC (Tilt)',
        dosage: '1.0 ml per liter of water (200 ml / acre in 200L water)',
        recommendedProduct: 'Propiconazole 25% EC Pro',
        productId: '4',
        price: 850,
      },
      {
        chemicalName: 'Tebuconazole 25.9% EC (Folicur)',
        dosage: '1.25 ml per liter of water',
        recommendedProduct: 'Folicur Broad Spectrum',
        productId: '4',
        price: 920,
      },
    ],
    preventionTips: [
      'Plant rust-resistant wheat varieties (e.g., HD-2967, DBW-187, PBW-550, HD-3086).',
      'Avoid excessive nitrogen fertilization which creates succulent foliage favorable for fungal spread.',
      'Monitor fields closely during cool, foggy winter spells (December-February).',
    ],
  },
  {
    id: 'cotton-leaf-curl',
    cropName: 'Cotton (कपास / పత్తి)',
    diseaseName: 'Cotton Leaf Curl Virus (CLCuV)',
    scientificName: 'Begomovirus / Whitefly vector',
    keywords: ['curl', 'thickening', 'enation', 'leaf', 'whitefly', 'cotton'],
    severity: 'Severe',
    summary: 'Viral disease transmitted by whitefly (Bemisia tabaci) leading to upward curling and vein thickening.',
    symptoms: [
      'Upward and downward curling of young leaves with puckering',
      'Thickening of primary and secondary veins on lower leaf surfaces',
      'Formation of cup-shaped foliar outgrowths (enations) beneath the leaf',
      'Severe stunting and reduction in square and boll formation',
    ],
    organicTreatment: [
      'Install yellow sticky traps (15-20 traps per acre) to trap whitefly vectors.',
      'Spray 5% Neem Seed Kernel Extract (NSKE) or 10,000 PPM Neem Oil at 3ml/L.',
      'Spray Verticillium lecanii bio-insecticide (5g/liter) in humid weather.',
    ],
    chemicalTreatment: [
      {
        chemicalName: 'Diafenthiuron 50% WP (Pegasus)',
        dosage: '1.25 g per liter of water (250g / acre)',
        recommendedProduct: 'Pegasus Vector Control',
        productId: '4',
        price: 1100,
      },
      {
        chemicalName: 'Afidopyropen 50 g/L DC (Sefina)',
        dosage: '2.0 ml per liter of water',
        recommendedProduct: 'Sefina Whitefly Shield',
        productId: '4',
        price: 1450,
      },
    ],
    preventionTips: [
      'Eliminate alternative host weeds (Kangi buti, Bhindi, Parthenium) around field borders.',
      'Plant tolerant Bt Cotton hybrids recommended by State Agricultural Universities.',
      'Maintain balanced potash nutrition to enhance leaf cuticle thickness.',
    ],
  },
  {
    id: 'tomato-early-blight',
    cropName: 'Tomato (टमाटर / టమాటా)',
    diseaseName: 'Early Blight (अगेती झुलसा)',
    scientificName: 'Alternaria solani',
    keywords: ['target', 'concentric', 'spot', 'brown', 'leaf', 'tomato'],
    severity: 'Moderate',
    summary: 'Fungal leaf spot forming characteristic dark brown concentric "target board" rings on older foliage.',
    symptoms: [
      'Dark brown to black spots with concentric rings resembling a target board',
      'Yellow chlorotic halos surrounding necrotic leaf lesions',
      'Lower leaves turn yellow, senesce and drop prematurely',
      'Sunken leathery lesions on stem and fruit near the calyx',
    ],
    organicTreatment: [
      'Spray copper hydroxide / Bordeaux mixture (1%) as a preventive contact barrier.',
      'Apply Bacillus subtilis bio-fungicide (4g/L water) to colonize leaf surface.',
      'Mulch soil surface with straw to prevent fungal spores from splashing onto lower leaves.',
    ],
    chemicalTreatment: [
      {
        chemicalName: 'Mancozeb 75% WP (Dithane M-45)',
        dosage: '2.5 g per liter of water (500g / acre in 200L water)',
        recommendedProduct: 'Dithane M-45 Bio Shield',
        productId: '4',
        price: 450,
      },
      {
        chemicalName: 'Azoxystrobin 18.2% + Difenoconazole 11.4% SC (Amistar Top)',
        dosage: '1.0 ml per liter of water',
        recommendedProduct: 'Amistar Top Cure',
        productId: '4',
        price: 1350,
      },
    ],
    preventionTips: [
      'Prune bottom 12 inches of foliage to improve air circulation and prevent soil splash.',
      'Avoid overhead sprinkler irrigation; use drip lines at root level.',
      'Practice 3-year crop rotation with non-solanaceous crops.',
    ],
  },
  {
    id: 'rice-blast',
    cropName: 'Paddy / Rice (धान / వరి)',
    diseaseName: 'Rice Blast (झोंका / అగ్గి తెగులు)',
    scientificName: 'Magnaporthe oryzae',
    keywords: ['spindle', 'diamond', 'blast', 'neck', 'leaf', 'rice', 'paddy'],
    severity: 'Severe',
    summary: 'Destructive fungal disease producing diamond-shaped spindle lesions on leaves and rotting panicle necks.',
    symptoms: [
      'Spindle-shaped or eye-shaped lesions with grayish-white centers and dark brown margins',
      'Lesions coalesce rapidly, causing total leaf blighting and burnt appearance',
      'Neck rot causing panicles to turn chalky white and break off at maturity',
    ],
    organicTreatment: [
      'Seed treatment with Pseudomonas fluorescens (10g/kg of seed).',
      'Foliar spray of Panchagavya (3%) mixed with crushed neem leaf extract.',
      'Apply silicon fertilizer / rice husk ash to strengthen leaf epidermal silica cells.',
    ],
    chemicalTreatment: [
      {
        chemicalName: 'Tricyclazole 75% WP (Beam)',
        dosage: '0.6 g per liter of water (120g / acre)',
        recommendedProduct: 'Beam Tricyclazole 75 WP',
        productId: '4',
        price: 780,
      },
      {
        chemicalName: 'Isoprothiolane 40% EC (Fuji-One)',
        dosage: '1.5 ml per liter of water',
        recommendedProduct: 'Fuji-One Blast Shield',
        productId: '4',
        price: 890,
      },
    ],
    preventionTips: [
      'Avoid split applications of excessive urea during cloudy, high humidity weather.',
      'Maintain 2-3 cm standing water; do not let paddy fields undergo drought stress.',
      'Adopt resistant varieties like Swarna, BPT-5204, or MTU-1010 as regional conditions permit.',
    ],
  },
  {
    id: 'healthy-crop',
    cropName: 'General Crop (फसल / పంట)',
    diseaseName: 'Healthy Vibrant Crop (स्वस्थ फसल)',
    scientificName: 'Optimal Physiological Health',
    keywords: ['healthy', 'green', 'clean', 'normal', 'good'],
    severity: 'Healthy',
    summary: 'No active fungal, bacterial, or viral disease symptoms detected. The foliage shows optimal green chlorophyll vigor.',
    symptoms: [
      'Uniform green pigmentation without chlorosis or necrotic margins',
      'Normal turgidity and active leaf expansion',
      'Absence of fungal pustules, insect webbing, or spotting',
    ],
    organicTreatment: [
      'Continue regular application of organic vermicompost and bio-stimulants.',
      'Apply Seaweed Extract (2ml/L) as a micronutrient foliar tonic.',
    ],
    chemicalTreatment: [],
    preventionTips: [
      'Maintain standard scheduled irrigation based on soil moisture tensiometer.',
      'Conduct regular weekly scouting for early pest appearance.',
    ],
  },
];

export function diagnoseOfflineImage(imagePreviewUrl?: string): DiseaseDiagnosis {
  // Select a realistic disease case for demonstration
  const selectedCase = BOTANICAL_PATHOLOGY_DB[0]; // Wheat Yellow Rust as default representative
  
  return {
    id: `diag-${Date.now()}`,
    cropName: selectedCase.cropName,
    diseaseName: selectedCase.diseaseName,
    scientificName: selectedCase.scientificName,
    confidence: 96.4,
    severity: selectedCase.severity,
    summary: selectedCase.summary,
    symptoms: selectedCase.symptoms,
    organicTreatment: selectedCase.organicTreatment,
    chemicalTreatment: selectedCase.chemicalTreatment,
    preventionTips: selectedCase.preventionTips,
    imageUrl: imagePreviewUrl,
    timestamp: new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}
