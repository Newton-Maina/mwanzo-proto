import React, { useState } from 'react';
import { useStore } from '../store';
import { Link } from 'react-router-dom';
import { ChevronRight, Lock, CreditCard, ShoppingBag } from 'lucide-react';

export default function Checkout() {
  const { cart, cartTotal } = useStore();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full bg-white p-12 text-center shadow-xl">
          <div className="w-20 h-20 bg-[#E8DFD0] rounded-full flex items-center justify-center mx-auto mb-8">
            <ShoppingBag className="w-8 h-8 text-[#A0714F]" />
          </div>
          <h2 className="font-serif text-3xl text-[#3D2314] mb-4">Order Confirmed</h2>
          <p className="text-[#7A6A5E] font-light mb-8">Thank you for your purchase. Your order #MW-{Math.floor(Math.random() * 10000)} is being processed.</p>
          <Link to="/" className="inline-block bg-[#3A322B] text-white py-4 px-8 text-xs tracking-[0.2em] uppercase hover:bg-[#A0714F] transition-colors">
            Return to Store
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col lg:flex-row">
      {/* Left Column - Forms */}
      <div className="w-full lg:w-3/5 p-6 md:p-12 lg:p-20 bg-white">
        <div className="max-w-2xl mx-auto">
          <Link to="/" className="font-serif text-3xl tracking-[0.2em] uppercase text-[#3D2314] block mb-12">Mwendo</Link>
          
          <div className="flex items-center text-xs tracking-wider uppercase text-[#7A6A5E] mb-12">
            <span className={step >= 1 ? 'text-[#3D2314] font-medium' : ''}>Information</span>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className={step >= 2 ? 'text-[#3D2314] font-medium' : ''}>Shipping</span>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className={step >= 3 ? 'text-[#3D2314] font-medium' : ''}>Payment</span>
          </div>

          {step === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-8">
              <div>
                <h3 className="font-serif text-xl text-[#3D2314] mb-4">Contact Information</h3>
                <input type="email" placeholder="Email" required className="w-full border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F]" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#3D2314] mb-4">Shipping Address</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input type="text" placeholder="First name" required className="w-full border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F]" />
                  <input type="text" placeholder="Last name" required className="w-full border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F]" />
                </div>
                <input type="text" placeholder="Address" required className="w-full border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F] mb-4" />
                <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F] mb-4" />
                <div className="grid grid-cols-3 gap-4">
                  <input type="text" placeholder="City" required className="col-span-1 border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F]" />
                  <input type="text" placeholder="State" required className="col-span-1 border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F]" />
                  <input type="text" placeholder="ZIP code" required className="col-span-1 border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F]" />
                </div>
              </div>
              <button type="submit" className="w-full md:w-auto bg-[#3A322B] text-white py-4 px-12 text-xs tracking-[0.2em] uppercase hover:bg-[#A0714F] transition-colors float-right">
                Continue to Shipping
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="space-y-8">
              <div className="border border-[#D1C8B8] rounded-sm p-4 space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-[#D1C8B8]/50">
                  <div className="flex gap-4"><span className="text-[#7A6A5E] text-sm">Contact</span><span className="text-sm">user@example.com</span></div>
                  <button type="button" onClick={() => setStep(1)} className="text-xs text-[#A0714F] uppercase tracking-wider">Change</button>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex gap-4"><span className="text-[#7A6A5E] text-sm">Ship to</span><span className="text-sm">123 Main St, New York, NY 10001</span></div>
                  <button type="button" onClick={() => setStep(1)} className="text-xs text-[#A0714F] uppercase tracking-wider">Change</button>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl text-[#3D2314] mb-4">Shipping Method</h3>
                <div className="border border-[#D1C8B8] rounded-sm">
                  <label className="flex items-center justify-between p-4 border-b border-[#D1C8B8]/50 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping" defaultChecked className="accent-[#A0714F]" />
                      <span className="text-sm">Standard Shipping (5-7 business days)</span>
                    </div>
                    <span className="text-sm font-medium">Free</span>
                  </label>
                  <label className="flex items-center justify-between p-4 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping" className="accent-[#A0714F]" />
                      <span className="text-sm">Express Shipping (2-3 business days)</span>
                    </div>
                    <span className="text-sm font-medium">$25.00</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4">
                <button type="button" onClick={() => setStep(1)} className="text-xs text-[#A0714F] uppercase tracking-wider hover:underline">Return to Information</button>
                <button type="submit" className="bg-[#3A322B] text-white py-4 px-12 text-xs tracking-[0.2em] uppercase hover:bg-[#A0714F] transition-colors">
                  Continue to Payment
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handlePayment} className="space-y-8">
              <div className="border border-[#D1C8B8] rounded-sm p-4 space-y-4 mb-8">
                <div className="flex justify-between items-center pb-4 border-b border-[#D1C8B8]/50">
                  <div className="flex gap-4"><span className="text-[#7A6A5E] text-sm">Contact</span><span className="text-sm">user@example.com</span></div>
                  <button type="button" onClick={() => setStep(1)} className="text-xs text-[#A0714F] uppercase tracking-wider">Change</button>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-[#D1C8B8]/50">
                  <div className="flex gap-4"><span className="text-[#7A6A5E] text-sm">Ship to</span><span className="text-sm">123 Main St, New York, NY 10001</span></div>
                  <button type="button" onClick={() => setStep(1)} className="text-xs text-[#A0714F] uppercase tracking-wider">Change</button>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex gap-4"><span className="text-[#7A6A5E] text-sm">Method</span><span className="text-sm">Standard Shipping</span></div>
                  <button type="button" onClick={() => setStep(2)} className="text-xs text-[#A0714F] uppercase tracking-wider">Change</button>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl text-[#3D2314] mb-4">Payment</h3>
                <p className="text-xs text-[#7A6A5E] mb-4">All transactions are secure and encrypted.</p>
                <div className="border border-[#D1C8B8] rounded-sm p-4 bg-[#FAF8F4]">
                  <div className="flex items-center gap-2 mb-6">
                    <CreditCard className="w-5 h-5 text-[#3A322B]" />
                    <span className="text-sm font-medium">Credit Card</span>
                  </div>
                  <div className="space-y-4">
                    <input type="text" placeholder="Card number" required className="w-full border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F] bg-white" />
                    <input type="text" placeholder="Name on card" required className="w-full border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F] bg-white" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="Expiration date (MM/YY)" required className="w-full border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F] bg-white" />
                      <input type="text" placeholder="Security code" required className="w-full border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F] bg-white" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4">
                <button type="button" onClick={() => setStep(2)} className="text-xs text-[#A0714F] uppercase tracking-wider hover:underline">Return to Shipping</button>
                <button type="submit" disabled={isProcessing} className="bg-[#3A322B] text-white py-4 px-12 text-xs tracking-[0.2em] uppercase hover:bg-[#A0714F] transition-colors flex items-center gap-2 disabled:opacity-70">
                  {isProcessing ? 'Processing...' : `Pay $${cartTotal}`} <Lock className="w-3 h-3" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Right Column - Order Summary */}
      <div className="w-full lg:w-2/5 p-6 md:p-12 lg:p-20 bg-[#F5F0E8] border-l border-[#3D2314]/10">
        <div className="max-w-md mx-auto">
          <h3 className="font-serif text-2xl text-[#3D2314] mb-8">Order Summary</h3>
          <div className="space-y-6 mb-8">
            {cart.map(item => (
              <div key={item.id} className="flex gap-4 items-center">
                <div className="relative">
                  <img src={item.img} alt={item.name} className="w-16 h-20 object-cover border border-[#D1C8B8]" />
                  <span className="absolute -top-2 -right-2 bg-[#7A6A5E] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">{item.quantity}</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-serif text-[#3D2314]">{item.name}</h4>
                  <p className="text-xs text-[#7A6A5E]">{item.sub}</p>
                </div>
                <span className="text-sm font-medium">${item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-2 mb-8 border-b border-[#D1C8B8]/50 pb-8">
            <input type="text" placeholder="Discount code" className="flex-1 border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F] bg-white" />
            <button className="bg-[#D1C8B8] text-[#3A322B] px-6 text-xs tracking-wider uppercase font-medium hover:bg-[#A0714F] hover:text-white transition-colors">Apply</button>
          </div>

          <div className="space-y-3 text-sm text-[#7A6A5E] mb-6 border-b border-[#D1C8B8]/50 pb-6">
            <div className="flex justify-between"><span>Subtotal</span><span className="text-[#3A322B] font-medium">${cartTotal}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span className="text-[#3A322B] font-medium">Calculated at next step</span></div>
            <div className="flex justify-between"><span>Taxes</span><span className="text-[#3A322B] font-medium">$0.00</span></div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[#3A322B] uppercase tracking-wider text-sm">Total</span>
            <span className="font-serif text-3xl text-[#3D2314]"><span className="text-sm text-[#7A6A5E] mr-2">USD</span>${cartTotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
