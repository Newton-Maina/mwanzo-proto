import React from 'react';
import { Search, ShoppingBag, User, Facebook, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../store';

const AnnouncementBar = () => (
  <div className="bg-[#2A2520] text-[#E8DFD0] text-center py-2.5 text-[10px] md:text-xs tracking-[0.25em] uppercase font-light">
    Complimentary Shipping on Orders Over $150
  </div>
);

const Navbar = () => {
  const { setIsCartOpen, setIsSearchOpen, setIsAuthOpen, cart } = useStore();
  
  return (
    <nav className="flex items-center justify-between px-6 md:px-12 py-6 bg-[#FAF8F4] sticky top-0 z-50 border-b border-[#3D2314]/10">
      <ul className="hidden md:flex gap-8 list-none m-0 p-0 flex-1">
        <li><Link to="/" className="text-xs tracking-[0.15em] uppercase text-[#3A322B] hover:text-[#A0714F] transition-colors">New In</Link></li>
        <li><Link to="/" className="text-xs tracking-[0.15em] uppercase text-[#3A322B] hover:text-[#A0714F] transition-colors">Bags</Link></li>
        <li><Link to="/" className="text-xs tracking-[0.15em] uppercase text-[#3A322B] hover:text-[#A0714F] transition-colors">Accessories</Link></li>
      </ul>
      <Link to="/" className="font-serif text-3xl md:text-4xl font-light tracking-[0.2em] uppercase text-[#3D2314] flex-1 text-center">
        Mwendo
      </Link>
      <div className="flex items-center justify-end gap-6 flex-1">
        <button onClick={() => setIsAuthOpen(true)} className="text-xs tracking-[0.15em] uppercase text-[#3A322B] hover:text-[#A0714F] transition-colors hidden md:block">Account</button>
        <button onClick={() => setIsSearchOpen(true)} className="text-xs tracking-[0.15em] uppercase text-[#3A322B] hover:text-[#A0714F] transition-colors hidden md:block">Search</button>
        <button onClick={() => setIsCartOpen(true)} className="text-xs tracking-[0.15em] uppercase text-[#3A322B] hover:text-[#A0714F] transition-colors hidden md:block relative">
          Cart
          {cart.length > 0 && <span className="absolute -top-2 -right-3 bg-[#A0714F] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">{cart.length}</span>}
        </button>
        <User onClick={() => setIsAuthOpen(true)} className="w-5 h-5 text-[#3A322B] md:hidden cursor-pointer hover:text-[#A0714F] transition-colors" />
        <Search onClick={() => setIsSearchOpen(true)} className="w-5 h-5 text-[#3A322B] md:hidden cursor-pointer hover:text-[#A0714F] transition-colors" />
        <div className="relative md:hidden">
          <ShoppingBag onClick={() => setIsCartOpen(true)} className="w-5 h-5 text-[#3A322B] cursor-pointer hover:text-[#A0714F] transition-colors" />
          {cart.length > 0 && <span className="absolute -top-2 -right-2 bg-[#A0714F] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">{cart.length}</span>}
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-[#F5F0E8] pt-24 pb-12 px-8 md:px-16 border-t border-[#3D2314]/10">
    <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
      
      <div>
        <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-[#3A322B] mb-8">Help</h4>
        <ul className="space-y-4">
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">FAQ</Link></li>
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">Size Guide</Link></li>
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">Shipping & Returns</Link></li>
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">Order Status</Link></li>
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">Start a Return</Link></li>
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">Accessibility</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-[#3A322B] mb-8">Company</h4>
        <ul className="space-y-4">
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">About Mwendo</Link></li>
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">Our Artisans</Link></li>
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">Privacy Policy</Link></li>
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">Terms & Conditions</Link></li>
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">Accessibility Statement</Link></li>
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">MAP Policy</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-[#3A322B] mb-8">Shop</h4>
        <ul className="space-y-4">
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">Bags</Link></li>
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">Accessories</Link></li>
          <li><Link to="/" className="text-sm text-[#5A5048] hover:text-[#A0714F] transition-colors font-light">Gift Cards</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-[#3A322B] mb-8">Let's Stay Connected</h4>
        <p className="text-sm text-[#5A5048] font-light leading-relaxed mb-8">
          Enjoy 10% off your first purchase. You'll be the first to know about restocks, product launches, and special offers.
        </p>
        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter email" 
            className="w-full border border-[#D1C8B8] bg-white px-5 py-4 text-sm focus:outline-none focus:border-[#A0714F] transition-colors font-light"
            required
          />
          <button 
            type="submit" 
            className="bg-[#3A322B] text-white text-xs tracking-[0.2em] uppercase py-4 px-8 hover:bg-[#A0714F] transition-colors self-start font-medium"
          >
            Sign Up
          </button>
        </form>
        <div className="flex gap-6 mt-10">
          <a href="#" className="text-[#3A322B] hover:text-[#A0714F] transition-colors"><Facebook className="w-5 h-5" strokeWidth={1.5} /></a>
          <a href="#" className="text-[#3A322B] hover:text-[#A0714F] transition-colors"><Instagram className="w-5 h-5" strokeWidth={1.5} /></a>
          <a href="#" className="text-[#3A322B] hover:text-[#A0714F] transition-colors"><Twitter className="w-5 h-5" strokeWidth={1.5} /></a>
        </div>
      </div>

    </div>
    <div className="max-w-[1400px] mx-auto border-t border-[#3D2314]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-xs text-[#7A6A5E] tracking-wide font-light">© 2026 Mwendo. All rights reserved.</p>
      <div className="flex gap-6">
        <Link to="/" className="text-xs text-[#7A6A5E] hover:text-[#A0714F] transition-colors font-light">Privacy</Link>
        <Link to="/" className="text-xs text-[#7A6A5E] hover:text-[#A0714F] transition-colors font-light">Terms</Link>
      </div>
    </div>
  </footer>
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] font-sans text-[#3A322B] selection:bg-[#A0714F] selection:text-white">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
