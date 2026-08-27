import React, { useState, useRef, useEffect } from 'react';
import { Camera, RefreshCw, Loader2, CheckCircle2, AlertCircle, Share2, Printer, ChevronRight, Volume2, VolumeX, History, ShoppingCart, Video, VideoOff } from 'lucide-react';
import { analyzePlantDisease } from '../services/geminiService';
import { speakText, stopAllSpeech } from '../services/speechService';
import { Language, DiseaseDiagnosis, CartItem } from '../types';
import { translations } from '../services/i18n';
import { usePersistentState } from '../hooks/usePersistentState';
import ReactMarkdown from 'react-markdown';

interface DiseaseDetectorProps {
  lang?: Language;
  onOpenMarketplace: () => void;
  onAddToCart?: (item: CartItem) => void;
  onShowToast?: (msg: string) => void;
}

export const DiseaseDetector: React.FC<DiseaseDetectorProps> = ({
  lang = 'en',
  onOpenMarketplace,
  onAddToCart,
  onShowToast,
}) => {
  const t = translations[lang] || translations.en;
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosis, setDiagnosis] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Live Camera state
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Persistent Scan History
  const [scanHistory, setScanHistory] = usePersistentState<Array<{ id: string; date: string; crop: string; status: string; preview: string }>>('agrisathi_scan_history', [
    { id: 'scan-1', date: '22 Oct 2024', crop: 'Sharbati Wheat', status: 'Yellow Rust Treated', preview: '🌾' },
    { id: 'scan-2', date: '18 Oct 2024', crop: 'Bt Cotton', status: 'Healthy Crop', preview: '🌿' },
  ]);

  // Clean up camera on unmount
  useEffect(() => {
    return () => {
      stopCamera();
      stopAllSpeech();
    };
  }, []);

  const startCamera = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCameraActive(true);
    } catch (err) {
      console.warn('Camera access denied or unavailable:', err);
      setError('Could not access device camera. Please upload an image file instead.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      setImage(dataUrl);
      setDiagnosis(null);
      setError(null);
      stopCamera();
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setDiagnosis(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    setError(null);
    stopAllSpeech();
    setIsSpeaking(false);

    try {
      const result = await analyzePlantDisease(image, lang);
      setDiagnosis(result);

      // Save to scan history
      const newScan = {
        id: `scan-${Date.now()}`,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        crop: 'Wheat / Field Crop',
        status: 'Diagnosis Completed',
        preview: '🔬',
      };
      setScanHistory([newScan, ...scanHistory.slice(0, 5)]);

      if (onShowToast) {
        onShowToast(lang === 'hi' ? 'एआई रोग निदान रिपोर्ट तैयार है!' : 'AI crop diagnosis generated!');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleToggleVoice = () => {
    if (isSpeaking) {
      stopAllSpeech();
      setIsSpeaking(false);
    } else if (diagnosis) {
      setIsSpeaking(true);
      speakText(
        diagnosis,
        lang,
        () => setIsSpeaking(true),
        () => setIsSpeaking(false)
      );
    }
  };

  const handleAddToCartQuick = () => {
    if (onAddToCart) {
      onAddToCart({
        id: `cure-${Date.now()}`,
        name: 'Propiconazole 25% EC Pro (Crop Shield)',
        price: 850,
        image: '🧪',
        type: 'Chemicals / Fungicide',
      });
      if (onShowToast) {
        onShowToast(lang === 'hi' ? 'दवा कार्ट में जोड़ी गई!' : 'Treatment cure added to cart!');
      }
    }
  };

  const reset = () => {
    setImage(null);
    setDiagnosis(null);
    setError(null);
    stopCamera();
    stopAllSpeech();
    setIsSpeaking(false);
  };

  return (
    <div className="space-y-8 pb-32 animate-fade-in-up">
      {/* Title Header */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <div className="flex items-center justify-center gap-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-agri-600 bg-agri-100 px-3 py-1 rounded-full">
            Multimodal Vision AI 2.0
          </span>
        </div>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">{t.disease.title}</h2>
        <p className="text-slate-500 font-medium text-sm px-4">{t.disease.subtitle}</p>
      </div>

      {/* Live Camera Viewport */}
      {isCameraActive ? (
        <div className="relative rounded-[40px] overflow-hidden shadow-2xl bg-black aspect-square sm:aspect-video mx-2 border-4 border-agri-500">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 border-2 border-dashed border-white/50 m-8 rounded-3xl pointer-events-none flex items-center justify-center">
            <span className="text-white/80 text-xs font-black bg-black/40 px-3 py-1 rounded-full uppercase tracking-widest">
              Align affected leaf within frame
            </span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center z-10">
            <button
              onClick={stopCamera}
              className="bg-white/20 backdrop-blur-md text-white px-5 py-3 rounded-2xl font-black text-xs uppercase hover:bg-white/30 transition-all"
            >
              <VideoOff size={18} className="inline mr-1.5" /> {t.disease.closeCamera}
            </button>
            <button
              onClick={capturePhoto}
              className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-agri-700 shadow-2xl border-4 border-agri-500 active:scale-90 transition-transform"
            >
              <Camera size={30} />
            </button>
            <div className="w-20" />
          </div>
        </div>
      ) : !image ? (
        /* Upload & Action Card */
        <div className="space-y-6 mx-2">
          <div
            onClick={() => fileInputRef.current?.click()}
            className="group relative cursor-pointer"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-agri-400 to-agri-600 rounded-[40px] blur opacity-25 group-hover:opacity-45 transition duration-500" />
            <div className="relative bg-white border-2 border-dashed border-slate-200 rounded-[40px] p-10 sm:p-14 flex flex-col items-center gap-6 hover:border-agri-500 transition-all hover:bg-agri-50/20">
              <div className="w-24 h-24 bg-agri-100 rounded-3xl flex items-center justify-center text-agri-600 group-hover:scale-110 transition-transform duration-500 group-hover:rotate-6">
                <Camera size={44} strokeWidth={1.75} />
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-black text-slate-800 tracking-tight">{t.disease.uploadTitle}</h3>
                <p className="text-sm text-slate-500 font-medium mt-1">{t.disease.uploadDesc}</p>
              </div>

              <div className="flex flex-wrap gap-3 justify-center">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  className="bg-slate-900 text-white px-7 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-agri-700 transition-all shadow-xl active:scale-95"
                >
                  {t.disease.selectImage}
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    startCamera();
                  }}
                  className="bg-agri-600 text-white px-7 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-agri-500 transition-all shadow-xl active:scale-95 flex items-center gap-2"
                >
                  <Video size={16} /> {t.disease.takeLivePhoto}
                </button>
              </div>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
            />
          </div>
        </div>
      ) : (
        /* Image Preview & Diagnostic Output */
        <div className="space-y-6 mx-2">
          <div className="relative rounded-[40px] overflow-hidden shadow-2xl border-4 border-white aspect-square sm:aspect-video group bg-slate-900">
            <img
              src={image}
              alt="Target crop"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

            <button
              onClick={reset}
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-3 rounded-2xl text-white hover:bg-white/40 transition-colors border border-white/20 z-10"
              title="Reset Image"
            >
              <RefreshCw size={20} />
            </button>

            {!diagnosis && !isAnalyzing && (
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-black text-white/70 uppercase tracking-widest">Image Status</span>
                  <p className="text-white font-black flex items-center gap-2">
                    Ready for Botanical AI Scan <CheckCircle2 size={16} className="text-agri-400" />
                  </p>
                </div>
                <button
                  onClick={handleAnalyze}
                  className="w-full sm:w-auto bg-agri-600 hover:bg-agri-500 text-white font-black px-8 py-4 rounded-2xl shadow-xl transition-all animate-bounce text-xs uppercase tracking-wider"
                >
                  {t.disease.startDiagnosis}
                </button>
              </div>
            )}

            {isAnalyzing && (
              <div className="absolute inset-0 bg-slate-900/75 backdrop-blur-md flex flex-col items-center justify-center text-white">
                <div className="relative">
                  <div className="w-20 h-20 border-4 border-agri-500/20 rounded-full animate-spin" />
                  <div className="absolute inset-0 border-t-4 border-agri-500 rounded-full animate-spin" />
                  <Loader2 size={36} className="absolute inset-0 m-auto animate-pulse text-agri-400" />
                </div>
                <p className="mt-6 font-black tracking-widest uppercase text-sm animate-pulse text-center">
                  {t.disease.analyzing}
                </p>
              </div>
            )}
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-100 p-4 rounded-3xl flex items-center gap-3 text-rose-600 animate-fade-in-up">
              <AlertCircle size={20} />
              <p className="text-sm font-bold">{error}</p>
            </div>
          )}

          {diagnosis && (
            <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden animate-fade-in-up">
              {/* Diagnosis Header */}
              <div className="bg-agri-950 p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-white">
                <div>
                  <h4 className="text-2xl font-black tracking-tight">ICAR Pathology Report</h4>
                  <p className="text-[10px] uppercase font-black text-agri-400 tracking-widest mt-1">
                    {t.disease.verifiedBadge}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleToggleVoice}
                    className={`px-4 py-2.5 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all ${
                      isSpeaking ? 'bg-amber-400 text-agri-950 animate-pulse' : 'bg-white/10 hover:bg-white/20 text-white'
                    }`}
                  >
                    {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    <span>{isSpeaking ? t.disease.stopAudio : t.disease.listenAudio}</span>
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="p-2.5 bg-white/10 hover:bg-white/20 rounded-2xl text-white transition-all"
                    title="Print / Save Report"
                  >
                    <Printer size={18} />
                  </button>
                </div>
              </div>

              {/* Diagnosis Body Markdown */}
              <div className="p-6 sm:p-10 prose prose-slate prose-headings:font-display prose-headings:font-black prose-p:font-medium prose-p:text-slate-600 max-w-none">
                <ReactMarkdown>{diagnosis}</ReactMarkdown>

                {/* Direct 1-Click Treatment & Supply Order Strip */}
                <div className="mt-12 pt-8 border-t border-slate-100">
                  <div className="bg-gradient-to-r from-agri-50 to-emerald-50 p-6 rounded-3xl border border-agri-100 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-agri-700 bg-agri-100 px-3 py-1 rounded-full">
                        Recommended Agro-Chemical
                      </span>
                      <h5 className="text-base font-black text-slate-800 mt-2">Propiconazole 25% EC / Bio-Shield</h5>
                      <p className="text-xs text-slate-500 font-medium">Certified ICAR formulation available for direct village delivery.</p>
                    </div>

                    <div className="flex gap-2.5 w-full md:w-auto">
                      <button
                        onClick={handleAddToCartQuick}
                        className="flex-1 md:flex-initial flex items-center justify-center gap-2 bg-agri-600 hover:bg-agri-500 text-white px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all"
                      >
                        <ShoppingCart size={16} /> {t.disease.addToCart} (₹850)
                      </button>
                      <button
                        onClick={onOpenMarketplace}
                        className="flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-agri-950 text-white px-5 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all"
                      >
                        Marketplace <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Recent Scan History */}
      <div className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm mx-2 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
            <History size={18} className="text-agri-600" /> {t.disease.scanHistory}
          </h3>
          <span className="text-xs font-bold text-slate-400">Total Scans: {scanHistory.length}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {scanHistory.map(scan => (
            <div key={scan.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{scan.preview}</span>
                <div>
                  <h4 className="text-xs font-black text-slate-800">{scan.crop}</h4>
                  <p className="text-[10px] text-slate-400 font-semibold">{scan.date} • {scan.status}</p>
                </div>
              </div>
              <span className="text-[9px] font-black text-agri-600 bg-agri-100 px-2 py-0.5 rounded-full uppercase">
                Archived
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};