import React from 'react';

export type Language = 'en' | 'hi' | 'te' | 'mr';

export enum View {
  DASHBOARD = 'DASHBOARD',
  MARKETPLACE = 'MARKETPLACE',
  DISEASE_DETECTION = 'DISEASE_DETECTION',
  EXPERT_CHAT = 'EXPERT_CHAT',
  FARM_MANAGEMENT = 'FARM_MANAGEMENT',
  SCHEMES = 'SCHEMES',
  COMMUNITY_CHOPAL = 'COMMUNITY_CHOPAL',
}

export interface Product {
  id: string;
  name: string;
  price: number | string;
  category: 'seeds' | 'fertilizer' | 'tools' | 'machinery' | 'crop' | 'organic' | 'solar';
  image: string;
  seller: string;
  location: string;
  rating: number;
  type: string;
  discount?: string | null;
  description?: string;
  dosage?: string;
  specs?: string[];
  isRentable?: boolean;
  inStock?: boolean;
}

export interface CartItem {
  id: string;
  productId?: string;
  name: string;
  price: number | string;
  image: string;
  type: string;
  quantity?: number;
}

export interface MandiRate {
  id: string;
  commodity: string;
  market: string;
  state: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  trend: 'up' | 'down' | 'stable';
  change: number;
  lastUpdated: string;
  history?: { day: string; price: number }[];
}

export interface FarmerListing {
  id: string;
  farmerName: string;
  commodity: string;
  variety: string;
  quantityQuintals: number;
  expectedPricePerQuintal: number;
  location: string;
  harvestDate: string;
  phone: string;
  photoUrl?: string;
  timestamp: string;
}

export interface WeatherCondition {
  temp: number;
  feelsLike: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  precipitationProb: number;
  uvIndex: number;
  soilTemp: number;
  city: string;
  sprayAdvisory: {
    status: 'IDEAL' | 'MODERATE' | 'HAZARDOUS';
    reason: string;
    action: string;
  };
  forecast: {
    day: string;
    date: string;
    maxTemp: number;
    minTemp: number;
    condition: string;
    rainChance: number;
    icon: string;
  }[];
  history: {
    time: string;
    temp: number;
    humidity: number;
    rain: number;
  }[];
}

export interface CropLifecycle {
  id: number | string;
  name: string;
  variety: string;
  area: string;
  planted: string;
  status: 'Healthy' | 'Warning' | 'Attention' | 'Excellent';
  growth: number; // 0 to 100
  stage: 'Sowing' | 'Germination' | 'Vegetative' | 'Flowering' | 'Maturity' | 'Harvest';
  nextTask: string;
  nextTaskDate: string;
  expectedHarvestDate?: string;
  soilType?: string;
  yieldForecastQuintals?: number;
}

export interface FarmTask {
  id: string;
  cropId?: number | string;
  cropName?: string;
  title: string;
  description: string;
  dueDate: string;
  dueTime?: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  category: 'irrigation' | 'fertilizer' | 'spray' | 'harvest' | 'soil' | 'general';
}

export interface SoilNutrientState {
  nitrogen: number; // % or kg/ha
  phosphorus: number;
  potassium: number;
  ph: number;
  organicCarbon: number;
  moisture: number;
}

export interface FertilizerDosePlan {
  cropName: string;
  areaAcres: number;
  ureaKg: number;
  ureaBags: number; // 45 kg bags
  dapKg: number;
  dapBags: number; // 50 kg bags
  mopKg: number;
  mopBags: number; // 50 kg bags
  zincSulphateKg?: number;
  organicCompostTons: number;
  schedule: {
    stage: string;
    timing: string;
    ureaPercent: number;
    dapPercent: number;
    mopPercent: number;
    instructions: string;
  }[];
}

export interface DiseaseDiagnosis {
  id: string;
  cropName: string;
  diseaseName: string;
  scientificName?: string;
  confidence: number;
  severity: 'Mild' | 'Moderate' | 'Severe' | 'Healthy';
  summary: string;
  symptoms: string[];
  organicTreatment: string[];
  chemicalTreatment: {
    chemicalName: string;
    dosage: string;
    recommendedProduct?: string;
    productId?: string;
    price?: number;
  }[];
  preventionTips: string[];
  imageUrl?: string;
  timestamp: string;
}

export interface Scheme {
  id: string;
  title: string;
  hindiTitle?: string;
  provider: string; // e.g., "Central Govt" or "State Govt"
  description: string;
  benefit: string;
  benefitAmount?: number;
  subsidyPercent?: number;
  deadline?: string;
  category: 'financial' | 'insurance' | 'equipment' | 'irrigation' | 'organic' | 'solar';
  eligibility: string[];
  documentsRequired: string[];
  applicationUrl?: string;
  tollFreeHelpline?: string;
  featured?: boolean;
}

export interface SubsidyEligibilityResult {
  farmerCategory: string;
  landSizeAcres: number;
  eligibleSchemes: Scheme[];
  totalPotentialBenefit: string;
  recommendedNextSteps: string[];
}

export interface ForumComment {
  id: string;
  author: string;
  role: string;
  content: string;
  timestamp: string;
  isExpert?: boolean;
}

export interface ForumPost {
  id: string;
  author: string;
  role: string;
  location: string;
  title: string;
  content: string;
  cropTag: string;
  likes: number;
  userLiked?: boolean;
  comments: ForumComment[];
  time: string;
  image?: string;
  isVerifiedAnswer?: boolean;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  isError?: boolean;
  quickReplies?: string[];
}

export interface FarmerProfile {
  name: string;
  phone: string;
  village: string;
  district: string;
  state: string;
  landholdingAcres: number;
  soilType: string;
  primaryCrops: string[];
  kccNumber?: string;
  preferredLanguage: Language;
}

export interface DeliveryAddress {
  fullName: string;
  phone: string;
  village: string;
  taluk: string;
  district: string;
  state: string;
  pincode: string;
  landmarks?: string;
}

export interface OrderRecord {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  subsidyDiscount: number;
  deliveryFee: number;
  totalAmount: number;
  address: DeliveryAddress;
  paymentMethod: 'KCC' | 'UPI' | 'NET_BANKING' | 'COD';
  status: 'CONFIRMED' | 'DISPATCHED' | 'DELIVERED';
  orderDate: string;
  estimatedDeliveryDate: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}