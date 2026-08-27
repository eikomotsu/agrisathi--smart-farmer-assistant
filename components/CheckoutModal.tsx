import React, { useState } from 'react';
import { X, CheckCircle, CreditCard, ShieldCheck, MapPin, Truck, QrCode, ArrowRight, Printer } from 'lucide-react';
import { CartItem, Language, DeliveryAddress, OrderRecord } from '../types';
import { translations } from '../services/i18n';

interface CheckoutModalProps {
  cartItems: CartItem[];
  lang: Language;
  onClose: () => void;
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  cartItems,
  lang,
  onClose,
  onClearCart,
}) => {
  const t = translations[lang] || translations.en;
  const [step, setStep] = useState<'address' | 'payment' | 'success'>('address');

  const [address, setAddress] = useState<DeliveryAddress>({
    fullName: 'Yashwanth Navari',
    phone: '+91 98765 43210',
    village: 'Shivaji Nagar',
    taluk: 'Hingna',
    district: 'Nagpur',
    state: 'Maharashtra',
    pincode: '440016',
    landmarks: 'Near Gram Panchayat Office',
  });

  const [paymentMethod, setPaymentMethod] = useState<'KCC' | 'UPI' | 'NET_BANKING' | 'COD'>('UPI');
  const [applySubsidy, setApplySubsidy] = useState(true);
  const [placedOrder, setPlacedOrder] = useState<OrderRecord | null>(null);

  const subtotal = cartItems.reduce((sum, item) => {
    const price = typeof item.price === 'number' ? item.price : 0;
    return sum + price;
  }, 0);

  const subsidyDiscount = applySubsidy ? Math.round(subtotal * 0.15) : 0; // 15% Govt Agro-Subsidy
  const deliveryFee = 0; // Free delivery to village
  const totalAmount = Math.max(0, subtotal - subsidyDiscount + deliveryFee);

  const handlePlaceOrder = () => {
    const orderId = `AGRI-${Math.floor(100000 + Math.random() * 900000)}`;
    const order: OrderRecord = {
      orderId,
      items: cartItems,
      subtotal,
      subsidyDiscount,
      deliveryFee,
      totalAmount,
      address,
      paymentMethod,
      status: 'CONFIRMED',
      orderDate: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      estimatedDeliveryDate: new Date(Date.now() + 48 * 3600 * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    };

    setPlacedOrder(order);
    setStep('success');
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-[220] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-agri-950/75 backdrop-blur-md"
        onClick={step === 'success' ? onClose : undefined}
      />

      {/* Modal Card */}
      <div className="relative bg-white w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden z-10 animate-fade-in-up border border-slate-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-agri-950 p-6 sm:p-7 text-white flex justify-between items-center shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-agri-400 bg-white/10 px-3 py-0.5 rounded-full">
                Kisan Direct Checkout
              </span>
            </div>
            <h3 className="text-2xl font-black tracking-tight">{t.checkout.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-2xl flex items-center justify-center text-white transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* Stepper Indicator */}
        {step !== 'success' && (
          <div className="bg-slate-50 px-8 py-3.5 border-b border-slate-100 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${
                step === 'address' ? 'bg-agri-600 text-white' : 'bg-agri-200 text-agri-800'
              }`}>1</span>
              <span className="text-xs font-bold text-slate-700">Village Address</span>
            </div>
            <div className="w-8 h-0.5 bg-slate-200" />
            <div className="flex items-center gap-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${
                step === 'payment' ? 'bg-agri-600 text-white' : 'bg-slate-200 text-slate-500'
              }`}>2</span>
              <span className="text-xs font-bold text-slate-700">Payment & Subsidy</span>
            </div>
          </div>
        )}

        {/* Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          {step === 'address' && (
            <div className="space-y-4">
              <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <MapPin size={16} className="text-agri-600" /> {t.checkout.addressHeading}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Farmer Full Name</label>
                  <input
                    type="text"
                    value={address.fullName}
                    onChange={e => setAddress({ ...address, fullName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-sm focus:bg-white focus:border-agri-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Contact Phone</label>
                  <input
                    type="text"
                    value={address.phone}
                    onChange={e => setAddress({ ...address, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-sm focus:bg-white focus:border-agri-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Village / Gram Panchayat</label>
                  <input
                    type="text"
                    value={address.village}
                    onChange={e => setAddress({ ...address, village: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-sm focus:bg-white focus:border-agri-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Taluk / Tehsil</label>
                  <input
                    type="text"
                    value={address.taluk}
                    onChange={e => setAddress({ ...address, taluk: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-sm focus:bg-white focus:border-agri-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">District</label>
                  <input
                    type="text"
                    value={address.district}
                    onChange={e => setAddress({ ...address, district: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-sm focus:bg-white focus:border-agri-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">PIN Code</label>
                  <input
                    type="text"
                    value={address.pincode}
                    onChange={e => setAddress({ ...address, pincode: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold text-sm focus:bg-white focus:border-agri-500 outline-none"
                  />
                </div>
              </div>

              <div className="bg-agri-50 p-4 rounded-2xl border border-agri-100 flex items-center gap-3">
                <Truck size={20} className="text-agri-600 shrink-0" />
                <p className="text-xs text-agri-800 font-bold">
                  Free doorstep delivery to village CSC / Panchayat center within 48 hours.
                </p>
              </div>

              <button
                onClick={() => setStep('payment')}
                className="w-full mt-4 bg-agri-950 hover:bg-agri-800 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-xl shadow-agri-900/10"
              >
                Proceed to Payment <ArrowRight size={16} />
              </button>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-5">
              <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <CreditCard size={16} className="text-agri-600" /> {t.checkout.paymentHeading}
              </h4>

              {/* Subsidy Auto-Apply Toggle */}
              <div 
                onClick={() => setApplySubsidy(!applySubsidy)}
                className="p-4 rounded-2xl border border-agri-200 bg-agri-50/60 cursor-pointer flex items-center justify-between transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-agri-600 text-white rounded-xl flex items-center justify-center font-black text-sm">
                    %
                  </div>
                  <div>
                    <h5 className="font-black text-slate-800 text-xs">PM-Krishi Input Subsidy (15% Off)</h5>
                    <p className="text-[10px] text-slate-500 font-semibold">Direct central agriculture subsidy applied to invoice</p>
                  </div>
                </div>
                <input type="checkbox" checked={applySubsidy} onChange={() => {}} className="w-5 h-5 accent-agri-600" />
              </div>

              {/* Payment Methods */}
              <div className="space-y-2.5">
                {[
                  { id: 'UPI', label: 'UPI / QR Code (PhonePe, GPay, Paytm)', icon: QrCode, desc: 'Instant 0% transaction charge' },
                  { id: 'KCC', label: 'Kisan Credit Card (KCC)', icon: CreditCard, desc: 'Direct subsidized debit with 4% interest rate' },
                  { id: 'COD', label: 'Cash on Delivery (Pay at Panchayat)', icon: ShieldCheck, desc: 'Inspect bags/supplies before paying' },
                ].map(pm => (
                  <div
                    key={pm.id}
                    onClick={() => setPaymentMethod(pm.id as any)}
                    className={`p-4 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                      paymentMethod === pm.id
                        ? 'border-agri-600 bg-agri-50/40 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        paymentMethod === pm.id ? 'bg-agri-600 text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        <pm.icon size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-black text-slate-800">{pm.label}</p>
                        <p className="text-[10px] text-slate-400 font-semibold">{pm.desc}</p>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === pm.id ? 'border-agri-600 bg-agri-600' : 'border-slate-300'
                    }`}>
                      {paymentMethod === pm.id && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Cost Breakdown */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2 text-xs">
                <div className="flex justify-between text-slate-500 font-semibold">
                  <span>Cart Items ({cartItems.length})</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {applySubsidy && (
                  <div className="flex justify-between text-agri-600 font-black">
                    <span>Govt Subsidy (15%)</span>
                    <span>-₹{subsidyDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500 font-semibold">
                  <span>Village Delivery</span>
                  <span className="text-agri-700 font-bold">FREE</span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-black text-slate-900">
                  <span>Total Payable</span>
                  <span className="text-lg text-agri-700">₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep('address')}
                  className="w-1/3 bg-slate-100 text-slate-600 py-4 rounded-2xl font-black text-xs uppercase tracking-widest"
                >
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  className="w-2/3 bg-agri-950 hover:bg-agri-800 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-agri-900/10"
                >
                  {t.checkout.placeOrder}
                </button>
              </div>
            </div>
          )}

          {step === 'success' && placedOrder && (
            <div className="text-center py-6 space-y-6">
              <div className="w-20 h-20 bg-agri-100 text-agri-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner animate-bounce">
                <CheckCircle size={44} />
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{t.checkout.successTitle}</h3>
                <p className="text-xs text-slate-500 font-medium mt-1">{t.checkout.successDesc}</p>
              </div>

              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 text-left space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.checkout.orderIdLabel}</span>
                  <span className="text-sm font-black text-agri-700">{placedOrder.orderId}</span>
                </div>
                <div className="text-xs space-y-1">
                  <p><strong className="text-slate-700">Farmer:</strong> {placedOrder.address.fullName} ({placedOrder.address.phone})</p>
                  <p><strong className="text-slate-700">Delivery Point:</strong> {placedOrder.address.village}, {placedOrder.address.taluk}, {placedOrder.address.district}</p>
                  <p><strong className="text-slate-700">Expected Delivery:</strong> {placedOrder.estimatedDeliveryDate}</p>
                  <p><strong className="text-slate-700">Payment:</strong> {placedOrder.paymentMethod} (Amount: ₹{placedOrder.totalAmount.toLocaleString('en-IN')})</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => window.print()}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <Printer size={16} /> Print Receipt
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 bg-agri-950 hover:bg-agri-800 text-white py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg transition-all"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
