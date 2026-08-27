import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, ExternalLink, HelpCircle, FileCheck, PhoneCall, ShieldCheck, Sparkles, Filter, X } from 'lucide-react';
import { Scheme, Language, SubsidyEligibilityResult } from '../types';
import { translations } from '../services/i18n';

interface SchemesProps {
  onBack: () => void;
  lang?: Language;
  onShowToast?: (msg: string) => void;
}

const GOVERNMENT_SCHEMES: Scheme[] = [
  {
    id: '1',
    title: 'PM Kisan Samman Nidhi (पीएम-किसान)',
    hindiTitle: 'प्रधानमंत्री किसान सम्मान निधि योजना',
    provider: 'Central Govt (Ministry of Agriculture)',
    category: 'financial',
    description: 'Direct income support of ₹6,000 per year transferred in three equal 4-monthly installments of ₹2,000 directly into Aadhaar-linked bank accounts of all landholder farmer families.',
    benefit: '₹6,000 / year (Direct Benefit Transfer)',
    benefitAmount: 6000,
    eligibility: ['All landholding farmer families with cultivable land', 'Aadhaar linked bank account and eKYC completed', 'Non-institutional landholders'],
    documentsRequired: ['Aadhaar Card', 'Land Ownership Records (7/12, Khatauni)', 'Bank Account Passbook / IFSC Code', 'Active Mobile Number'],
    applicationUrl: 'https://pmkisan.gov.in',
    tollFreeHelpline: '155261 / 1800-115-526',
    featured: true,
  },
  {
    id: '2',
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    hindiTitle: 'प्रधानमंत्री फसल बीमा योजना',
    provider: 'Central Govt & General Insurance Co-ops',
    category: 'insurance',
    description: 'Comprehensive yield insurance coverage against unavoidable natural risks (drought, flood, unseasonal rain, pests) with lowest uniform farmer premium: 2% for Kharif, 1.5% for Rabi crops.',
    benefit: 'Full Crop Insurance (Up to ₹50,000/acre)',
    subsidyPercent: 85,
    deadline: '31st Dec for Rabi Season',
    eligibility: ['All farmers including sharecroppers and tenant farmers growing notified crops in notified areas'],
    documentsRequired: ['Land Sowing Certificate / Patta', 'Aadhaar Card', 'Bank Passbook', 'Land Possession Certificate (LPC)'],
    applicationUrl: 'https://pmfby.gov.in',
    tollFreeHelpline: '1800-180-1551',
    featured: true,
  },
  {
    id: '3',
    title: 'Sub-Mission on Agricultural Mechanization (SMAM)',
    hindiTitle: 'कृषि यंत्रीकरण उप-मिशन (ट्रैक्टर एवं कृषि यंत्र)',
    provider: 'Central & State Agriculture Depts',
    category: 'equipment',
    description: 'Subsidies ranging from 40% to 50% on purchasing tractors, rotavators, power tillers, seed drills, and establishment of Custom Hiring Centers (CHC) at village level.',
    benefit: '40% to 50% Machinery Subsidy (Up to ₹2.5 Lakh)',
    subsidyPercent: 50,
    eligibility: ['Small and marginal farmers, SC/ST, and women farmers given 50% priority subsidy'],
    documentsRequired: ['Aadhaar Card', 'Land 7/12 Extract', 'Caste Certificate (if applicable)', 'Bank Quotation of Machinery'],
    applicationUrl: 'https://agrimachinery.nic.in',
    featured: true,
  },
  {
    id: '4',
    title: 'Pradhan Mantri Krishi Sinchayee Yojana (Per Drop More Crop)',
    hindiTitle: 'प्रधानमंत्री कृषि सिंचाई योजना (ड्रिप एवं फव्वारा)',
    provider: 'Dept of Water Resources & Agriculture',
    category: 'irrigation',
    description: 'Financial assistance of up to 55% for small/marginal farmers and 45% for other farmers for installing micro-irrigation systems (Drip and Sprinkler) saving 50% water.',
    benefit: 'Up to 55% Subsidy on Drip/Sprinkler',
    subsidyPercent: 55,
    eligibility: ['Farmers possessing cultivable land with accessible water source (well/borewell/canal)'],
    documentsRequired: ['Land Ownership Proof', 'Electricity Bill / Water Source Proof', 'Aadhaar & Bank Details'],
    applicationUrl: 'https://pmksy.gov.in',
  },
  {
    id: '5',
    title: 'Kisan Credit Card (KCC) Scheme',
    hindiTitle: 'किसान क्रेडिट कार्ड (केसीसी ऋण)',
    provider: 'NABARD & Public Sector Banks',
    category: 'financial',
    description: 'Subsidized short-term crop loans up to ₹3 Lakh at an effective 4% interest rate (with 3% prompt repayment incentive) without collateral for loans up to ₹1.6 Lakh.',
    benefit: 'Subsidized Loan @ 4% Interest',
    benefitAmount: 300000,
    eligibility: ['Individual farmers, joint borrowers, tenant farmers, self-help groups'],
    documentsRequired: ['Application Form', 'Land Records / Crop Cultivation Proof', 'Aadhaar & PAN Card'],
    applicationUrl: 'https://myscheme.gov.in/schemes/kcc',
  },
  {
    id: '6',
    title: 'PM-KUSUM Solar Agriculture Pump Scheme',
    hindiTitle: 'प्रधानमंत्री कुसुम सोलर पंप योजना',
    provider: 'Ministry of New and Renewable Energy',
    category: 'solar',
    description: 'Provides 60% combined subsidy (30% Central + 30% State) for standalone solar agriculture pumps from 3 HP to 7.5 HP, replacing diesel pumps with green solar energy.',
    benefit: '60% Govt Subsidy on Solar Pump',
    subsidyPercent: 60,
    eligibility: ['Farmers with existing diesel pumps or un-electrified borewells'],
    documentsRequired: ['Land Records', 'Borewell Declaration', 'Aadhaar & Bank Account'],
    applicationUrl: 'https://pmkusum.mnre.gov.in',
  },
];

export const Schemes: React.FC<SchemesProps> = ({ onBack, lang = 'en', onShowToast }) => {
  const t = translations[lang] || translations.en;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  // Quiz state
  const [quizLandAcres, setQuizLandAcres] = useState<number>(2.5);
  const [quizCategory, setQuizCategory] = useState<'Small' | 'Medium' | 'Large' | 'Women/SC/ST'>('Small');
  const [quizResult, setQuizResult] = useState<SubsidyEligibilityResult | null>(null);

  const categories = ['All', 'financial', 'insurance', 'equipment', 'irrigation', 'solar'];

  const filteredSchemes = GOVERNMENT_SCHEMES.filter(
    s => selectedCategory === 'All' || s.category === selectedCategory
  );

  const calculateQuizEligibility = () => {
    let eligible = [...GOVERNMENT_SCHEMES];
    let totalEst = 0;

    if (quizLandAcres <= 5) {
      totalEst += 6000; // PM Kisan
      totalEst += 120000; // SMAM Subsidy
      totalEst += 45000; // Drip subsidy
    } else {
      totalEst += 6000;
      totalEst += 80000;
    }

    const result: SubsidyEligibilityResult = {
      farmerCategory: quizCategory,
      landSizeAcres: quizLandAcres,
      eligibleSchemes: eligible,
      totalPotentialBenefit: `₹${(totalEst).toLocaleString('en-IN')}`,
      recommendedNextSteps: [
        'Complete Aadhaar eKYC on PM-Kisan Portal',
        'Obtain updated 7/12 or RoR land ownership extract from local revenue office',
        'Apply for Solar Pump & SMAM machinery subsidy at nearest CSC / Kisan Seva Kendra',
      ],
    };

    setQuizResult(result);
    if (onShowToast) onShowToast('Subsidy calculation completed!');
  };

  return (
    <div className="space-y-8 pb-32 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white hover:bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 border border-slate-200 shadow-sm transition-all"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">{t.schemes.title}</h2>
            <p className="text-slate-500 font-medium text-sm">{t.schemes.subtitle}</p>
          </div>
        </div>

        <button
          onClick={() => {
            setIsQuizOpen(true);
            calculateQuizEligibility();
          }}
          className="flex items-center gap-2 bg-agri-600 hover:bg-agri-500 text-white px-6 py-3.5 rounded-[24px] font-black text-xs uppercase tracking-widest shadow-xl shadow-agri-600/20 active:scale-95 transition-all"
        >
          <Sparkles size={16} /> {t.schemes.checkEligibility}
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-3 rounded-2xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-agri-950 text-white shadow-lg'
                : 'bg-white text-slate-500 border border-slate-200 hover:border-agri-400'
            }`}
          >
            {cat === 'All' ? t.schemes.allSchemes : cat}
          </button>
        ))}
      </div>

      {/* Scheme Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSchemes.map(scheme => (
          <div
            key={scheme.id}
            className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 transition-all flex flex-col justify-between space-y-6 group"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] uppercase font-black tracking-widest text-agri-700 bg-agri-50 px-3 py-1 rounded-full">
                  {scheme.provider}
                </span>
                <span className="text-[10px] font-black uppercase text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                  {scheme.category}
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-800 tracking-tight leading-snug group-hover:text-agri-700 transition-colors">
                {scheme.title}
              </h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed mt-2.5">
                {scheme.description}
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-3xl border border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">{t.schemes.benefit}</span>
                <p className="text-sm font-black text-slate-900 mt-0.5">{scheme.benefit}</p>
              </div>
              {scheme.deadline && (
                <div className="text-right">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Deadline</span>
                  <p className="text-xs font-black text-rose-600 mt-0.5">{scheme.deadline}</p>
                </div>
              )}
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                onClick={() => setSelectedScheme(scheme)}
                className="flex-1 bg-slate-900 hover:bg-agri-950 text-white py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all"
              >
                {t.schemes.documents}
              </button>
              {scheme.applicationUrl && (
                <a
                  href={scheme.applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-agri-50 text-agri-700 hover:bg-agri-100 rounded-2xl flex items-center justify-center transition-all shrink-0"
                  title={t.schemes.applyNow}
                >
                  <ExternalLink size={18} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Scheme Document Checklist Modal */}
      {selectedScheme && (
        <div className="fixed inset-0 z-[220] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-agri-950/75 backdrop-blur-md" onClick={() => setSelectedScheme(null)} />
          <div className="relative bg-white w-full max-w-lg rounded-[40px] p-8 shadow-2xl z-10 animate-fade-in-up border border-slate-100 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-agri-600 bg-agri-50 px-2.5 py-0.5 rounded-md">
                  {selectedScheme.category}
                </span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1">{selectedScheme.title}</h3>
              </div>
              <button onClick={() => setSelectedScheme(null)} className="p-2 text-slate-400 hover:text-slate-600 rounded-xl">
                ✕
              </button>
            </div>

            {/* Eligibility Rules */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Eligibility Criteria</h4>
              <ul className="space-y-1.5 text-xs font-semibold text-slate-600">
                {selectedScheme.eligibility.map((e, i) => (
                  <li key={i} className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl">
                    <CheckCircle2 size={16} className="text-agri-600 shrink-0 mt-0.5" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Document Checklist */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Mandatory Documents Checklist</h4>
              <ul className="space-y-1.5 text-xs font-semibold text-slate-700">
                {selectedScheme.documentsRequired.map((doc, i) => (
                  <li key={i} className="flex items-center gap-2 bg-agri-50/60 p-3 rounded-xl border border-agri-100">
                    <FileCheck size={16} className="text-agri-600 shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedScheme.tollFreeHelpline && (
              <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-between text-xs font-bold">
                <span className="text-slate-400">Toll-Free Helpline:</span>
                <span className="text-amber-400 font-black">{selectedScheme.tollFreeHelpline}</span>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setSelectedScheme(null)}
                className="w-1/3 bg-slate-100 text-slate-600 py-3.5 rounded-2xl font-black text-xs uppercase"
              >
                Close
              </button>
              {selectedScheme.applicationUrl && (
                <a
                  href={selectedScheme.applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-2/3 bg-agri-950 hover:bg-agri-800 text-white py-3.5 rounded-2xl font-black text-xs uppercase flex items-center justify-center gap-2 shadow-xl"
                >
                  Open Official Portal <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Subsidy Eligibility Quiz Modal */}
      {isQuizOpen && (
        <div className="fixed inset-0 z-[220] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-agri-950/75 backdrop-blur-md" onClick={() => setIsQuizOpen(false)} />
          <div className="relative bg-white w-full max-w-xl rounded-[40px] p-8 shadow-2xl z-10 animate-fade-in-up border border-slate-100 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-agri-600 bg-agri-50 px-3 py-0.5 rounded-full">
                  Fast Subsidy Calculator
                </span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1">{t.schemes.quizTitle}</h3>
              </div>
              <button onClick={() => setIsQuizOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 rounded-xl">
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-500 font-medium">{t.schemes.quizPrompt}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">
                  {t.schemes.landholdingLabel}
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={quizLandAcres}
                  onChange={e => setQuizLandAcres(parseFloat(e.target.value) || 1)}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                />
              </div>

              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">
                  {t.schemes.categoryLabel}
                </label>
                <select
                  value={quizCategory}
                  onChange={e => setQuizCategory(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                >
                  <option value="Small">Small Farmer (&lt;5 Acres)</option>
                  <option value="Medium">Medium Farmer (5-10 Acres)</option>
                  <option value="Large">Large Farmer (&gt;10 Acres)</option>
                  <option value="Women/SC/ST">Women / SC / ST Farmer (Priority)</option>
                </select>
              </div>
            </div>

            <button
              onClick={calculateQuizEligibility}
              className="w-full bg-agri-600 hover:bg-agri-500 text-white py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg transition-all"
            >
              {t.schemes.seeEligible}
            </button>

            {quizResult && (
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="bg-gradient-to-r from-agri-950 to-slate-900 text-white p-6 rounded-3xl space-y-2">
                  <span className="text-[10px] font-black text-agri-400 uppercase tracking-widest">Total Eligible Government Aid</span>
                  <h4 className="text-3xl font-black text-amber-400">{quizResult.totalPotentialBenefit}</h4>
                  <p className="text-xs text-slate-300 font-medium">Eligible under PM-Kisan, SMAM Mechanization, and PMKSY Irrigation.</p>
                </div>

                <div className="space-y-2">
                  <h5 className="text-xs font-black text-slate-800 uppercase tracking-widest">Recommended Next Steps</h5>
                  <ul className="space-y-1 text-xs text-slate-600 font-medium">
                    {quizResult.recommendedNextSteps.map((step, idx) => (
                      <li key={idx} className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl">
                        ✓ {step}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};