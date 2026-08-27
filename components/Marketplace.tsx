import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Filter, Star, Truck, ShieldCheck, Tag, MapPin, TrendingUp, TrendingDown, Minus, Plus, Phone, Bell, Calendar, ChevronRight, X, Info } from 'lucide-react';
import { Product, MandiRate, FarmerListing, CartItem, Language } from '../types';
import { translations } from '../services/i18n';
import { usePersistentState } from '../hooks/usePersistentState';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface MarketplaceProps {
  lang?: Language;
  onAddToCart: (item: CartItem) => void;
  onShowToast?: (msg: string) => void;
}

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Eco-Friendly Urea 46% N (45kg)',
    price: 450,
    rating: 4.9,
    type: 'Fertilizer',
    category: 'fertilizer',
    image: '🌱',
    discount: 'Govt Subsidized',
    seller: 'AgriCorp National Co-op',
    location: 'Nagpur Hub',
    description: 'Neem-coated slow-release granular urea for enhanced nitrogen uptake efficiency.',
    dosage: '35 kg / acre as top dressing',
    specs: ['46% Nitrogen', 'Neem Coated', 'ISO 9001 Certified'],
  },
  {
    id: '2',
    name: 'Certified Sharbati Wheat Seeds (40kg)',
    price: 1350,
    rating: 4.9,
    type: 'Seeds',
    category: 'seeds',
    image: '🌾',
    discount: '98% Germination',
    seller: 'Kisan Beej Kendra',
    location: 'Amravati',
    description: 'High-yielding golden grain wheat variety resistant to Yellow Stripe Rust.',
    dosage: '40 kg seed per acre with seed drill',
    specs: ['Treated with Trichoderma', 'Moisture <12%', 'Yield 22-25 Qtl/Acre'],
  },
  {
    id: '3',
    name: 'John Deere 5050D (50 HP) Tractor Rental',
    price: '₹2,400/day',
    rating: 4.8,
    type: 'Machinery',
    category: 'machinery',
    image: '🚜',
    discount: 'FREE DIESEL 10L',
    seller: 'Ramesh Patil Custom Hiring Center',
    location: 'Nagpur Rural',
    description: 'Heavy duty 4WD tractor equipped with 9-tyne cultivator and rotavator.',
    isRentable: true,
    specs: ['50 HP PowerTech Engine', 'Includes Operator option', 'GPS Tracked'],
  },
  {
    id: '4',
    name: 'Bio-Shield Organic Fungicide (1 Liter)',
    price: 850,
    rating: 4.7,
    type: 'Organic',
    category: 'organic',
    image: '🧪',
    discount: '10% OFF',
    seller: 'GreenTech Bio Labs',
    location: 'Nashik',
    description: 'Broad spectrum bio-fungicide effective against Blight, Rust, and Powdery Mildew.',
    dosage: '2.5 ml per liter of water',
    specs: ['100% Organic certified', 'Zero residue', 'Safe for pollinators'],
  },
  {
    id: '5',
    name: 'PM-KUSUM 5HP Solar Water Pump System',
    price: 48000,
    rating: 4.9,
    type: 'Solar',
    category: 'solar',
    image: '☀️',
    discount: '60% GOVT SUBSIDY',
    seller: 'Tata Solar Krishi Kendra',
    location: 'Pune',
    description: 'Complete submersible solar pumping setup with 5-year on-site warranty.',
    specs: ['5 HP AC Submersible', '4800 Wp Solar Array', 'Smart Auto-Controller'],
  },
  {
    id: '6',
    name: 'Paddy & Wheat Combine Harvester Rental',
    price: '₹3,800/hour',
    rating: 4.6,
    type: 'Machinery',
    category: 'machinery',
    image: '⚙️',
    discount: 'FAST SLOTS',
    seller: 'Vidarbha Agri Hire',
    location: 'Akola',
    isRentable: true,
    description: 'Multi-crop track combine harvester with minimal grain loss (<1%).',
  },
];

const DEFAULT_MANDI_RATES: MandiRate[] = [
  {
    id: 'm-1',
    commodity: 'Wheat (Sharbati)',
    market: 'Nagpur APMC',
    state: 'Maharashtra',
    minPrice: 2280,
    maxPrice: 2420,
    modalPrice: 2340,
    trend: 'up',
    change: 45,
    lastUpdated: '10 mins ago',
    history: [
      { day: '18 Oct', price: 2220 },
      { day: '19 Oct', price: 2240 },
      { day: '20 Oct', price: 2260 },
      { day: '21 Oct', price: 2290 },
      { day: '22 Oct', price: 2310 },
      { day: '23 Oct', price: 2320 },
      { day: '24 Oct', price: 2340 },
    ],
  },
  {
    id: 'm-2',
    commodity: 'Soyabean (Yellow)',
    market: 'Amravati APMC',
    state: 'Maharashtra',
    minPrice: 4350,
    maxPrice: 4580,
    modalPrice: 4450,
    trend: 'down',
    change: -30,
    lastUpdated: '25 mins ago',
    history: [
      { day: '18 Oct', price: 4520 },
      { day: '19 Oct', price: 4500 },
      { day: '20 Oct', price: 4480 },
      { day: '21 Oct', price: 4490 },
      { day: '22 Oct', price: 4470 },
      { day: '23 Oct', price: 4460 },
      { day: '24 Oct', price: 4450 },
    ],
  },
  {
    id: 'm-3',
    commodity: 'Cotton (Medium Staple)',
    market: 'Warangal Mandi',
    state: 'Telangana',
    minPrice: 6850,
    maxPrice: 7200,
    modalPrice: 7050,
    trend: 'up',
    change: 80,
    lastUpdated: 'Today',
    history: [
      { day: '18 Oct', price: 6900 },
      { day: '19 Oct', price: 6920 },
      { day: '20 Oct', price: 6950 },
      { day: '21 Oct', price: 6990 },
      { day: '22 Oct', price: 7010 },
      { day: '23 Oct', price: 7020 },
      { day: '24 Oct', price: 7050 },
    ],
  },
  {
    id: 'm-4',
    commodity: 'Basmati Paddy (PB-1121)',
    market: 'Karnal APMC',
    state: 'Haryana',
    minPrice: 3800,
    maxPrice: 4150,
    modalPrice: 3950,
    trend: 'stable',
    change: 0,
    lastUpdated: 'Today',
    history: [
      { day: '18 Oct', price: 3940 },
      { day: '19 Oct', price: 3950 },
      { day: '20 Oct', price: 3950 },
      { day: '21 Oct', price: 3960 },
      { day: '22 Oct', price: 3950 },
      { day: '23 Oct', price: 3950 },
      { day: '24 Oct', price: 3950 },
    ],
  },
];

const DEFAULT_FARMER_LISTINGS: FarmerListing[] = [
  {
    id: 'fl-1',
    farmerName: 'Baldev Singh',
    commodity: 'Organic Sharbati Wheat',
    variety: 'C-306 Desi',
    quantityQuintals: 45,
    expectedPricePerQuintal: 2600,
    location: 'Nagpur Rural (12km from APMC)',
    harvestDate: 'Nov 05, 2024',
    phone: '+91 98231 09876',
    timestamp: '2 hours ago',
  },
  {
    id: 'fl-2',
    farmerName: 'Kishan Rao',
    commodity: 'Paddy (BPT-5204)',
    variety: 'Samba Mahsuri',
    quantityQuintals: 80,
    expectedPricePerQuintal: 2350,
    location: 'Warangal Sub-division',
    harvestDate: 'Oct 30, 2024',
    phone: '+91 94401 54321',
    timestamp: 'Yesterday',
  },
];

export const Marketplace: React.FC<MarketplaceProps> = ({
  lang = 'en',
  onAddToCart,
  onShowToast,
}) => {
  const t = translations[lang] || translations.en;
  const [activeTab, setActiveTab] = useState<'buy' | 'mandi' | 'sell'>('buy');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedMandiCommodity, setSelectedMandiCommodity] = useState<MandiRate | null>(DEFAULT_MANDI_RATES[0]);

  // Farmer listings persistent state
  const [farmerListings, setFarmerListings] = usePersistentState<FarmerListing[]>('agrisathi_farmer_listings', DEFAULT_FARMER_LISTINGS);
  const [isPostingListing, setIsPostingListing] = useState(false);
  const [newListing, setNewListing] = useState({
    farmerName: 'Yashwanth Navari',
    commodity: 'Sharbati Wheat',
    variety: 'Type-3',
    quantityQuintals: 30,
    expectedPricePerQuintal: 2400,
    location: 'Nagpur, Maharashtra',
    harvestDate: 'Nov 10, 2024',
    phone: '+91 98765 43210',
  });

  const categories = ['All', 'fertilizer', 'seeds', 'machinery', 'organic', 'solar'];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCat = filterCategory === 'All' || p.category === filterCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handlePostListing = () => {
    if (!newListing.commodity || !newListing.quantityQuintals) return;

    const listing: FarmerListing = {
      id: `fl-${Date.now()}`,
      farmerName: newListing.farmerName,
      commodity: newListing.commodity,
      variety: newListing.variety,
      quantityQuintals: newListing.quantityQuintals,
      expectedPricePerQuintal: newListing.expectedPricePerQuintal,
      location: newListing.location,
      harvestDate: newListing.harvestDate,
      phone: newListing.phone,
      timestamp: 'Just now',
    };

    setFarmerListings([listing, ...farmerListings]);
    setIsPostingListing(false);
    if (onShowToast) onShowToast(lang === 'hi' ? 'आपकी फसल सफलतापूर्वक लिस्ट हो गई!' : 'Harvest listed for verified buyers!');
  };

  return (
    <div className="space-y-8 pb-32 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">{t.market.title}</h2>
          <p className="text-slate-500 font-medium text-sm mt-0.5">{t.market.subtitle}</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-200/60 p-1.5 rounded-2xl border border-slate-200 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('buy')}
            className={`flex-1 sm:flex-initial px-5 py-2 rounded-xl text-xs font-black transition-all ${
              activeTab === 'buy' ? 'bg-white text-agri-700 shadow-md' : 'text-slate-500 hover:text-agri-600'
            }`}
          >
            {t.market.tabMarket}
          </button>
          <button
            onClick={() => setActiveTab('mandi')}
            className={`flex-1 sm:flex-initial px-5 py-2 rounded-xl text-xs font-black transition-all ${
              activeTab === 'mandi' ? 'bg-white text-agri-700 shadow-md' : 'text-slate-500 hover:text-agri-600'
            }`}
          >
            {t.market.tabMandi}
          </button>
          <button
            onClick={() => setActiveTab('sell')}
            className={`flex-1 sm:flex-initial px-5 py-2 rounded-xl text-xs font-black transition-all ${
              activeTab === 'sell' ? 'bg-white text-agri-700 shadow-md' : 'text-slate-500 hover:text-agri-600'
            }`}
          >
            {t.market.tabSell}
          </button>
        </div>
      </div>

      {/* Tab 1: Buy Supplies & Rentals */}
      {activeTab === 'buy' && (
        <div className="space-y-6">
          {/* Search Bar & Category Filter Strip */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-agri-600 transition-colors" size={19} />
              <input
                type="text"
                placeholder={t.market.searchPlaceholder}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-3xl text-sm font-bold focus:ring-4 focus:ring-agri-500/10 focus:border-agri-500 shadow-sm outline-none transition-all"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-5 py-3.5 rounded-3xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all ${
                    filterCategory === cat
                      ? 'bg-agri-600 text-white shadow-xl shadow-agri-600/30'
                      : 'bg-white text-slate-500 border border-slate-200 hover:border-agri-400'
                  }`}
                >
                  {cat === 'All' ? t.market.all : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div
                key={product.id}
                className="group bg-white rounded-[40px] border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 flex flex-col"
              >
                <div
                  onClick={() => setSelectedProduct(product)}
                  className="relative aspect-square sm:aspect-[1.3/1] bg-slate-50 flex items-center justify-center text-7xl group-hover:scale-105 transition-transform duration-700 cursor-pointer"
                >
                  <span className="relative z-10">{product.image}</span>
                  {product.discount && (
                    <div className="absolute top-5 left-5 bg-agri-600 text-white px-3 py-1 rounded-full text-[9px] font-black tracking-widest flex items-center gap-1 shadow-lg shadow-agri-600/20 z-20">
                      <Tag size={11} /> {product.discount}
                    </div>
                  )}
                  <div className="absolute top-5 right-5 w-10 h-10 bg-white/80 backdrop-blur-md rounded-2xl flex items-center justify-center text-amber-500 border border-white/20 z-20">
                    <Star size={18} fill="currentColor" />
                  </div>
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[9px] uppercase font-black tracking-widest text-agri-700 bg-agri-50 px-2.5 py-0.5 rounded-md">
                        {product.type}
                      </span>
                      <span className="flex items-center gap-1 text-slate-400 font-bold text-xs">
                        <MapPin size={12} /> {product.location}
                      </span>
                    </div>

                    <h3
                      onClick={() => setSelectedProduct(product)}
                      className="text-lg font-black text-slate-800 leading-snug hover:text-agri-700 cursor-pointer transition-colors"
                    >
                      {product.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 text-slate-400 font-bold text-[9px] uppercase tracking-wider">
                    <span className="flex items-center gap-1"><Truck size={12} className="text-agri-500" /> {t.market.fastDelivery}</span>
                    <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-agri-500" /> {t.market.guaranteed}</span>
                  </div>

                  <div className="pt-4 border-t border-slate-50 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Price</span>
                      <span className="text-2xl font-black text-slate-900">
                        {typeof product.price === 'number' ? `₹${product.price}` : product.price}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        onAddToCart({
                          id: product.id + '-' + Date.now(),
                          productId: product.id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                          type: product.type,
                        });
                        if (onShowToast) onShowToast(lang === 'hi' ? 'कार्ट में जोड़ा गया!' : 'Added to cart!');
                      }}
                      className="flex-1 flex items-center justify-center gap-2 bg-agri-950 text-white py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-agri-600 transition-all active:scale-90 shadow-lg shadow-slate-200"
                    >
                      <ShoppingCart size={15} /> {t.market.orderNow}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Live APMC Mandi Intelligence */}
      {activeTab === 'mandi' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">{t.market.liveMandi}</h3>
            <span className="text-[10px] font-black text-agri-600 bg-agri-50 px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-agri-600 rounded-full animate-pulse" /> Live Telemetry
            </span>
          </div>

          {/* Mandi Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {DEFAULT_MANDI_RATES.map(rate => (
              <div
                key={rate.id}
                onClick={() => setSelectedMandiCommodity(rate)}
                className={`p-6 rounded-[36px] border cursor-pointer transition-all ${
                  selectedMandiCommodity?.id === rate.id
                    ? 'bg-agri-950 text-white border-agri-900 shadow-xl'
                    : 'bg-white text-slate-800 border-slate-100 hover:border-agri-300'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-2xl">{rate.commodity.includes('Wheat') ? '🌾' : rate.commodity.includes('Soy') ? '🫘' : '⚪'}</span>
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                    selectedMandiCommodity?.id === rate.id
                      ? 'bg-white/10 text-agri-400'
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {rate.market}
                  </span>
                </div>

                <p className={`text-xs font-bold ${selectedMandiCommodity?.id === rate.id ? 'text-slate-300' : 'text-slate-500'}`}>
                  {rate.commodity}
                </p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-black leading-none">₹{rate.modalPrice}</span>
                  <span className={`text-[10px] font-bold ${selectedMandiCommodity?.id === rate.id ? 'text-slate-400' : 'text-slate-400'}`}>
                    {t.market.perQuintal}
                  </span>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center text-[10px] font-black uppercase tracking-wider">
                  <span className="flex items-center gap-1">
                    {rate.trend === 'up' ? <TrendingUp size={13} className="text-agri-400" /> : <TrendingDown size={13} className="text-rose-400" />}
                    {rate.change > 0 ? `+₹${rate.change}` : rate.change < 0 ? `-₹${Math.abs(rate.change)}` : 'Stable'}
                  </span>
                  <span className={selectedMandiCommodity?.id === rate.id ? 'text-agri-400' : 'text-agri-600'}>
                    {rate.lastUpdated}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Historical Mandi Trend Chart */}
          {selectedMandiCommodity && (
            <div className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <h4 className="text-xl font-black text-slate-800 tracking-tight">
                    7-Day Price Trend: {selectedMandiCommodity.commodity}
                  </h4>
                  <p className="text-xs text-slate-400 font-semibold">{selectedMandiCommodity.market} • APMC Daily Settlements</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Range</span>
                  <p className="text-sm font-black text-slate-800">
                    ₹{selectedMandiCommodity.minPrice} – ₹{selectedMandiCommodity.maxPrice} / Qtl
                  </p>
                </div>
              </div>

              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={selectedMandiCommodity.history || []}>
                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} domain={['dataMin - 50', 'dataMax + 50']} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#052e16', borderRadius: '16px', color: '#fff', border: 'none' }}
                      formatter={(val: number) => [`₹${val}/Qtl`, 'Modal Price']}
                    />
                    <Line type="monotone" dataKey="price" stroke="#16a34a" strokeWidth={3} dot={{ r: 4, fill: '#16a34a' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Kisan Direct (Sell Harvest) */}
      {activeTab === 'sell' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-agri-950 to-slate-900 rounded-[40px] p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
            <div className="max-w-xl relative z-10">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 bg-white/10 px-3 py-1 rounded-full">
                Zero Middlemen Platform
              </span>
              <h3 className="text-3xl font-black tracking-tight mt-3">Sell Direct to Verified Millers & Exporters</h3>
              <p className="text-slate-300 font-medium text-xs mt-2 leading-relaxed">
                List your upcoming harvest on AgriSathi to receive direct bids with verified digital escrow payments.
              </p>
            </div>
            <button
              onClick={() => setIsPostingListing(true)}
              className="bg-amber-400 text-agri-950 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-amber-300 transition-all active:scale-95 whitespace-nowrap"
            >
              + {t.market.postListing}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {farmerListings.map(listing => (
              <div key={listing.id} className="bg-white rounded-[36px] p-7 border border-slate-100 shadow-sm space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xl font-black text-slate-800 leading-tight">{listing.commodity}</h4>
                    <p className="text-xs font-bold text-slate-400 mt-0.5">{listing.variety} • {listing.quantityQuintals} Quintals</p>
                  </div>
                  <span className="text-2xl font-black text-agri-700">₹{listing.expectedPricePerQuintal} <span className="text-xs text-slate-400">/Qtl</span></span>
                </div>

                <div className="text-xs text-slate-500 space-y-1 bg-slate-50 p-4 rounded-2xl">
                  <p><strong className="text-slate-700">Farmer:</strong> {listing.farmerName}</p>
                  <p><strong className="text-slate-700">Location:</strong> {listing.location}</p>
                  <p><strong className="text-slate-700">Ready Date:</strong> {listing.harvestDate}</p>
                </div>

                <a
                  href={`tel:${listing.phone.replace(/\s+/g, '')}`}
                  className="w-full bg-slate-900 text-white py-3 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-agri-700 transition-all"
                >
                  <Phone size={14} /> Connect With Farmer
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[220] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-agri-950/75 backdrop-blur-md" onClick={() => setSelectedProduct(null)} />
          <div className="relative bg-white w-full max-w-lg rounded-[40px] p-8 shadow-2xl z-10 animate-fade-in-up border border-slate-100 space-y-6">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-4">
                <span className="text-5xl">{selectedProduct.image}</span>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-agri-600 bg-agri-50 px-2.5 py-0.5 rounded-md">
                    {selectedProduct.type}
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1">{selectedProduct.name}</h3>
                </div>
              </div>
              <button onClick={() => setSelectedProduct(null)} className="p-2 text-slate-400 hover:text-slate-600 rounded-xl">
                ✕
              </button>
            </div>

            <p className="text-sm text-slate-600 font-medium leading-relaxed">{selectedProduct.description}</p>

            {selectedProduct.dosage && (
              <div className="bg-agri-50 p-4 rounded-2xl border border-agri-100">
                <span className="text-[10px] font-black uppercase text-agri-700 tracking-widest block mb-1">Recommended Application</span>
                <p className="text-xs text-agri-900 font-bold">{selectedProduct.dosage}</p>
              </div>
            )}

            {selectedProduct.specs && (
              <div className="space-y-1.5">
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Specifications</span>
                <ul className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-700">
                  {selectedProduct.specs.map((s, i) => (
                    <li key={i} className="flex items-center gap-1.5 bg-slate-50 p-2.5 rounded-xl">
                      ✓ {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total</span>
                <p className="text-2xl font-black text-slate-900">
                  {typeof selectedProduct.price === 'number' ? `₹${selectedProduct.price}` : selectedProduct.price}
                </p>
              </div>
              <button
                onClick={() => {
                  onAddToCart({
                    id: selectedProduct.id + '-' + Date.now(),
                    productId: selectedProduct.id,
                    name: selectedProduct.name,
                    price: selectedProduct.price,
                    image: selectedProduct.image,
                    type: selectedProduct.type,
                  });
                  setSelectedProduct(null);
                  if (onShowToast) onShowToast('Added to cart!');
                }}
                className="flex-1 bg-agri-950 hover:bg-agri-800 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-agri-900/10"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Post Crop Listing Modal */}
      {isPostingListing && (
        <div className="fixed inset-0 z-[220] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-agri-950/75 backdrop-blur-md" onClick={() => setIsPostingListing(false)} />
          <div className="relative bg-white w-full max-w-md rounded-[40px] p-8 shadow-2xl z-10 animate-fade-in-up border border-slate-100 space-y-4">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">{t.market.postListing}</h3>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Commodity Name</label>
                <input
                  type="text"
                  placeholder="e.g. Wheat, Cotton, Soyabean"
                  value={newListing.commodity}
                  onChange={e => setNewListing({ ...newListing, commodity: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Quantity (Quintals)</label>
                  <input
                    type="number"
                    value={newListing.quantityQuintals}
                    onChange={e => setNewListing({ ...newListing, quantityQuintals: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Expected ₹/Qtl</label>
                  <input
                    type="number"
                    value={newListing.expectedPricePerQuintal}
                    onChange={e => setNewListing({ ...newListing, expectedPricePerQuintal: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Location & Village</label>
                <input
                  type="text"
                  value={newListing.location}
                  onChange={e => setNewListing({ ...newListing, location: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-xs outline-none focus:border-agri-500"
                />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setIsPostingListing(false)} className="w-1/3 bg-slate-100 text-slate-600 py-3.5 rounded-2xl font-black text-xs uppercase">
                Cancel
              </button>
              <button onClick={handlePostListing} className="w-2/3 bg-agri-950 text-white py-3.5 rounded-2xl font-black text-xs uppercase shadow-xl shadow-agri-900/10">
                Publish Listing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};