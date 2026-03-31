import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, ShoppingBag, Search as SearchIcon } from 'lucide-react';
import { useStore } from '../store';
import { products } from '../store';
import { useNavigate } from 'react-router-dom';

export function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cart, updateQuantity, removeFromCart, cartTotal } = useStore();
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-[#3A322B]/40 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-[480px] bg-[#FAF8F4] z-[101] shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-[#3D2314]/10">
              <h2 className="font-serif text-2xl text-[#3D2314]">Your Cart ({cart.length})</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-[#E8DFD0] rounded-full transition-colors">
                <X className="w-5 h-5 text-[#3A322B]" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-20 h-20 bg-[#E8DFD0] rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8 text-[#A0714F]" />
                  </div>
                  <div>
                    <p className="text-[#3A322B] text-lg mb-2">Your cart is empty</p>
                    <p className="text-[#7A6A5E] text-sm font-light">Looks like you haven't added anything yet.</p>
                  </div>
                  <button onClick={() => setIsCartOpen(false)} className="border border-[#3A322B] text-[#3A322B] px-8 py-3 text-xs tracking-[0.2em] uppercase hover:bg-[#3A322B] hover:text-[#FAF8F4] transition-colors">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-4 bg-white p-4 shadow-sm">
                      <img src={item.img} alt={item.name} className="w-24 h-32 object-cover bg-[#F5F0E8]" />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="font-serif text-lg text-[#3D2314]">{item.name}</h3>
                            <button onClick={() => removeFromCart(item.id)} className="text-[#7A6A5E] hover:text-red-500 transition-colors"><X className="w-4 h-4" /></button>
                          </div>
                          <p className="text-xs text-[#7A6A5E] font-light">{item.sub}</p>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center border border-[#E8DFD0]">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-[#F5F0E8] transition-colors"><Minus className="w-3 h-3" /></button>
                            <span className="w-8 text-center text-sm">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-[#F5F0E8] transition-colors"><Plus className="w-3 h-3" /></button>
                          </div>
                          <p className="text-[#A0714F] font-medium">${item.price * item.quantity}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-white border-t border-[#3D2314]/10">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[#7A6A5E] uppercase tracking-wider text-xs">Subtotal</span>
                  <span className="font-serif text-2xl text-[#3D2314]">${cartTotal}</span>
                </div>
                <p className="text-xs text-[#7A6A5E] font-light mb-6">Shipping and taxes calculated at checkout.</p>
                <button 
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/checkout');
                  }}
                  className="w-full bg-[#3A322B] text-white py-4 text-xs tracking-[0.2em] uppercase hover:bg-[#A0714F] transition-colors font-medium"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function SearchDrawer() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const filtered = query.trim() === '' ? [] : products.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) || 
    p.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (!isSearchOpen) setQuery('');
  }, [isSearchOpen]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 bg-[#FAF8F4] z-[100] flex flex-col"
        >
          <div className="px-6 md:px-12 py-8 border-b border-[#3D2314]/10 flex items-center gap-4">
            <SearchIcon className="w-6 h-6 text-[#A0714F]" />
            <input 
              autoFocus
              type="text" 
              placeholder="Search for bags, accessories..." 
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-2xl md:text-4xl font-serif text-[#3D2314] placeholder:text-[#D1C8B8] focus:outline-none"
            />
            <button onClick={() => setIsSearchOpen(false)} className="p-2 hover:bg-[#E8DFD0] rounded-full transition-colors">
              <X className="w-6 h-6 text-[#3A322B]" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 md:p-12">
            {query.trim() === '' ? (
              <div className="max-w-2xl mx-auto">
                <h3 className="text-xs tracking-[0.2em] uppercase text-[#7A6A5E] mb-6">Popular Searches</h3>
                <div className="flex flex-wrap gap-3">
                  {['Totes', 'Evening Clutch', 'Caramel', 'Travel Bags'].map(term => (
                    <button key={term} onClick={() => setQuery(term)} className="px-6 py-2 border border-[#D1C8B8] text-sm text-[#3A322B] hover:border-[#A0714F] hover:text-[#A0714F] transition-colors rounded-full">
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="max-w-6xl mx-auto">
                <h3 className="text-xs tracking-[0.2em] uppercase text-[#7A6A5E] mb-8">Results for "{query}" ({filtered.length})</h3>
                {filtered.length === 0 ? (
                  <p className="text-lg text-[#3A322B] font-light">No products found. Try a different search term.</p>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                    {filtered.map(p => (
                      <div key={p.id} className="group cursor-pointer" onClick={() => { setIsSearchOpen(false); navigate('/'); }}>
                        <div className="aspect-[3/4] overflow-hidden mb-4 bg-[#F5F0E8]">
                          <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        </div>
                        <h4 className="font-serif text-lg text-[#3D2314]">{p.name}</h4>
                        <p className="text-sm text-[#A0714F]">${p.price}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function AuthModal() {
  const { isAuthOpen, setIsAuthOpen } = useStore();
  const [isLogin, setIsLogin] = useState(true);

  return (
    <AnimatePresence>
      {isAuthOpen && (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center sm:p-4">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsAuthOpen(false)}
            className="absolute inset-0 bg-[#3A322B]/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md bg-[#FAF8F4] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto flex flex-col"
          >
            <div className="w-full flex justify-center pt-3 pb-2 md:hidden bg-[#F5F0E8]">
              <div className="w-12 h-1.5 bg-[#D1C8B8] rounded-full" />
            </div>
            <button onClick={() => setIsAuthOpen(false)} className="absolute top-4 right-4 p-2 hover:bg-[#E8DFD0] rounded-full transition-colors z-10">
              <X className="w-5 h-5 text-[#3A322B]" />
            </button>

            <div className="flex border-b border-[#3D2314]/10">
              <button 
                onClick={() => setIsLogin(true)} 
                className={`flex-1 py-5 text-xs tracking-[0.2em] uppercase transition-colors ${isLogin ? 'bg-white text-[#3D2314] font-medium border-t-2 border-t-[#A0714F]' : 'bg-[#F5F0E8] text-[#7A6A5E] hover:text-[#3D2314]'}`}
              >
                Sign In
              </button>
              <button 
                onClick={() => setIsLogin(false)} 
                className={`flex-1 py-5 text-xs tracking-[0.2em] uppercase transition-colors ${!isLogin ? 'bg-white text-[#3D2314] font-medium border-t-2 border-t-[#A0714F]' : 'bg-[#F5F0E8] text-[#7A6A5E] hover:text-[#3D2314]'}`}
              >
                Register
              </button>
            </div>

            <div className="p-8 bg-white">
              <h2 className="font-serif text-3xl text-[#3D2314] mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
              <p className="text-sm text-[#7A6A5E] font-light mb-8">
                {isLogin ? 'Sign in to access your orders and saved items.' : 'Join Mwendo to enjoy exclusive perks and faster checkout.'}
              </p>

              <form className="space-y-5" onSubmit={e => { e.preventDefault(); setIsAuthOpen(false); }}>
                {!isLogin && (
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#7A6A5E] mb-2">Full Name</label>
                    <input type="text" required className="w-full border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F] transition-colors" />
                  </div>
                )}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#7A6A5E] mb-2">Email Address</label>
                  <input type="email" required className="w-full border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F] transition-colors" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs uppercase tracking-wider text-[#7A6A5E]">Password</label>
                    {isLogin && <a href="#" className="text-xs text-[#A0714F] hover:underline">Forgot?</a>}
                  </div>
                  <input type="password" required className="w-full border border-[#D1C8B8] px-4 py-3 text-sm focus:outline-none focus:border-[#A0714F] transition-colors" />
                </div>
                
                <button type="submit" className="w-full bg-[#3A322B] text-white py-4 text-xs tracking-[0.2em] uppercase hover:bg-[#A0714F] transition-colors font-medium mt-4">
                  {isLogin ? 'Sign In' : 'Create Account'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function PromoPopup() {
  const { isPromoOpen, setIsPromoOpen } = useStore();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isPromoOpen && (
        <div className="fixed inset-0 z-[110] flex items-end md:items-center justify-center sm:p-4 md:p-8">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsPromoOpen(false)}
            className="absolute inset-0 bg-[#3A322B]/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-4xl bg-[#FAF8F4] shadow-2xl overflow-hidden flex flex-col md:flex-row"
          >
            <div className="absolute top-0 left-0 right-0 flex justify-center md:hidden z-20 pt-3">
              <div className="w-12 h-1.5 bg-white/60 rounded-full" />
            </div>
            <button onClick={() => setIsPromoOpen(false)} className="absolute top-4 right-4 p-2 bg-white/50 hover:bg-white rounded-full transition-colors z-10">
              <X className="w-5 h-5 text-[#3A322B]" />
            </button>

            <div className="w-full md:w-1/2 h-32 sm:h-48 md:h-auto relative">
              <img src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop" alt="Promo" className="w-full h-full object-cover" />
            </div>
            
            <div className="w-full md:w-1/2 p-6 md:p-16 flex flex-col justify-center bg-white">
              {submitted ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                  <h2 className="font-serif text-2xl md:text-3xl text-[#3D2314] mb-4">Welcome to Mwendo</h2>
                  <p className="text-[#7A6A5E] font-light mb-6 md:mb-8 text-sm md:text-base">Use code <strong className="text-[#A0714F] font-medium">WELCOME10</strong> at checkout for 10% off your first order.</p>
                  <button onClick={() => setIsPromoOpen(false)} className="bg-[#3A322B] text-white py-3 px-8 text-xs tracking-[0.2em] uppercase hover:bg-[#A0714F] transition-colors">
                    Start Shopping
                  </button>
                </motion.div>
              ) : (
                <>
                  <p className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-[#A0714F] mb-2 md:mb-4">Exclusive Offer</p>
                  <h2 className="font-serif text-2xl md:text-4xl text-[#3D2314] mb-2 md:mb-4 leading-tight">Enjoy 10% Off<br/>Your First Order</h2>
                  <p className="text-[#7A6A5E] font-light mb-4 md:mb-8 text-xs md:text-sm leading-relaxed">
                    Join our community to receive your welcome discount, plus early access to new collections and exclusive events.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input 
                      type="email" 
                      placeholder="Enter your email address" 
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                      className="w-full border border-[#D1C8B8] px-5 py-4 text-sm focus:outline-none focus:border-[#A0714F] transition-colors"
                    />
                    <button type="submit" className="w-full bg-[#3A322B] text-white py-4 text-xs tracking-[0.2em] uppercase hover:bg-[#A0714F] transition-colors font-medium">
                      Unlock Offer
                    </button>
                  </form>
                  <p className="text-[10px] text-[#9A8A7E] mt-6 text-center">By signing up, you agree to our Terms of Service and Privacy Policy.</p>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Modals() {
  return (
    <>
      <CartDrawer />
      <SearchDrawer />
      <AuthModal />
      <PromoPopup />
    </>
  );
}
