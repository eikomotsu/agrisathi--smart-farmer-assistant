import React, { useState } from 'react';
import { X, User, PhoneCall, ShieldCheck, Database, RefreshCw, Save, MapPin, Sprout, FileDown } from 'lucide-react';
import { FarmerProfile, Language } from '../types';
import { translations } from '../services/i18n';

interface ProfileModalProps {
  profile: FarmerProfile;
  onSaveProfile: (profile: FarmerProfile) => void;
  lang: Language;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  profile,
  onSaveProfile,
  lang,
  onClose,
  onShowToast,
}) => {
  const [formData, setFormData] = useState<FarmerProfile>(profile);
  const t = translations[lang] || translations.en;

  const handleSave = () => {
    onSaveProfile(formData);
    onShowToast(lang === 'hi' ? 'किसान प्रोफ़ाइल सफलतापूर्वक सहेजी गई!' : 'Farmer profile updated successfully!');
    onClose();
  };

  const handleExportData = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(localStorage, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `agrisathi-backup-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    onShowToast('Farm data exported successfully.');
  };

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset demo farm data to defaults?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 z-[220] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-agri-950/75 backdrop-blur-md" onClick={onClose} />

      {/* Modal Box */}
      <div className="relative bg-white w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden z-10 animate-fade-in-up border border-slate-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-agri-950 p-6 sm:p-7 text-white flex justify-between items-center shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-400 text-agri-950 rounded-2xl flex items-center justify-center font-black text-xl shadow-lg">
              👨‍🌾
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-agri-400">Kisan ID & Settings</span>
              <h3 className="text-xl font-black tracking-tight">{formData.name}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-2xl flex items-center justify-center text-white transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          {/* Emergency Kisan Call Center Bar */}
          <div className="bg-gradient-to-r from-agri-700 to-agri-900 p-5 rounded-3xl text-white flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 bg-white/10 rounded-2xl flex items-center justify-center text-amber-400">
                <PhoneCall size={22} className="animate-pulse" />
              </div>
              <div>
                <p className="text-[10px] font-black text-agri-300 uppercase tracking-widest">Kisan Call Center (24x7)</p>
                <h4 className="text-lg font-black tracking-tight">1800-180-1551</h4>
              </div>
            </div>
            <a
              href="tel:18001801551"
              className="bg-amber-400 text-agri-950 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider shadow-md hover:bg-amber-300 transition-all active:scale-95"
            >
              Call Free
            </a>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
              <User size={15} className="text-agri-600" /> Farmer & Landholding Information
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-sm focus:bg-white focus:border-agri-500 outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Phone Number</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-sm focus:bg-white focus:border-agri-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Village</label>
                <input
                  type="text"
                  value={formData.village}
                  onChange={e => setFormData({ ...formData, village: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-sm focus:bg-white focus:border-agri-500 outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">District</label>
                <input
                  type="text"
                  value={formData.district}
                  onChange={e => setFormData({ ...formData, district: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-sm focus:bg-white focus:border-agri-500 outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">State</label>
                <input
                  type="text"
                  value={formData.state}
                  onChange={e => setFormData({ ...formData, state: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-sm focus:bg-white focus:border-agri-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Total Landholding (Acres)</label>
                <input
                  type="number"
                  value={formData.landholdingAcres}
                  onChange={e => setFormData({ ...formData, landholdingAcres: parseFloat(e.target.value) || 1 })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-sm focus:bg-white focus:border-agri-500 outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Soil Type</label>
                <select
                  value={formData.soilType}
                  onChange={e => setFormData({ ...formData, soilType: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-sm focus:bg-white focus:border-agri-500 outline-none"
                >
                  <option value="Black Cotton Soil">Black Cotton Soil (काली मिट्टी / నల్లరేగడి)</option>
                  <option value="Alluvial Loam">Alluvial Loam (दोमट मिट्टी / ఒండ్రు నేల)</option>
                  <option value="Red Sandy Loam">Red Sandy Loam (लाल बलुई / ఎర్ర నేల)</option>
                  <option value="Laterite Soil">Laterite Soil (लेटराइट)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Data Backup & Offline Management */}
          <div className="bg-slate-50 p-5 rounded-3xl border border-slate-200/70 space-y-3">
            <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
              <Database size={15} className="text-agri-600" /> Offline Storage & Data Backup
            </h4>
            <p className="text-[11px] text-slate-500 font-medium">
              AgriSathi stores your farm plots, crops, cart, and diagnostic history securely in your local browser.
            </p>
            <div className="flex gap-2.5 pt-1">
              <button
                onClick={handleExportData}
                className="flex-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <FileDown size={14} /> Backup JSON
              </button>
              <button
                onClick={handleResetData}
                className="flex-1 bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <RefreshCw size={14} /> Reset Defaults
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-3 shrink-0">
          <button
            onClick={onClose}
            className="w-1/3 bg-white border border-slate-200 text-slate-600 py-4 rounded-2xl font-black text-xs uppercase tracking-widest"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="w-2/3 bg-agri-950 hover:bg-agri-800 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-agri-900/10 flex items-center justify-center gap-2"
          >
            <Save size={16} /> Save Profile
          </button>
        </div>
      </div>
    </div>
  );
};
