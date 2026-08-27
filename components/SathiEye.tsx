import React, { useState } from 'react';
import { Crosshair, Map as MapIcon, Layers, Scan, Activity, Info, FileText, CheckCircle2, AlertTriangle, Printer, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../services/i18n';

interface SathiEyeProps {
  lang?: Language;
  onShowToast?: (msg: string) => void;
}

export const SathiEye: React.FC<SathiEyeProps> = ({ lang = 'en', onShowToast }) => {
  const t = translations[lang] || translations.en;
  const [activeLayer, setActiveLayer] = useState<'ndvi' | 'ndwi' | 'thermal' | 'chlorophyll'>('ndvi');
  const [selectedZone, setSelectedZone] = useState<'zone1' | 'zone2' | 'zone3'>('zone1');
  const [isScanning, setIsScanning] = useState(false);
  const [activeMarker, setActiveMarker] = useState<string | null>(null);
  const [healthScore, setHealthScore] = useState(88.5);

  const zonesData = {
    zone1: { name: 'North Acre (Plot A-1)', crop: 'Sharbati Wheat', health: 88.5, nLevel: 'Optimal (72%)', moisture: '44%', soilTemp: '24°C' },
    zone2: { name: 'South Basin (Plot B-2)', crop: 'Bt Cotton', health: 74.2, nLevel: 'Deficit (38%)', moisture: '31%', soilTemp: '28°C' },
    zone3: { name: 'Polyhouse Sector 4', crop: 'Hybrid Tomato', health: 94.0, nLevel: 'High (84%)', moisture: '62%', soilTemp: '22°C' },
  };

  const startScan = () => {
    setIsScanning(true);
    if (onShowToast) onShowToast('Recalibrating multispectral satellite telemetry...');
    setTimeout(() => {
      setIsScanning(false);
      const newScore = parseFloat((85 + Math.random() * 8).toFixed(1));
      setHealthScore(newScore);
      if (onShowToast) onShowToast(`Scan completed. Field health index updated to ${newScore}.`);
    }, 2500);
  };

  const handleExportPDF = () => {
    const activeData = zonesData[selectedZone];
    const reportContent = `
========================================
AGRISATHI SATHI-EYE™ SATELLITE REPORT
Generated: ${new Date().toLocaleString()}
Coordinates: 21.1458° N, 79.0882° E
----------------------------------------
Target Plot: ${activeData.name}
Crop: ${activeData.crop}
Field Health Score (NDVI): ${activeData.health} / 100
Canopy Moisture Index (NDWI): ${activeData.moisture}
Nitrogen Uptake Efficiency: ${activeData.nLevel}
Soil Surface Temperature: ${activeData.soilTemp}
----------------------------------------
ANOMALY DETECTION:
- Micro-pest cluster identified in Sub-sector B2.
- Recommended Action: Foliar bio-pesticide spray within 48h.
========================================
    `;

    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sathi-eye-satellite-report-${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    if (onShowToast) onShowToast('Satellite Field Report exported.');
  };

  const currentZone = zonesData[selectedZone];

  return (
    <div className="bg-white rounded-[40px] border border-slate-100 shadow-2xl shadow-agri-900/5 overflow-hidden group">
      {/* Header */}
      <div className="p-6 sm:p-8 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-agri-gold rounded-full animate-ping" />
            <span className="text-[10px] font-black uppercase tracking-widest text-agri-600">
              {t.sathiEye.satelliteAI}
            </span>
          </div>
          <h3 className="text-2xl font-black text-slate-800 tracking-tight">{t.sathiEye.title}</h3>
        </div>

        {/* Zone Selector */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          {(['zone1', 'zone2', 'zone3'] as const).map(z => (
            <button
              key={z}
              onClick={() => setSelectedZone(z)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedZone === z ? 'bg-agri-950 text-white shadow-md' : 'text-slate-500 hover:text-agri-700'
              }`}
            >
              {z === 'zone1' ? 'Plot A-1' : z === 'zone2' ? 'Plot B-2' : 'Polyhouse'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Analysis Viewport */}
      <div className="px-6 sm:px-8 pb-8">
        <div className="relative aspect-[16/10] rounded-[32px] overflow-hidden bg-slate-900 shadow-inner group/map">
          {/* Base Layer Image */}
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop"
            className={`w-full h-full object-cover transition-all duration-1000 ${
              isScanning ? 'brightness-50' : 'brightness-90 opacity-40'
            }`}
            alt="Farm View"
          />

          {/* Multi-Spectral Gradient Overlay */}
          <div
            className={`absolute inset-0 transition-opacity duration-1000 mix-blend-overlay ${
              isScanning
                ? 'opacity-0'
                : activeLayer === 'ndvi'
                ? 'opacity-85'
                : activeLayer === 'ndwi'
                ? 'opacity-75'
                : activeLayer === 'thermal'
                ? 'opacity-70'
                : 'opacity-80'
            }`}
          >
            <div
              className={`w-full h-full bg-gradient-to-tr ${
                activeLayer === 'ndvi'
                  ? 'from-rose-500/40 via-agri-400/60 to-agri-600/85 animate-liquid'
                  : activeLayer === 'ndwi'
                  ? 'from-blue-600/40 via-cyan-400/60 to-indigo-600/85 animate-wave'
                  : activeLayer === 'thermal'
                  ? 'from-amber-600/40 via-orange-400/60 to-rose-600/85'
                  : 'from-emerald-600/40 via-lime-400/60 to-green-700/85'
              }`}
            />
          </div>

          {/* Scanning Beam Animation */}
          {isScanning && (
            <div className="absolute inset-0 bg-agri-400/20 backdrop-blur-[1px] animate-pulse">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-agri-400 shadow-[0_0_25px_rgba(74,222,128,1)] animate-[scan_2.5s_ease-in-out_infinite]" />
            </div>
          )}

          {/* Anomaly Hotspot Markers */}
          <div
            onClick={() => setActiveMarker(activeMarker === 'pest' ? null : 'pest')}
            className="absolute top-1/4 left-1/3 w-9 h-9 flex items-center justify-center cursor-pointer group/marker"
          >
            <div className="absolute inset-0 bg-rose-500/30 rounded-full animate-ping" />
            <div className="w-6 h-6 bg-rose-500 text-white rounded-full flex items-center justify-center shadow-lg border border-white">
              <Crosshair size={14} />
            </div>
            <div className="absolute -top-14 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md text-white text-[9px] font-black px-3 py-1.5 rounded-xl border border-white/20 whitespace-nowrap shadow-xl">
              ⚠️ PEST CLUSTER DETECTED (Sub-sector B2)
            </div>
          </div>

          <div
            onClick={() => setActiveMarker(activeMarker === 'opt' ? null : 'opt')}
            className="absolute bottom-1/3 right-1/4 w-9 h-9 flex items-center justify-center cursor-pointer"
          >
            <div className="absolute inset-0 bg-agri-400/30 rounded-full animate-ping" />
            <div className="w-6 h-6 bg-agri-500 text-white rounded-full flex items-center justify-center shadow-lg border border-white">
              <Sparkles size={14} />
            </div>
          </div>

          {/* Layer Selector Floating Controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            {[
              { id: 'ndvi', label: 'NDVI (Vigor)', icon: Activity, color: 'bg-agri-600 border-agri-500' },
              { id: 'ndwi', label: 'NDWI (Water)', icon: Layers, color: 'bg-blue-600 border-blue-500' },
              { id: 'thermal', label: 'Thermal', icon: Crosshair, color: 'bg-amber-600 border-amber-500' },
            ].map(layer => (
              <button
                key={layer.id}
                onClick={() => setActiveLayer(layer.id as any)}
                title={layer.label}
                className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all border shadow-lg ${
                  activeLayer === layer.id
                    ? `${layer.color} text-white`
                    : 'bg-slate-900/70 border-white/10 text-white/60 hover:text-white'
                }`}
              >
                <layer.icon size={18} />
              </button>
            ))}
          </div>

          {/* Bottom Scanner Action Button */}
          <button
            onClick={startScan}
            disabled={isScanning}
            className="absolute bottom-4 left-4 bg-white/15 backdrop-blur-md border border-white/25 text-white px-5 py-2.5 rounded-2xl text-[10px] font-black flex items-center gap-2 hover:bg-white/30 transition-all uppercase tracking-widest active:scale-95 shadow-xl"
          >
            <Scan size={14} className={isScanning ? 'animate-spin text-agri-400' : ''} />
            {isScanning ? t.sathiEye.processing : t.sathiEye.recalibrate}
          </button>
        </div>

        {/* Telemetry Stats Strip */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">
              {t.sathiEye.healthScore}
            </span>
            <div className="flex items-center gap-3">
              <div className="text-2xl font-black text-agri-700">{healthScore}</div>
              <div className="px-2 py-0.5 bg-agri-100 text-agri-600 text-[9px] font-black rounded-full">+2.4% vs last week</div>
            </div>
            <p className="text-[10px] text-slate-500 font-semibold mt-1">{currentZone.name}</p>
          </div>

          <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">
              {t.sathiEye.nitrogenStatus}
            </span>
            <div className="flex items-center gap-3">
              <div className="text-2xl font-black text-slate-800">{currentZone.nLevel}</div>
              <div className="w-2.5 h-2.5 bg-agri-500 rounded-full animate-pulse" />
            </div>
            <p className="text-[10px] text-slate-500 font-semibold mt-1">Moisture: {currentZone.moisture}</p>
          </div>

          <div
            onClick={handleExportPDF}
            className="p-5 bg-agri-950 rounded-3xl group/btn cursor-pointer overflow-hidden relative shadow-lg text-white flex flex-col justify-center hover:bg-agri-900 transition-all"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-agri-gold/10 rounded-full blur-xl" />
            <span className="text-[9px] font-black text-agri-400 uppercase tracking-widest mb-1">Telemetry Export</span>
            <div className="text-white text-xs font-black flex items-center gap-2">
              <FileText size={15} /> {t.sathiEye.exportReport}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
      `}</style>
    </div>
  );
};
