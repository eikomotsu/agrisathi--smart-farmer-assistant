import React, { useState, useEffect } from 'react';
import { 
  Home, 
  ShoppingCart, 
  Sprout, 
  Users, 
  Menu,
  ScanLine,
  Landmark,
  MessageSquare,
  CheckCircle,
  X
} from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { Marketplace } from './components/Marketplace';
import { DiseaseDetector } from './components/DiseaseDetector';
import { ExpertChat } from './components/ExpertChat';
import { FarmManagement } from './components/FarmManagement';
import { Schemes } from './components/Schemes';
import { CommunityForum } from './components/CommunityForum';
import { Header } from './components/Header';
import { CheckoutModal } from './components/CheckoutModal';
import { ProfileModal } from './components/ProfileModal';
import { usePersistentState } from './hooks/usePersistentState';
import { CartItem, Language, FarmerProfile, View } from './types';
import { translations } from './services/i18n';

const DEFAULT_FARMER_PROFILE: FarmerProfile = {
  name: 'Yashwanth Navari',
  phone: '+91 98765 43210',
  village: 'Shivaji Nagar',
  district: 'Nagpur',
  state: 'Maharashtra',
  landholdingAcres: 3.7,
  soilType: 'Black Cotton Soil',
  primaryCrops: ['Sharbati Wheat', 'Bt Cotton', 'Soyabean'],
  kccNumber: 'KCC-MAH-992014',
  preferredLanguage: 'en',
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = usePersistentState<Language>('agrisathi_lang', 'en');
  const [farmerProfile, setFarmerProfile] = usePersistentState<FarmerProfile>('agrisathi_profile', DEFAULT_FARMER_PROFILE);

  // Global Persistent States
  const [cartItems, setCartItems] = usePersistentState<CartItem[]>('agrisathi_cart_items', []);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Toast Notification System
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const [crops, setCrops] = usePersistentState('agrisathi_crops', [
    { id: 1, name: 'Premium Wheat', variety: 'Sharbati', area: '2.5 Acres', planted: 'Oct 12', status: 'Healthy', growth: 65, stage: 'Vegetative', nextTask: 'First Top Dressing Urea' },
    { id: 2, name: 'Cotton', variety: 'Bt Cotton', area: '1.2 Acres', planted: 'Jun 01', status: 'Warning', growth: 85, stage: 'Flowering', nextTask: 'Sticky Trap Monitoring' },
  ]);

  const t = translations[language] || translations.en;

  const handleAddToCart = (item: CartItem) => {
    setCartItems(prev => [...prev, item]);
    showToast(language === 'hi' ? `${item.name} कार्ट में जोड़ा गया!` : `Added ${item.name} to cart!`);
  };

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return (
          <Dashboard
            onViewChange={setCurrentView}
            lang={language}
            onLanguageChange={setLanguage}
            onShowToast={showToast}
          />
        );
      case View.MARKETPLACE:
        return (
          <Marketplace
            lang={language}
            onAddToCart={handleAddToCart}
            onShowToast={showToast}
          />
        );
      case View.DISEASE_DETECTION:
        return (
          <DiseaseDetector
            lang={language}
            onOpenMarketplace={() => setCurrentView(View.MARKETPLACE)}
            onAddToCart={handleAddToCart}
            onShowToast={showToast}
          />
        );
      case View.EXPERT_CHAT:
        return (
          <ExpertChat
            lang={language}
            onShowToast={showToast}
          />
        );
      case View.FARM_MANAGEMENT:
        return (
          <FarmManagement
            crops={crops}
            setCrops={setCrops}
            lang={language}
            onShowToast={showToast}
          />
        );
      case View.SCHEMES:
        return (
          <Schemes
            onBack={() => setCurrentView(View.DASHBOARD)}
            lang={language}
            onShowToast={showToast}
          />
        );
      case View.COMMUNITY_CHOPAL:
        return (
          <CommunityForum
            lang={language}
            onShowToast={showToast}
          />
        );
      default:
        return (
          <Dashboard
            onViewChange={setCurrentView}
            lang={language}
            onLanguageChange={setLanguage}
            onShowToast={showToast}
          />
        );
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: View; icon: React.ElementType; label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setIsMobileMenuOpen(false);
      }}
      className={`relative flex flex-col items-center justify-center py-1 px-3 transition-all duration-300 ${
        currentView === view 
          ? 'text-agri-600 scale-110' 
          : 'text-slate-400 hover:text-agri-500'
      }`}
    >
      <Icon size={21} className={currentView === view ? 'drop-shadow-[0_0_8px_rgba(22,163,74,0.35)]' : ''} />
      <span className="text-[10px] font-black mt-1 tracking-tight">{label}</span>
      {currentView === view && (
        <span className="absolute -bottom-1 w-1.5 h-1.5 bg-agri-600 rounded-full animate-pulse" />
      )}
    </button>
  );

  return (
    <div className="flex flex-col h-screen overflow-hidden selection:bg-agri-100 selection:text-agri-900">
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[300] bg-agri-950 text-white px-6 py-3.5 rounded-full shadow-2xl border border-white/20 flex items-center gap-3 animate-fade-in-up">
          <CheckCircle size={18} className="text-amber-400 shrink-0" />
          <span className="text-xs font-black tracking-wide">{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-white/60 hover:text-white pl-2">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Header */}
      <Header 
        title="AgriSathi"
        lang={language}
        onLanguageChange={setLanguage}
        onMenuClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        cartItems={cartItems}
        onCartOpen={() => setIsCartOpen(true)}
        isCartOpen={isCartOpen}
        onCartClose={() => setIsCartOpen(false)}
        onRemoveFromCart={(id) => setCartItems(prev => prev.filter(item => item.id !== id))}
        onClearCart={() => setCartItems([])}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        farmerProfile={farmerProfile}
      />

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[150] flex md:hidden">
          <div className="fixed inset-0 bg-agri-950/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="relative w-3/4 max-w-xs h-full bg-white p-6 shadow-2xl flex flex-col justify-between z-10 animate-fade-in-up">
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <span className="text-3xl">🌾</span>
                <div>
                  <h3 className="font-black text-slate-900 leading-none">AgriSathi Pro</h3>
                  <p className="text-[10px] font-bold text-agri-600 uppercase mt-1">Navigation Menu</p>
                </div>
              </div>

              <div className="space-y-2">
                {[
                  { view: View.DASHBOARD, label: t.nav.home, icon: Home },
                  { view: View.MARKETPLACE, label: t.nav.market, icon: ShoppingCart },
                  { view: View.DISEASE_DETECTION, label: t.nav.scan, icon: ScanLine },
                  { view: View.EXPERT_CHAT, label: t.nav.experts, icon: Users },
                  { view: View.FARM_MANAGEMENT, label: t.nav.farm, icon: Sprout },
                  { view: View.SCHEMES, label: t.nav.schemes, icon: Landmark },
                  { view: View.COMMUNITY_CHOPAL, label: t.nav.chopal, icon: MessageSquare },
                ].map(item => (
                  <button
                    key={item.view}
                    onClick={() => {
                      setCurrentView(item.view);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-xs font-black transition-all ${
                      currentView === item.view ? 'bg-agri-950 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <item.icon size={18} />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase">AgriSathi V2.0 • Indian Agriculture</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area - Scrollable */}
      <main className="flex-1 overflow-y-auto no-scrollbar pt-24 pb-32">
        <div className="max-w-5xl mx-auto w-full page-transition px-4">
           {renderView()}
        </div>
      </main>

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal
          cartItems={cartItems}
          lang={language}
          onClose={() => setIsCheckoutOpen(false)}
          onClearCart={() => setCartItems([])}
        />
      )}

      {/* Profile & Settings Modal */}
      {isProfileOpen && (
        <ProfileModal
          profile={farmerProfile}
          onSaveProfile={setFarmerProfile}
          lang={language}
          onClose={() => setIsProfileOpen(false)}
          onShowToast={showToast}
        />
      )}

      {/* Bottom Floating Navigation Bar */}
      <div className="fixed bottom-5 left-0 right-0 px-4 sm:px-6 z-50 pointer-events-none">
        <nav className="max-w-xl mx-auto glass rounded-full shadow-2xl border border-white/60 px-4 sm:px-6 py-2 pointer-events-auto flex justify-around items-center">
          <div className="flex gap-2 sm:gap-4">
            <NavItem view={View.DASHBOARD} icon={Home} label={t.nav.home} />
            <NavItem view={View.MARKETPLACE} icon={ShoppingCart} label={t.nav.market} />
            <NavItem view={View.SCHEMES} icon={Landmark} label={t.nav.schemes} />
          </div>
          
          {/* Central AI Vision Diagnosis Shutter Button */}
          <div className="relative -top-3">
            <div className="absolute inset-0 bg-agri-500 rounded-full blur-xl opacity-30 animate-pulse" />
            <button
              onClick={() => setCurrentView(View.DISEASE_DETECTION)}
              className="relative flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-agri-700 via-agri-600 to-agri-400 rounded-full shadow-[0_8px_20px_rgba(21,128,61,0.45)] text-white border-4 border-white active:scale-90 transition-transform hover:rotate-12"
              title={t.nav.scan}
            >
              <ScanLine size={26} strokeWidth={2.5} />
            </button>
          </div>

          <div className="flex gap-2 sm:gap-4">
            <NavItem view={View.EXPERT_CHAT} icon={Users} label={t.nav.experts} />
            <NavItem view={View.FARM_MANAGEMENT} icon={Sprout} label={t.nav.farm} />
            <NavItem view={View.COMMUNITY_CHOPAL} icon={MessageSquare} label={t.nav.chopal} />
          </div>
        </nav>
      </div>
    </div>
  );
};

export default App;