import React, { useState } from 'react';
import { X, Cloud, Droplets, Wind, Sun, AlertTriangle, CheckCircle2, ShieldAlert, MapPin } from 'lucide-react';
import { WeatherCondition, Language } from '../types';
import { INDIAN_AGRO_HUBS } from '../services/weatherService';
import { translations } from '../services/i18n';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface WeatherModalProps {
  weather: WeatherCondition | null;
  selectedCityId: string;
  onSelectCity: (cityId: string) => void;
  lang: Language;
  onClose: () => void;
}

export const WeatherModal: React.FC<WeatherModalProps> = ({
  weather,
  selectedCityId,
  onSelectCity,
  lang,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'hourly' | 'daily' | 'spray'>('hourly');
  const t = translations[lang] || translations.en;

  if (!weather) return null;

  const chartData = weather.history.map(item => ({
    time: item.time,
    temp: item.temp,
    humidity: item.humidity,
    rain: item.rain,
  }));

  const dailyChartData = weather.forecast.map(item => ({
    day: item.day,
    maxTemp: item.maxTemp,
    minTemp: item.minTemp,
    rain: item.rainChance,
  }));

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-agri-950/70 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-3xl rounded-[40px] shadow-2xl overflow-hidden z-10 animate-fade-in-up border border-slate-100 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-agri-950 p-6 sm:p-8 text-white flex justify-between items-center shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-agri-400 bg-white/10 px-3 py-0.5 rounded-full">
                Agro-Meteorology Hub
              </span>
              <span className="w-1.5 h-1.5 bg-agri-gold rounded-full animate-pulse" />
            </div>
            <h3 className="text-2xl font-black tracking-tight">{t.dashboard.weatherCard}</h3>
            <p className="text-xs text-agri-200 mt-0.5 flex items-center gap-1.5">
              <MapPin size={14} className="text-agri-gold" /> {weather.city}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-2xl flex items-center justify-center text-white transition-all active:scale-95"
          >
            <X size={20} />
          </button>
        </div>

        {/* City Selector Strip */}
        <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap pl-1">
            {t.dashboard.changeLocation}:
          </span>
          {INDIAN_AGRO_HUBS.map(city => (
            <button
              key={city.id}
              onClick={() => onSelectCity(city.id)}
              className={`px-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCityId === city.id
                  ? 'bg-agri-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-agri-400'
              }`}
            >
              {city.name}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          {/* Current Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-agri-50 p-4 rounded-3xl border border-agri-100">
              <span className="text-[10px] font-black text-agri-700 uppercase tracking-widest">Temperature</span>
              <p className="text-2xl font-black text-slate-800 mt-1">{weather.temp}°C</p>
              <p className="text-[10px] text-slate-500 font-semibold">Feels like {weather.feelsLike}°C</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-3xl border border-blue-100">
              <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest">{t.dashboard.moisture}</span>
              <p className="text-2xl font-black text-slate-800 mt-1">{weather.humidity}%</p>
              <p className="text-[10px] text-slate-500 font-semibold">Soil: {weather.soilTemp}°C</p>
            </div>
            <div className="bg-amber-50 p-4 rounded-3xl border border-amber-100">
              <span className="text-[10px] font-black text-amber-700 uppercase tracking-widest">{t.dashboard.wind}</span>
              <p className="text-2xl font-black text-slate-800 mt-1">{weather.windSpeed} km/h</p>
              <p className="text-[10px] text-slate-500 font-semibold">Precip: {weather.precipitationProb}%</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-3xl border border-purple-100">
              <span className="text-[10px] font-black text-purple-700 uppercase tracking-widest">UV Index</span>
              <p className="text-2xl font-black text-slate-800 mt-1">{weather.uvIndex} / 11</p>
              <p className="text-[10px] text-slate-500 font-semibold">{weather.condition}</p>
            </div>
          </div>

          {/* Precision Spray & Foliar Advisory Box */}
          <div className={`p-6 rounded-[32px] border ${
            weather.sprayAdvisory.status === 'IDEAL'
              ? 'bg-agri-50/80 border-agri-200 text-agri-950'
              : weather.sprayAdvisory.status === 'MODERATE'
              ? 'bg-amber-50/80 border-amber-200 text-amber-950'
              : 'bg-rose-50/80 border-rose-200 text-rose-950'
          }`}>
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                weather.sprayAdvisory.status === 'IDEAL'
                  ? 'bg-agri-600 text-white'
                  : weather.sprayAdvisory.status === 'MODERATE'
                  ? 'bg-amber-500 text-white'
                  : 'bg-rose-600 text-white'
              }`}>
                {weather.sprayAdvisory.status === 'IDEAL' ? (
                  <CheckCircle2 size={24} />
                ) : weather.sprayAdvisory.status === 'MODERATE' ? (
                  <AlertTriangle size={24} />
                ) : (
                  <ShieldAlert size={24} />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white/70">
                    Foliar & Spray Advisory
                  </span>
                  <span className="text-xs font-black">
                    {weather.sprayAdvisory.status === 'IDEAL'
                      ? t.dashboard.sprayIdeal
                      : weather.sprayAdvisory.status === 'MODERATE'
                      ? t.dashboard.sprayWarning
                      : t.dashboard.sprayHazard}
                  </span>
                </div>
                <p className="text-sm font-bold mt-2 leading-snug">{weather.sprayAdvisory.reason}</p>
                <p className="text-xs font-medium mt-1 opacity-80">{weather.sprayAdvisory.action}</p>
              </div>
            </div>
          </div>

          {/* Interactive Chart Tabs */}
          <div className="bg-white rounded-[32px] border border-slate-100 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-base font-black text-slate-800">
                {activeTab === 'hourly' ? 'Hourly Temperature & Moisture Graph' : '7-Day Temperature Range & Rain Probability'}
              </h4>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('hourly')}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'hourly' ? 'bg-agri-950 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Hourly
                </button>
                <button
                  onClick={() => setActiveTab('daily')}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'daily' ? 'bg-agri-950 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  7-Day Forecast
                </button>
              </div>
            </div>

            <div className="h-48 w-full">
              {activeTab === 'hourly' ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#16a34a" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#16a34a" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} domain={['dataMin - 2', 'dataMax + 2']} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#052e16', borderRadius: '16px', color: '#fff', border: 'none' }}
                      formatter={(val: number) => [`${val}°C`, 'Temp']}
                    />
                    <Area type="monotone" dataKey="temp" stroke="#16a34a" strokeWidth={3} fillOpacity={1} fill="url(#tempGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dailyChartData}>
                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#052e16', borderRadius: '16px', color: '#fff', border: 'none' }}
                    />
                    <Bar dataKey="maxTemp" name="Max Temp (°C)" fill="#16a34a" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="rain" name="Rain Prob (%)" fill="#38bdf8" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* 7-Day Forecast Carousel / Grid */}
          <div className="space-y-3">
            <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider">7-Day Agro Forecast</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {weather.forecast.map((day, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-2xl border text-center transition-all ${
                    idx === 0 ? 'bg-agri-50 border-agri-300 shadow-sm' : 'bg-slate-50 border-slate-100'
                  }`}
                >
                  <p className="text-[10px] font-black uppercase text-slate-400">{day.day}</p>
                  <p className="text-2xl my-1">{day.icon}</p>
                  <p className="text-sm font-black text-slate-800">{day.maxTemp}° <span className="text-slate-400 text-xs">{day.minTemp}°</span></p>
                  <p className="text-[9px] font-bold text-blue-600 mt-1">💧 {day.rainChance}%</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
