import React from 'react';
import { TrendingUp, AlertTriangle, Zap, Wheat } from 'lucide-react';
import { Language } from '../types';

interface SathiTickerProps {
  lang?: Language;
}

export const SathiTicker: React.FC<SathiTickerProps> = ({ lang = 'en' }) => {
  const newsItemsMap: Record<Language, Array<{ id: number; text: string; type: 'trend' | 'alert' | 'update' }>> = {
    en: [
      { id: 1, text: 'Wheat Mandi prices up ₹45/Qtl in Nagpur APMC.', type: 'trend' },
      { id: 2, text: 'Unseasonal light rain forecast for Central Maharashtra on Oct 28.', type: 'alert' },
      { id: 3, text: 'PM-KUSUM 60% subsidy open for Solar Agriculture Pumps.', type: 'update' },
      { id: 4, text: 'Pest cluster alert: Whitefly reported in neighboring Cotton fields.', type: 'alert' },
      { id: 5, text: 'ICAR advisory: Optimal window for first Wheat irrigation at 21 days.', type: 'update' },
    ],
    hi: [
      { id: 1, text: 'नागपुर मंडी में शरबती गेहूं के भाव में ₹45/क्विंटल की तेजी।', type: 'trend' },
      { id: 2, text: 'महाराष्ट्र में 28 अक्टूबर को बेमौसम हल्की बारिश का अलर्ट।', type: 'alert' },
      { id: 3, text: 'कुसुम योजना: सोलर कृषि पंप पर 60% सरकारी सब्सिडी शुरू।', type: 'update' },
      { id: 4, text: 'कीट चेतावनी: कपास में सफेद मक्खी रोकथाम हेतु नीम तेल का छिड़काव करें।', type: 'alert' },
      { id: 5, text: 'गेहूं बुवाई के 21 दिन बाद पहली सिंचाई (CRI) का सही समय।', type: 'update' },
    ],
    te: [
      { id: 1, text: 'నాగ్‌పూర్ మార్కెట్‌లో గోధుమ ధరలు క్వింటాలుకు ₹45 పెరిగాయి.', type: 'trend' },
      { id: 2, text: 'అక్టోబర్ 28న తేలికపాటి వర్ష సూచన — పిచికారీ జాగ్రత్తలు.', type: 'alert' },
      { id: 3, text: 'సోలార్ వ్యవసాయ పంపులపై 60% ప్రభుత్వ రాయితీ అందుబాటులో ఉంది.', type: 'update' },
      { id: 4, text: 'పత్తి పంటలో తెల్లదోమ నివారణకు వేపనూనె పిచికారీ చేయండి.', type: 'alert' },
    ],
    mr: [
      { id: 1, text: 'नागपूर कृषी उत्पन्न बाजार समितीत गव्हाच्या दरात ₹४५ ने वाढ.', type: 'trend' },
      { id: 2, text: '२८ ऑक्टोबर रोजी अवकाळी पावसाची शक्यता — फवारणीची काळजी घ्या.', type: 'alert' },
      { id: 3, text: 'कुसुम सोलर कृषी पंप योजनेअंतर्गत ६०% अनुदान सुरू.', type: 'update' },
      { id: 4, text: 'कापूस पिकात पांढरी माशी नियंत्रणासाठी पिवळे चिकट सापळे लावा.', type: 'alert' },
    ],
  };

  const newsItems = newsItemsMap[lang] || newsItemsMap.en;

  return (
    <div className="w-full bg-agri-950 text-white overflow-hidden py-2.5 border-y border-white/10 relative z-40 shadow-inner">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...newsItems, ...newsItems].map((item, index) => (
          <div key={`${item.id}-${index}`} className="flex items-center gap-3 mx-8">
            <div
              className={`p-1 rounded-md ${
                item.type === 'alert'
                  ? 'bg-rose-500/20 text-rose-400'
                  : item.type === 'trend'
                  ? 'bg-agri-400/20 text-agri-400'
                  : 'bg-amber-400/20 text-amber-400'
              }`}
            >
              {item.type === 'alert' ? (
                <AlertTriangle size={13} />
              ) : item.type === 'trend' ? (
                <TrendingUp size={13} />
              ) : (
                <Zap size={13} />
              )}
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
              <span className="opacity-40">{index % 2 === 0 ? <Wheat size={10} /> : <Zap size={10} />}</span>
              {item.text}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </div>
  );
};
