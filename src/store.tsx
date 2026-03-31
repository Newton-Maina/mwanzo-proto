import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Product {
  id: string;
  name: string;
  sub: string;
  price: number;
  img: string;
  category: string;
  description: string;
}

export const products: Product[] = [
  { id: '1', name: "The Kilimanjaro", sub: "Structured Tote · Tan", price: 285, img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop", category: "Totes", description: "A spacious, structured tote perfect for everyday use." },
  { id: '2', name: "The Nairobi", sub: "Evening Clutch · Midnight", price: 165, img: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=800&auto=format&fit=crop", category: "Clutches", description: "An elegant evening clutch with a sleek silhouette." },
  { id: '3', name: "The Savanna", sub: "Crossbody · Nude Sand", price: 195, img: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=800&auto=format&fit=crop", category: "Crossbody", description: "A versatile crossbody bag for hands-free convenience." },
  { id: '4', name: "The Rift Backpack", sub: "Day Pack · Caramel", price: 340, img: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?q=80&w=800&auto=format&fit=crop", category: "Backpacks", description: "A stylish and durable backpack for your daily adventures." },
  { id: '5', name: "The Zanzibar Mini", sub: "Mini Bag · Ebony", price: 145, img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop", category: "Mini Bags", description: "A compact mini bag for just the essentials." },
  { id: '6', name: "The Serengeti Weekender", sub: "Travel Bag · Natural", price: 420, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop", category: "Travel", description: "A roomy weekender bag for your next getaway." },
];

export interface CartItem extends Product {
  quantity: number;
}

interface StoreContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (isOpen: boolean) => void;
  isAuthOpen: boolean;
  setIsAuthOpen: (isOpen: boolean) => void;
  isPromoOpen: boolean;
  setIsPromoOpen: (isOpen: boolean) => void;
  hasSeenPromo: boolean;
  setHasSeenPromo: (seen: boolean) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isPromoOpen, setIsPromoOpen] = useState(false);
  const [hasSeenPromo, setHasSeenPromo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasSeenPromo) {
        setIsPromoOpen(true);
        setHasSeenPromo(true);
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [hasSeenPromo]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <StoreContext.Provider value={{
      cart, addToCart, removeFromCart, updateQuantity, cartTotal,
      isCartOpen, setIsCartOpen,
      isSearchOpen, setIsSearchOpen,
      isAuthOpen, setIsAuthOpen,
      isPromoOpen, setIsPromoOpen,
      hasSeenPromo, setHasSeenPromo
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
