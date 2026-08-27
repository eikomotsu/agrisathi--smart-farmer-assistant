import React, { useState, useEffect } from 'react';
import { 
  Cloud, Droplets, Wind, Sun, 
  TrendingUp, Activity, Smartphone, 
  MapPin, ChevronRight, Sparkles, AlertTriangle, CheckCircle2, ShieldAlert
} from 'lucide-react';
import { SathiTicker } from './SathiTicker';
import { SathiEye } from './SathiEye';
import { WeatherModal } from './WeatherModal';
import { View, Language, WeatherCondition } from '../types';
import { translations } from '../services/i18n';
import { fetchAgroWeather } from '../services/weatherService';

interface DashboardProps {
  onViewChange: (view: View) => void;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onShowToast: (msg: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  onViewChange,
  lang,
  onLanguageChange,
  onShowToast,
}) => {
  const t = translations[lang] || translations.en;
  const [selectedCityId, setSelectedCityId] = useState('nagpur');
  const [weather, setWeather] = useState<WeatherCondition | null>(null);
  const [isWeatherModalOpen, setIsWeatherModalOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    fetchAgroWeather(selectedCityId).then(data => {
      if (isMounted) setWeather(data);
    });
    return () => {
      isMounted = false;
    };
  }, [selectedCityId]);

  return (
    <div className="space-y-8 pb-32 animate-fade-in-up">
      {/* SathiTicker Alert Strip */}
      <div className="-mx-4 sm:-mx-8">
        <SathiTicker lang={lang} />
      </div>

      {/* Modern Greeting & Agro Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-2">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-black uppercase tracking-widest text-agri-700 bg-agri-100 px-3 py-0.5 rounded-full">
              {t.dashboard.proDashboard}
            </span>
            <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-none mb-1">
            {t.dashboard.greeting}, <span className="text-agri-700">Yashwanth</span>
          </h1>
          <p className="text-slate-500 font-medium text-xs sm:text-sm flex items-center gap-1.5">
            <MapPin size={14} className="text-agri-600" />
            <span>{weather ? weather.city : 'Nagpur, Maharashtra'}</span>
            <span className="text-slate-300">•</span>
            <span>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}</span>
          </p>
        </div>

        {/* Quick Language Toggle */}
        <div className="flex items-center gap-1 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          {(['en', 'hi', 'te', 'mr'] as const).map(l => (
            <button
              key={l}
              onClick={() => onLanguageChange(l)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                lang === l ? 'bg-agri-950 text-white shadow-md' : 'text-slate-400 hover:text-agri-700'
              }`}
            >
              {l === 'en' ? 'EN' : l === 'hi' ? 'हिंदी' : l === 'te' ? 'తెలుగు' : 'मराठी'}
            </button>
          ))}
        </div>
      </div>

      {/* Primary 3-Col Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Live Weather & Spray Card + AI Quick Tasks */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          {/* Futuristic Weather & Spray Card */}
          <div className="glass-midnight rounded-[40px] p-8 text-white relative overflow-hidden group hover-lift border border-white/10 shadow-2xl">
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-400/10 rounded-full blur-[80px] -mr-20 -mt-20 group-hover:bg-amber-400/20 transition-colors duration-700" />

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-5xl font-black tracking-tighter mb-1">
                    {weather ? `${weather.temp}°C` : '28°C'}
                  </h3>
                  <span className="text-xs font-bold text-agri-300 uppercase tracking-widest">
                    {weather ? weather.condition : 'Mostly Sunny'}
                  </span>
                </div>
                <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center text-amber-400 border border-white/10 shadow-xl text-3xl">
                  {weather?.forecast?.[0]?.icon || '☀️'}
                </div>
              </div>

              {/* Weather Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-1.5 text-agri-300 mb-1">
                    <Droplets size={13} />
                    <span className="text-[9px] font-black uppercase tracking-widest">{t.dashboard.moisture}</span>
                  </div>
                  <div className="text-xl font-black">{weather ? `${weather.humidity}%` : '42%'}</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-1.5 text-agri-300 mb-1">
                    <Wind size={13} />
                    <span className="text-[9px] font-black uppercase tracking-widest">{t.dashboard.wind}</span>
                  </div>
                  <div className="text-xl font-black">{weather ? `${weather.windSpeed} km/h` : '12 km/h'}</div>
                </div>
              </div>

              {/* Spray Advisory Banner */}
              {weather && (
                <div className={`p-3.5 rounded-2xl text-xs font-bold border flex items-center gap-2.5 ${
                  weather.sprayAdvisory.status === 'IDEAL'
                    ? 'bg-agri-500/20 border-agri-400/30 text-agri-200'
                    : weather.sprayAdvisory.status === 'MODERATE'
                    ? 'bg-amber-500/20 border-amber-400/30 text-amber-200'
                    : 'bg-rose-500/20 border-rose-400/30 text-rose-200'
                }`}>
                  {weather.sprayAdvisory.status === 'IDEAL' ? (
                    <CheckCircle2 size={16} className="text-agri-400 shrink-0" />
                  ) : (
                    <AlertTriangle size={16} className="text-amber-400 shrink-0" />
                  )}
                  <span className="truncate">
                    {weather.sprayAdvisory.status === 'IDEAL'
                      ? t.dashboard.sprayIdeal
                      : weather.sprayAdvisory.status === 'MODERATE'
                      ? t.dashboard.sprayWarning
                      : t.dashboard.sprayHazard}
                  </span>
                </div>
              )}

              <button
                onClick={() => setIsWeatherModalOpen(true)}
                className="w-full mt-6 py-4 bg-amber-400 text-agri-950 hover:bg-amber-300 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-amber-400/20 active:scale-95 transition-all text-center"
              >
                {t.dashboard.viewHistorical}
              </button>
            </div>
          </div>

          {/* Quick AI Actions */}
          <div className="bg-white rounded-[40px] p-7 border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-base font-black text-slate-800 tracking-tight flex items-center gap-2">
              <Sparkles size={16} className="text-amber-500 fill-amber-500" />
              {t.dashboard.aiTasks}
            </h3>

            <div className="space-y-2.5">
              {[
                { label: t.dashboard.cropHealing, view: View.DISEASE_DETECTION, status: 'Ready', color: 'bg-rose-50 text-rose-600', icon: '🩺' },
                { label: t.dashboard.farmingPlan, view: View.FARM_MANAGEMENT, status: 'Active', color: 'bg-agri-50 text-agri-600', icon: '🌱' },
                { label: t.dashboard.marketInsights, view: View.MARKETPLACE, status: 'Live', color: 'bg-blue-50 text-blue-600', icon: '📈' },
                { label: 'Government Schemes', view: View.SCHEMES, status: 'Apply', color: 'bg-purple-50 text-purple-600', icon: '🏛️' },
              ].map((task, i) => (
                <div
                  key={i}
                  onClick={() => onViewChange(task.view)}
                  className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-white rounded-2xl border border-slate-100 group cursor-pointer transition-all active:scale-95 hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{task.icon}</span>
                    <span className="text-xs font-black text-slate-700 tracking-tight">{task.label}</span>
                  </div>
                  <div className={`px-2.5 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${task.color}`}>
                    {task.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 2 Columns: SathiEye Satellite Precision Monitor */}
        <div className="lg:col-span-2">
          <SathiEye lang={lang} onShowToast={onShowToast} />
        </div>
      </div>

      {/* Market Pulse & Connect with Expert Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Market Pulse Card */}
        <div
          onClick={() => onViewChange(View.MARKETPLACE)}
          className="bg-white rounded-[40px] p-7 border border-slate-100 shadow-sm flex items-center justify-between group cursor-pointer hover-lift"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-agri-50 text-agri-700 rounded-3xl flex items-center justify-center text-3xl transition-transform group-hover:scale-110">
              🌾
            </div>
            <div>
              <h4 className="text-lg font-black text-slate-800 tracking-tight">Wheat (Sharbati)</h4>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nagpur APMC • Live Telemetry</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-agri-700 flex items-center justify-end gap-1.5">
              ₹2,340
              <TrendingUp size={18} className="text-agri-500" />
            </div>
            <p className="text-[10px] font-black text-agri-500 uppercase tracking-widest mt-0.5">+₹45 {t.dashboard.todayChange}</p>
          </div>
        </div>

        {/* Connect with AI Expert Assistant Card */}
        <div
          onClick={() => onViewChange(View.EXPERT_CHAT)}
          className="bg-agri-950 rounded-[40px] p-7 text-white flex items-center justify-between group cursor-pointer hover-lift shadow-xl shadow-agri-950/10"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/10 text-white rounded-3xl flex items-center justify-center transition-transform group-hover:scale-110">
              <Smartphone size={26} className="text-amber-400" />
            </div>
            <div>
              <h4 className="text-lg font-black tracking-tight">{t.dashboard.expertChatCard}</h4>
              <p className="text-xs font-bold text-agri-300 uppercase tracking-wider">{t.dashboard.expertChatSub}</p>
            </div>
          </div>
          <button className="p-3 bg-white/10 group-hover:bg-white/20 rounded-2xl transition-all">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Weather Forecast & Historical Chart Modal */}
      {isWeatherModalOpen && (
        <WeatherModal
          weather={weather}
          selectedCityId={selectedCityId}
          onSelectCity={cityId => setSelectedCityId(cityId)}
          lang={lang}
          onClose={() => setIsWeatherModalOpen(false)}
        />
      )}
    </div>
  );
};