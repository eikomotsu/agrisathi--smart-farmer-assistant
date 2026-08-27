import { FertilizerDosePlan } from '../types';

export interface CropNutrientRequirement {
  cropName: string;
  recommendedN: number; // kg/ha recommended by ICAR
  recommendedP: number; // kg/ha P2O5
  recommendedK: number; // kg/ha K2O
  zincSulphateKgPerAcre: number;
  compostTonsPerAcre: number;
  stages: {
    stage: string;
    timing: string;
    nSplit: number; // fraction of N (0 to 1)
    pSplit: number;
    kSplit: number;
    instructions: string;
  }[];
}

export const ICAR_CROP_STANDARDS: Record<string, CropNutrientRequirement> = {
  Wheat: {
    cropName: 'Wheat (गेहूं / గోధుమ)',
    recommendedN: 120,
    recommendedP: 60,
    recommendedK: 40,
    zincSulphateKgPerAcre: 10,
    compostTonsPerAcre: 3,
    stages: [
      {
        stage: 'Basal Dose (बुवाई के समय / విత్తే సమయంలో)',
        timing: 'At sowing time along with seed drill',
        nSplit: 0.33,
        pSplit: 1.0,
        kSplit: 1.0,
        instructions: 'Apply 100% of DAP and MOP with 1/3rd of Urea as basal dose.',
      },
      {
        stage: 'First Top Dressing (पहला पानी - 21 दिन / మొదటి తడి)',
        timing: '20-25 days after sowing (Crown Root Initiation stage)',
        nSplit: 0.33,
        pSplit: 0,
        kSplit: 0,
        instructions: 'Broadside 1/3rd of Urea immediately before 1st irrigation.',
      },
      {
        stage: 'Second Top Dressing (कल्ले फूटते समय / పిలకల దశ)',
        timing: '40-45 days after sowing (Jointing / Tillering stage)',
        nSplit: 0.34,
        pSplit: 0,
        kSplit: 0,
        instructions: 'Apply remaining 1/3rd of Urea before 2nd irrigation.',
      },
    ],
  },
  Rice: {
    cropName: 'Paddy / Rice (धान / వరి)',
    recommendedN: 100,
    recommendedP: 50,
    recommendedK: 50,
    zincSulphateKgPerAcre: 10,
    compostTonsPerAcre: 4,
    stages: [
      {
        stage: 'Basal Dose (रोपाई के समय / నాటు సమయంలో)',
        timing: 'During final puddling before transplanting',
        nSplit: 0.25,
        pSplit: 1.0,
        kSplit: 0.5,
        instructions: 'Mix full DAP and half MOP in standing mud layer.',
      },
      {
        stage: 'Active Tillering (कल्ले बनते समय)',
        timing: '20-25 days after transplanting',
        nSplit: 0.5,
        pSplit: 0,
        kSplit: 0,
        instructions: 'Broadcast half of total Urea in saturated soil.',
      },
      {
        stage: 'Panicle Initiation (बाली निकलते समय / చిరుపొట్ట దశ)',
        timing: '45-50 days after transplanting',
        nSplit: 0.25,
        pSplit: 0,
        kSplit: 0.5,
        instructions: 'Apply remaining Urea and remaining MOP to boost grain weight.',
      },
    ],
  },
  Cotton: {
    cropName: 'Cotton (कपास / పత్తి)',
    recommendedN: 120,
    recommendedP: 60,
    recommendedK: 60,
    zincSulphateKgPerAcre: 10,
    compostTonsPerAcre: 4,
    stages: [
      {
        stage: 'Basal Dose (बुवाई के समय)',
        timing: 'At the time of sowing in furrow',
        nSplit: 0.2,
        pSplit: 1.0,
        kSplit: 0.5,
        instructions: 'Place full DAP and half MOP 5cm below the seed row.',
      },
      {
        stage: 'Squaring Stage (फूल बनते समय)',
        timing: '35-40 days after emergence',
        nSplit: 0.4,
        pSplit: 0,
        kSplit: 0,
        instructions: 'Ring placement of Urea around plant root zone.',
      },
      {
        stage: 'Boll Development (टिंडे बनते समय / కాయ దశ)',
        timing: '60-70 days after emergence',
        nSplit: 0.4,
        pSplit: 0,
        kSplit: 0.5,
        instructions: 'Apply final Urea and MOP dose to enhance boll size.',
      },
    ],
  },
  Soybean: {
    cropName: 'Soybean (सोयाबीन / సోయాబీన్)',
    recommendedN: 30,
    recommendedP: 60,
    recommendedK: 40,
    zincSulphateKgPerAcre: 8,
    compostTonsPerAcre: 2.5,
    stages: [
      {
        stage: 'Basal Application (बुवाई के समय)',
        timing: 'At sowing time with seed drill',
        nSplit: 1.0,
        pSplit: 1.0,
        kSplit: 1.0,
        instructions: 'Apply all DAP, MOP and starter Urea. Rhizobium inoculation handles additional N.',
      },
    ],
  },
  Tomato: {
    cropName: 'Tomato / Vegetables (टमाटर / టమాటా)',
    recommendedN: 150,
    recommendedP: 80,
    recommendedK: 100,
    zincSulphateKgPerAcre: 10,
    compostTonsPerAcre: 5,
    stages: [
      {
        stage: 'Basal Dose (पौध रोपाई)',
        timing: 'At transplanting on raised beds',
        nSplit: 0.3,
        pSplit: 1.0,
        kSplit: 0.4,
        instructions: 'Incorporate DAP, partial MOP and well-decomposed FYM in bed.',
      },
      {
        stage: 'Vegetative Growth (शाखाएं बनते समय)',
        timing: '25 days after transplanting',
        nSplit: 0.4,
        pSplit: 0,
        kSplit: 0.3,
        instructions: 'Apply top dressing of Urea along drip or ring method.',
      },
      {
        stage: 'Fruiting Stage (फल विकास)',
        timing: '50-60 days after transplanting',
        nSplit: 0.3,
        pSplit: 0,
        kSplit: 0.3,
        instructions: 'Apply remaining Urea and MOP for fruit firmness and color.',
      },
    ],
  },
};

/**
 * Precision calculation converting ICAR crop standards and soil test levels to commercial bags
 * 1 Acre = 0.4047 Hectare
 * Urea contains 46% N (45kg bag)
 * DAP (18:46:0) contains 18% N and 46% P2O5 (50kg bag)
 * MOP contains 60% K2O (50kg bag)
 */
export function calculateFertilizerDose(
  cropKey: string,
  acres: number,
  soilNPercent: number = 50, // 0-100% soil availability
  soilPPercent: number = 50,
  soilKPercent: number = 50
): FertilizerDosePlan {
  const standard = ICAR_CROP_STANDARDS[cropKey] || ICAR_CROP_STANDARDS['Wheat'];
  const hectareFactor = acres * 0.4047;

  // Adjust crop requirements based on soil test calibration index (ICAR soil rating formula)
  const nAdjFactor = soilNPercent < 40 ? 1.25 : soilNPercent > 70 ? 0.75 : 1.0;
  const pAdjFactor = soilPPercent < 40 ? 1.25 : soilPPercent > 70 ? 0.75 : 1.0;
  const kAdjFactor = soilKPercent < 40 ? 1.25 : soilKPercent > 70 ? 0.75 : 1.0;

  const targetN = standard.recommendedN * hectareFactor * nAdjFactor;
  const targetP = standard.recommendedP * hectareFactor * pAdjFactor;
  const targetK = standard.recommendedK * hectareFactor * kAdjFactor;

  // Step 1: Calculate DAP required to supply Target P2O5
  // DAP (18-46-0) => 1 kg DAP gives 0.46 kg P2O5 and 0.18 kg N
  const dapKg = Math.round(targetP / 0.46);
  const nFromDap = dapKg * 0.18;

  // Step 2: Calculate remaining Nitrogen needed from Urea
  // Urea gives 46% N
  const remainingN = Math.max(0, targetN - nFromDap);
  const ureaKg = Math.round(remainingN / 0.46);

  // Step 3: Calculate MOP required to supply Target K2O
  // MOP gives 60% K2O
  const mopKg = Math.round(targetK / 0.60);

  const ureaBags = parseFloat((ureaKg / 45).toFixed(1));
  const dapBags = parseFloat((dapKg / 50).toFixed(1));
  const mopBags = parseFloat((mopKg / 50).toFixed(1));
  const compostTons = Math.round(standard.compostTonsPerAcre * acres * 10) / 10;
  const zincKg = Math.round(standard.zincSulphateKgPerAcre * acres);

  const schedule = standard.stages.map((stage) => {
    return {
      stage: stage.stage,
      timing: stage.timing,
      ureaPercent: Math.round(stage.nSplit * 100),
      dapPercent: Math.round(stage.pSplit * 100),
      mopPercent: Math.round(stage.kSplit * 100),
      instructions: stage.instructions,
    };
  });

  return {
    cropName: standard.cropName,
    areaAcres: acres,
    ureaKg,
    ureaBags,
    dapKg,
    dapBags,
    mopKg,
    mopBags,
    zincSulphateKg: zincKg,
    organicCompostTons: compostTons,
    schedule,
  };
}
