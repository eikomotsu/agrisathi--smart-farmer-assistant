import React, { useState } from 'react';
import { User, Menu, ShoppingCart, X, Trash2, PackageOpen, ArrowRight, Languages, PhoneCall, Globe } from 'lucide-react';
import { CartItem, Language, FarmerProfile } from '../types';
import { translations } from '../services/i18n';

interface HeaderProps {
  title: string;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onMenuClick: () => void;
  cartItems: CartItem[];
  onCartOpen: () => void;
  isCartOpen: boolean;
  onCartClose: () => void;
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  onOpenCheckout: () => void;
  onOpenProfile: () => void;
  farmerProfile: FarmerProfile;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  lang,
  onLanguageChange,
  onMenuClick,
  cartItems,
  onCartOpen,
  isCartOpen,
  onCartClose,
  onRemoveFromCart,
  onClearCart,
  onOpenCheckout,
  onOpenProfile,
  farmerProfile,
}) => {
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const t = translations[lang] || translations.en;
  const cartCount = cartItems.length;

  const subtotal = cartItems.reduce((sum, item) => {
    const price = typeof item.price === 'number' ? item.price : 0;
    return sum + price;
  }, 0);

  const languagesList: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'hi', label: 'Hindi', native: 'हिंदी' },
    { code: 'te', label: 'Telugu', native: 'తెలుగు' },
    { code: 'mr', label: 'Marathi', native: 'मराठी' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] glass-pro border-b border-white/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          {/* Left Brand Identity */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <button
              onClick={onMenuClick}
              className="p-3 hover:bg-agri-50 rounded-2xl transition-all md:hidden text-slate-600 active:scale-90"
              aria-label="Toggle menu"
            >
              <Menu size={24} />
            </button>

            <div className="flex items-center gap-3.5 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="relative">
                <div className="absolute inset-0 bg-agri-600 blur-lg opacity-25 group-hover:opacity-45 transition-opacity" />
                <div className="w-12 h-12 bg-agri-950 rounded-2xl flex items-center justify-center shadow-2xl relative z-10 overflow-hidden border border-white/10">
                  <div className="absolute top-0 right-0 w-6 h-6 bg-amber-400/25 rounded-full -mr-2 -mt-2" />
                  <span className="text-2xl animate-float">🌾</span>
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-black tracking-tighter text-slate-900 leading-none mb-0.5">
                  AgriSathi <span className="text-amber-500 italic">Pro</span>
                </h1>
                <p className="text-[9px] font-black text-agri-600 uppercase tracking-[0.2em]">
                  {t.appSubtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Right Action Center */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Language Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-slate-200 text-xs font-black text-slate-700 hover:border-agri-500 shadow-sm transition-all active:scale-95"
              >
                <Globe size={15} className="text-agri-600" />
                <span className="uppercase">{lang}</span>
              </button>

              {isLangMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsLangMenuOpen(false)} />
                  <div className="absolute right-0 mt-2 w-44 bg-white rounded-3xl shadow-2xl border border-slate-100 p-2 z-50 animate-fade-in-up space-y-1">
                    {languagesList.map(item => (
                      <button
                        key={item.code}
                        onClick={() => {
                          onLanguageChange(item.code);
                          setIsLangMenuOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center justify-between ${
                          lang === item.code ? 'bg-agri-950 text-white font-black' : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{item.native}</span>
                        <span className="text-[10px] opacity-60 uppercase">{item.code}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* 24x7 Kisan Call Center Quick Button */}
            <a
              href="tel:18001801551"
              className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 bg-agri-50 hover:bg-agri-100 text-agri-800 rounded-2xl text-xs font-black transition-all border border-agri-200"
              title="Kisan Call Center: 1800-180-1551"
            >
              <PhoneCall size={14} className="text-agri-600 animate-pulse" />
              <span>1800-180-1551</span>
            </a>

            {/* Shopping Cart Drawer Trigger */}
            <button
              onClick={onCartOpen}
              className="p-3 bg-white border border-slate-200 hover:border-agri-500 rounded-2xl relative text-slate-700 hover:text-agri-600 transition-all active:scale-90 shadow-sm"
              aria-label={`Open cart with ${cartCount} items`}
            >
              <ShoppingCart size={20} strokeWidth={2.2} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-rose-500 text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white animate-bounce shadow-md">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Profile Button */}
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2.5 pl-1 pr-3 py-1 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-agri-500 transition-all active:scale-95 group"
            >
              <div className="w-8 h-8 rounded-xl bg-agri-950 flex items-center justify-center text-amber-400 font-bold text-sm shadow-md group-hover:rotate-6 transition-transform">
                👨‍🌾
              </div>
              <span className="hidden md:block text-xs font-black text-slate-800 truncate max-w-[90px]">
                {farmerProfile.name.split(' ')[0]}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[200] flex justify-end" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-agri-950/60 backdrop-blur-sm"
            onClick={onCartClose}
          />

          <div
            className="relative w-full max-w-md h-full bg-white flex flex-col shadow-2xl z-10 animate-slide-in-right"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-slate-100">
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">{t.cart.title}</h2>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                  {cartCount === 0 ? t.cart.emptyTitle : `${cartCount} item${cartCount > 1 ? 's' : ''}`}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {cartCount > 0 && (
                  <button
                    onClick={onClearCart}
                    className="p-2.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                    title="Clear all"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
                <button
                  onClick={onCartClose}
                  className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-3.5">
              {cartCount === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-5 text-center py-20">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100">
                    <PackageOpen size={36} className="text-slate-300" />
                  </div>
                  <div>
                    <p className="text-xl font-black text-slate-700 tracking-tight">{t.cart.emptyTitle}</p>
                    <p className="text-xs font-medium text-slate-400 mt-1 max-w-xs">{t.cart.emptyDesc}</p>
                  </div>
                </div>
              ) : (
                cartItems.map(item => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-4 bg-slate-50 rounded-3xl border border-slate-100 group"
                  >
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm shrink-0 border border-slate-100">
                      {item.image}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-black text-slate-800 text-xs leading-tight truncate">{item.name}</p>
                      <span className="text-[9px] font-bold text-agri-600 bg-agri-50 px-2 py-0.5 rounded-md inline-block mt-0.5">
                        {item.type}
                      </span>
                      <p className="text-base font-black text-slate-900 mt-1">
                        {typeof item.price === 'number' ? `₹${item.price.toLocaleString('en-IN')}` : item.price}
                      </p>
                    </div>
                    <button
                      onClick={() => onRemoveFromCart(item.id)}
                      className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all shrink-0"
                      title="Remove item"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cartCount > 0 && (
              <div className="px-8 py-6 border-t border-slate-100 space-y-4 bg-slate-50/50">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{t.cart.subtotal}</span>
                  <span className="text-2xl font-black text-slate-900">
                    {subtotal > 0 ? `₹${subtotal.toLocaleString('en-IN')}` : 'Rental Item Included'}
                  </span>
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {t.cart.taxesNotice}
                </p>
                <button
                  onClick={() => {
                    onCartClose();
                    onOpenCheckout();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-agri-950 hover:bg-agri-800 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 shadow-xl shadow-agri-900/10"
                >
                  {t.cart.proceedCheckout} <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};