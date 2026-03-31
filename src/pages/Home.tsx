import React from 'react';
import { motion } from 'motion/react';
import { useStore, products } from '../store';

const Hero = () => (
  <section className="bg-[#FAF8F4] pt-12 md:pt-20 pb-24 flex flex-col items-center">
    <motion.h1 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#3D2314] mb-12 tracking-wide text-center"
    >
      The Signature Collection
    </motion.h1>
    
    <div className="w-full max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="aspect-[4/5] relative overflow-hidden group bg-[#F5F0E8]"
      >
        <img 
          src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1200&auto=format&fit=crop" 
          alt="Elegant leather bag on display" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="aspect-[4/5] relative overflow-hidden group bg-[#F5F0E8]"
      >
        <img 
          src="https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=1200&auto=format&fit=crop" 
          alt="Model holding an elegant leather bag" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </div>

    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="text-center mt-20 max-w-3xl px-6"
    >
      <h2 className="text-sm md:text-base tracking-[0.25em] font-medium uppercase text-[#3A322B] mb-6">
        Meet The Signatures
      </h2>
      <h3 className="text-xl md:text-2xl tracking-[0.15em] uppercase text-[#3A322B] mb-4 leading-relaxed">
        Versatility At Its <span className="font-serif italic lowercase text-3xl md:text-4xl text-[#A0714F]">finest</span>
      </h3>
      <p className="text-[#7A6A5E] text-sm md:text-base font-light tracking-wide mt-6 max-w-xl mx-auto leading-loose">
        Every bag tells a story of patient hands, supple leather, and a tradition of artistry passed down through generations. Designed to last a lifetime.
      </p>
    </motion.div>
  </section>
);

const FeatureSplit = () => (
  <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] lg:min-h-[700px]">
    <div className="bg-[#F5F0E8] flex flex-col items-center justify-center p-12 md:p-24 text-center order-2 lg:order-1">
      <p className="text-[#3A322B] text-lg md:text-2xl leading-loose font-light max-w-md mb-12 tracking-wide">
        Two new silhouettes that'll suit whatever mood you're in. Whether you want to make a statement or go for a more minimal look, we've got you covered.
      </p>
      <a 
        href="#products" 
        className="border border-[#3A322B] text-[#3A322B] px-12 py-4 text-xs tracking-[0.2em] uppercase hover:bg-[#3A322B] hover:text-[#F5F0E8] transition-colors duration-300"
      >
        Shop The Collection
      </a>
    </div>
    <div className="relative h-[500px] lg:h-auto overflow-hidden group order-1 lg:order-2 bg-[#E8DFD0]">
      <img 
        src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop" 
        alt="Collection of handcrafted bags" 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
    </div>
  </section>
);

const ProductGrid = () => {
  const { addToCart } = useStore();

  return (
    <section id="products" className="py-24 px-6 md:px-12 bg-[#FAF8F4]">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl font-light text-[#3D2314] mb-6">New Arrivals</h2>
        <a href="#" className="text-xs tracking-[0.2em] uppercase text-[#A0714F] border-b border-[#A0714F] pb-1 hover:text-[#3D2314] hover:border-[#3D2314] transition-colors">Shop All</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1400px] mx-auto">
        {products.map((p, i) => (
          <motion.div 
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.2 }}
            className="group cursor-pointer"
          >
            <div className="aspect-[3/4] overflow-hidden mb-6 bg-[#F5F0E8] relative">
              <img 
                src={p.img} 
                alt={p.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#3D2314]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                 <button 
                  onClick={(e) => { e.stopPropagation(); addToCart(p); }}
                  className="bg-white/90 backdrop-blur-sm text-[#3A322B] px-8 py-3 text-xs tracking-[0.15em] uppercase font-medium hover:bg-[#3A322B] hover:text-white transition-colors"
                 >
                   Quick Add
                 </button>
              </div>
            </div>
            <div className="text-center">
              <h3 className="font-serif text-2xl text-[#3D2314] mb-2">{p.name}</h3>
              <p className="text-sm text-[#7A6A5E] tracking-wide mb-3 font-light">{p.sub}</p>
              <p className="text-sm text-[#A0714F] font-medium">${p.price}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureSplit />
      <ProductGrid />
    </>
  );
}
