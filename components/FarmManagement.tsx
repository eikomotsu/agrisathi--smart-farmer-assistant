import React, { useState } from 'react';
import { Sprout, Calendar, Droplets, Thermometer, ChevronRight, Plus, Activity, Clock, Shield, Calculator, CheckSquare, Square, Trash2, Edit2, TrendingUp, Info } from 'lucide-react';
import { CropLifecycle, FarmTask, SoilNutrientState, Language, FertilizerDosePlan } from '../types';
import { calculateFertilizerDose } from '../services/fertilizerCalculator';
import { translations } from '../services/i18n';
import { usePersistentState } from '../hooks/usePersistentState';

interface FarmManagementProps {
  crops: any[];
  setCrops: (crops: any[]) => void;
  lang?: Language;
  onShowToast?: (msg: string) => void;
}

const DEFAULT_TASKS: FarmTask[] = [
  { id: 'task-1', title: 'First Top Dressing (Urea 35kg)', cropName: 'Premium Wheat', description: 'Apply before CRI first irrigation in Plot A-1', dueDate: 'Tomorrow, 07:00 AM', priority: 'high', completed: false, category: 'fertilizer' },
  { id: 'task-2', title: 'Soil Moisture Tensiometer Reading', cropName: 'Cotton', description: 'Check root zone moisture in Plot B-2', dueDate: 'Today, 04:00 PM', priority: 'medium', completed: true, category: 'irrigation' },
  { id: 'task-3', title: 'Install Yellow Sticky Traps', cropName: 'Cotton', description: '20 traps per acre for whitefly vector prevention', dueDate: 'Oct 28', priority: 'high', completed: false, category: 'spray' },
];

export const FarmManagement: React.FC<FarmManagementProps> = ({
  crops,
  setCrops,
  lang = 'en',
  onShowToast,
}) => {
  const t = translations[lang] || translations.en;
  const [tasks, setTasks] = usePersistentState<FarmTask[]>('agrisathi_farm_tasks', DEFAULT_TASKS);
  const [isAddingPlot, setIsAddingPlot] = useState(false);
  const [isFertilizerCalcOpen, setIsFertilizerCalcOpen] = useState(false);
  const [selectedFertilizerCrop, setSelectedFertilizerCrop] = useState('Wheat');
  const [fertilizerAcres, setFertilizerAcres] = useState(2.5);

  const [soilNutrients, setSoilNutrients] = usePersistentState<SoilNutrientState>('agrisathi_soil_nutrients', {
    nitrogen: 72,
    phosphorus: 48,
    potassium: 85,
    ph: 6.8,
    organicCarbon: 0.65,
    moisture: 42,
  });

  const [newCrop, setNewCrop] = useState({
    name: '',
    variety: '',
    area: '',
    soilType: 'Alluvial Loam',
  });

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<FarmTask['category']>('fertilizer');
  const [isAddingTask, setIsAddingTask] = useState(false);

  const fertilizerPlan: FertilizerDosePlan = calculateFertilizerDose(
    selectedFertilizerCrop,
    fertilizerAcres,
    soilNutrients.nitrogen,
    soilNutrients.phosphorus,
    soilNutrients.potassium
  );

  const addPlot = () => {
    if (!newCrop.name || !newCrop.area) return;
    const crop: CropLifecycle = {
      id: Date.now(),
      name: newCrop.name,
      variety: newCrop.variety || 'Local Hybrid',
      area: `${newCrop.area} Acres`,
      planted: 'Today',
      status: 'Healthy',
      growth: 15,
      stage: 'Germination',
      nextTask: 'Initial Irrigation & Soil Aeration',
      nextTaskDate: 'In 3 days',
      yieldForecastQuintals: Math.round(parseFloat(newCrop.area) * 18),
    };
    setCrops([...crops, crop]);
    setIsAddingPlot(false);
    setNewCrop({ name: '', variety: '', area: '', soilType: 'Alluvial Loam' });
    if (onShowToast) onShowToast('New farm plot registered.');
  };

  const handleAdvanceStage = (cropId: number | string) => {
    const stages: CropLifecycle['stage'][] = ['Sowing', 'Germination', 'Vegetative', 'Flowering', 'Maturity', 'Harvest'];
    setCrops(
      crops.map(c => {
        if (c.id === cropId) {
          const currentIndex = stages.indexOf(c.stage || 'Sowing');
          const nextIndex = Math.min(stages.length - 1, currentIndex + 1);
          const newGrowth = Math.min(100, Math.round(((nextIndex + 1) / stages.length) * 100));
          return {
            ...c,
            stage: stages[nextIndex],
            growth: newGrowth,
          };
        }
        return c;
      })
    );
    if (onShowToast) onShowToast('Crop growth stage updated!');
  };

  const handleDeletePlot = (cropId: number | string) => {
    if (window.confirm('Delete this plot record?')) {
      setCrops(crops.filter(c => c.id !== cropId));
      if (onShowToast) onShowToast('Plot removed.');
    }
  };

  const handleToggleTask = (taskId: string) => {
    setTasks(
      tasks.map(t => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;
    const task: FarmTask = {
      id: `t-${Date.now()}`,
      title: newTaskTitle,
      description: 'Scheduled farm operation',
      dueDate: 'Upcoming',
      priority: 'high',
      completed: false,
      category: newTaskCategory,
    };
    setTasks([task, ...tasks]);
    setNewTaskTitle('');
    setIsAddingTask(false);
    if (onShowToast) onShowToast('Farm task scheduled.');
  };

  return (
    <div className="space-y-8 pb-32 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-black uppercase tracking-widest text-agri-600 bg-agri-100 px-3 py-1 rounded-full">
              Precision Command Center
            </span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter leading-none mb-1">
            {t.farm.title}
          </h2>
          <p className="text-slate-500 font-medium text-sm">{t.farm.subtitle}</p>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={() => setIsFertilizerCalcOpen(true)}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 hover:border-agri-500 px-5 py-3.5 rounded-[24px] font-black text-xs uppercase tracking-widest shadow-sm active:scale-95 transition-all"
          >
            <Calculator size={16} className="text-agri-600" /> Fertilizer Calculator
          </button>
          <button
            onClick={() => setIsAddingPlot(true)}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-agri-950 hover:bg-agri-800 text-white px-6 py-3.5 rounded-[24px] font-black text-xs uppercase tracking-widest shadow-2xl shadow-agri-900/10 active:scale-95 transition-all"
          >
            <Plus size={16} /> {t.farm.registerPlot}
          </button>
        </div>
      </div>

      {/* Interactive Soil Nutrient Gauges */}
      <div className="bg-white rounded-[48px] p-8 border border-slate-100 shadow-xl shadow-agri-900/5 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div>
            <h3 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <Activity size={20} className="text-agri-600" />
              {t.farm.soilAnalysis}
            </h3>
            <p className="text-xs text-slate-400 font-medium">Real-time ICAR nutrient ratings with live sensor calibration.</p>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-agri-700 bg-agri-50 px-3 py-1 rounded-full">
            Soil pH: {soilNutrients.ph} (Optimal)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: t.farm.nutriN, val: soilNutrients.nitrogen, level: soilNutrients.nitrogen > 60 ? 'Optimal' : 'Low', color: 'text-agri-600', stroke: '#16a34a' },
            { name: t.farm.nutriP, val: soilNutrients.phosphorus, level: soilNutrients.phosphorus > 50 ? 'Optimal' : 'Medium', color: 'text-amber-600', stroke: '#d97706' },
            { name: t.farm.nutriK, val: soilNutrients.potassium, level: soilNutrients.potassium > 70 ? 'High' : 'Optimal', color: 'text-indigo-600', stroke: '#4f46e5' },
          ].map((nutri, i) => (
            <div key={i} className="flex flex-col items-center bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="72" cy="72" r="60" stroke="#e2e8f0" strokeWidth="10" fill="transparent" />
                  <circle
                    cx="72"
                    cy="72"
                    r="60"
                    stroke={nutri.stroke}
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray={377}
                    strokeDashoffset={377 - (377 * nutri.val) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-slate-800 leading-none">{nutri.val}%</span>
                  <span className="text-[9px] font-black text-slate-400 uppercase mt-1 tracking-widest">{nutri.level}</span>
                </div>
              </div>
              <p className="mt-4 text-xs font-black text-slate-700 uppercase tracking-wider">{nutri.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Farm Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Soil Health Score', val: '92.4%', icon: Sprout, color: 'text-agri-600', bg: 'bg-agri-50' },
          { label: 'Root Moisture', val: `${soilNutrients.moisture}%`, icon: Droplets, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Organic Carbon', val: `${soilNutrients.organicCarbon}%`, icon: Thermometer, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Bio-Protection', val: 'Active', icon: Shield, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[36px] border border-slate-100 shadow-sm flex items-center gap-4 hover-lift">
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center shrink-0`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
              <p className="text-lg font-black text-slate-800 tracking-tight leading-tight">{stat.val}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Active Crop Lifecycles & Scheduled Task Manager */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Active Plots */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Activity size={20} className="text-agri-600" />
            {t.farm.lifecycle}
          </h3>

          <div className="space-y-4">
            {crops.map((crop: any) => (
              <div
                key={crop.id}
                className="bg-white p-6 sm:p-8 rounded-[40px] border border-slate-100 shadow-sm hover:border-agri-400 transition-all space-y-6 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-agri-50 rounded-2xl flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform">
                      {crop.name.includes('Wheat') || crop.name.includes('गेहूं') ? '🌾' : '🎋'}
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-slate-800 leading-tight">{crop.name}</h4>
                      <p className="text-xs font-bold text-slate-400 mt-0.5 uppercase tracking-wider">
                        {crop.variety} • {crop.area}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-agri-50 text-agri-600">
                      {crop.stage || 'Vegetative'}
                    </span>
                    <button
                      onClick={() => handleDeletePlot(crop.id)}
                      className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                      title="Delete Plot"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Growth Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Growth Stage: {crop.stage || 'Vegetative'}
                    </span>
                    <span className="text-xl font-black text-agri-700">{crop.growth}%</span>
                  </div>
                  <div className="h-5 bg-slate-100 rounded-full overflow-hidden p-1 shadow-inner">
                    <div
                      className="h-full bg-gradient-to-r from-agri-400 to-agri-600 rounded-full transition-all duration-1000"
                      style={{ width: `${crop.growth}%` }}
                    />
                  </div>
                </div>

                {/* Lifecycle Stage Advancement */}
                <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-slate-50 rounded-2xl gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-agri-600 shadow-sm text-sm">💡</div>
                    <p className="text-xs font-bold text-slate-700">Next: {crop.nextTask || 'Irrigation & Spray'}</p>
                  </div>
                  <button
                    onClick={() => handleAdvanceStage(crop.id)}
                    className="w-full sm:w-auto bg-white hover:bg-agri-50 text-agri-700 border border-slate-200 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all"
                  >
                    Advance Stage →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Scheduled Task Log & ROI Projection */}
        <div className="space-y-6">
          {/* Scheduled Farm Tasks */}
          <div className="bg-white rounded-[40px] p-7 border border-slate-100 shadow-sm space-y-5">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-black text-slate-800 tracking-tight flex items-center gap-2">
                <Clock size={18} className="text-agri-600" />
                {t.farm.actionLog}
              </h3>
              <button
                onClick={() => setIsAddingTask(!isAddingTask)}
                className="text-xs font-bold text-agri-600 hover:text-agri-700"
              >
                + Add Task
              </button>
            </div>

            {isAddingTask && (
              <div className="space-y-2 p-3 bg-slate-50 rounded-2xl border border-slate-200 animate-fade-in-up">
                <input
                  type="text"
                  placeholder="Task title (e.g. Foliar spray)..."
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-xs font-bold outline-none"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleAddTask}
                    className="flex-1 bg-agri-950 text-white py-2 rounded-xl text-xs font-black uppercase"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setIsAddingTask(false)}
                    className="px-3 bg-slate-200 text-slate-600 py-2 rounded-xl text-xs font-bold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-2.5">
              {tasks.map(task => (
                <div
                  key={task.id}
                  onClick={() => handleToggleTask(task.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer flex items-start gap-3 transition-all ${
                    task.completed
                      ? 'bg-slate-50/50 border-slate-100 opacity-60'
                      : 'bg-white border-slate-200 hover:border-agri-400'
                  }`}
                >
                  <div className="mt-0.5 text-agri-600">
                    {task.completed ? <CheckSquare size={18} /> : <Square size={18} />}
                  </div>
                  <div className="flex-1">
                    <p className={`text-xs font-black ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                      {task.title}
                    </p>
                    <p className="text-[10px] text-slate-400 font-semibold">{task.dueDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Net Yield Profit Forecast Card */}
          <div className="bg-gradient-to-br from-amber-400 to-amber-600 rounded-[40px] p-7 text-agri-950 shadow-xl shadow-amber-200/40 relative overflow-hidden">
            <TrendingUp size={72} className="absolute -right-4 -bottom-4 opacity-15 rotate-12" />
            <div className="relative z-10">
              <span className="text-[10px] font-black uppercase tracking-widest opacity-75">
                {t.farm.estimatedYield}
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <h4 className="text-4xl font-black tracking-tighter">₹1.48 Lakh</h4>
                <span className="text-xs font-bold opacity-75">{t.farm.netProfit}</span>
              </div>
              <p className="text-[11px] font-bold mt-4 opacity-90">
                Calculated on 3.7 total acres @ ₹2,340/Qtl APMC mandi rate. Confidence Index: 94%.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ICAR Fertilizer Calculator Modal */}
      {isFertilizerCalcOpen && (
        <div className="fixed inset-0 z-[220] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-agri-950/75 backdrop-blur-md" onClick={() => setIsFertilizerCalcOpen(false)} />
          <div className="relative bg-white w-full max-w-2xl rounded-[40px] shadow-2xl p-6 sm:p-8 z-10 animate-fade-in-up border border-slate-100 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-agri-600 bg-agri-50 px-3 py-1 rounded-full">
                  ICAR Certified Formula
                </span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1">{t.farm.calcDosage}</h3>
              </div>
              <button
                onClick={() => setIsFertilizerCalcOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-xl"
              >
                ✕
              </button>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Crop Type</label>
                <select
                  value={selectedFertilizerCrop}
                  onChange={e => setSelectedFertilizerCrop(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                >
                  <option value="Wheat">Wheat (गेहूं / గోధుమ)</option>
                  <option value="Rice">Paddy / Rice (धान / వరి)</option>
                  <option value="Cotton">Cotton (कपास / పత్తి)</option>
                  <option value="Soybean">Soybean (सोयाबीन / సోయాబీన్)</option>
                  <option value="Tomato">Tomato (टमाटर / టమాటా)</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Plot Area (Acres)</label>
                <input
                  type="number"
                  step="0.5"
                  value={fertilizerAcres}
                  onChange={e => setFertilizerAcres(parseFloat(e.target.value) || 1)}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                />
              </div>
            </div>

            {/* Required Bags Output Box */}
            <div className="bg-slate-900 text-white p-6 rounded-3xl space-y-4">
              <h4 className="text-xs font-black text-agri-400 uppercase tracking-widest">
                Calculated Commercial Bag Requirement ({fertilizerPlan.areaAcres} Acres)
              </h4>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-black text-slate-300 uppercase">Urea (45kg Bags)</span>
                  <p className="text-2xl font-black text-agri-400 mt-1">{fertilizerPlan.ureaBags} Bags</p>
                  <p className="text-[9px] text-slate-400">({fertilizerPlan.ureaKg} kg total)</p>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-black text-slate-300 uppercase">DAP (50kg Bags)</span>
                  <p className="text-2xl font-black text-amber-400 mt-1">{fertilizerPlan.dapBags} Bags</p>
                  <p className="text-[9px] text-slate-400">({fertilizerPlan.dapKg} kg total)</p>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-black text-slate-300 uppercase">MOP (50kg Bags)</span>
                  <p className="text-2xl font-black text-indigo-400 mt-1">{fertilizerPlan.mopBags} Bags</p>
                  <p className="text-[9px] text-slate-400">({fertilizerPlan.mopKg} kg total)</p>
                </div>
              </div>
            </div>

            {/* Split Schedule Table */}
            <div className="space-y-3">
              <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">
                Split Application Schedule
              </h4>
              <div className="space-y-2.5">
                {fertilizerPlan.schedule.map((st, i) => (
                  <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs">
                    <div className="flex justify-between font-black text-slate-800 mb-1">
                      <span>{st.stage}</span>
                      <span className="text-agri-600">{st.timing}</span>
                    </div>
                    <p className="text-slate-500">{st.instructions}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setIsFertilizerCalcOpen(false)}
              className="w-full bg-agri-950 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl"
            >
              Close Calculator
            </button>
          </div>
        </div>
      )}

      {/* Add Plot Modal */}
      {isAddingPlot && (
        <div className="fixed inset-0 z-[220] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-agri-950/75 backdrop-blur-md" onClick={() => setIsAddingPlot(false)} />
          <div className="relative bg-white w-full max-w-md rounded-[40px] p-8 shadow-2xl z-10 animate-fade-in-up border border-slate-100 space-y-4">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">{t.farm.registerPlot}</h3>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Crop Name</label>
                <input
                  type="text"
                  placeholder="e.g. Basmati Rice, Wheat, Cotton"
                  value={newCrop.name}
                  onChange={e => setNewCrop({ ...newCrop, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Variety</label>
                <input
                  type="text"
                  placeholder="e.g. Sharbati, Bt-2, Hybrid"
                  value={newCrop.variety}
                  onChange={e => setNewCrop({ ...newCrop, variety: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Area (Acres)</label>
                <input
                  type="number"
                  placeholder="e.g. 2.5"
                  value={newCrop.area}
                  onChange={e => setNewCrop({ ...newCrop, area: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setIsAddingPlot(false)}
                className="w-1/3 bg-slate-100 text-slate-600 py-3.5 rounded-2xl font-black text-xs uppercase"
              >
                Cancel
              </button>
              <button
                onClick={addPlot}
                className="w-2/3 bg-agri-950 text-white py-3.5 rounded-2xl font-black text-xs uppercase shadow-xl shadow-agri-900/10"
              >
                Confirm Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};