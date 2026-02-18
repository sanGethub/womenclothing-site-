
import React, { useState } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandMarquee from './components/BrandMarquee';
import ProductGrid from './components/ProductGrid';
import AIStylist from './components/AIStylist';
import { PRODUCTS, BRANDS } from './constants';
import { Instagram, Facebook, Twitter, Chrome as TikTok, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('New Arrivals');
  const [isStylistOpen, setIsStylistOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col selection:bg-rose-100 selection:text-rose-900">
      <AnnouncementBar />
      
      <Navbar 
        onCategoryChange={setActiveCategory} 
        onOpenStylist={() => setIsStylistOpen(true)}
      />

      <main className="flex-grow">
        <Hero />
        <BrandMarquee />
        
        {/* Designer Brand Grid Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl serif text-center">Shop by <i>Designer</i></h2>
              <div className="w-16 h-[1px] bg-stone-900" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {BRANDS.map((brand) => (
                <button 
                  key={brand}
                  className="group relative h-32 flex items-center justify-center border border-stone-100 hover:border-stone-900 transition-all duration-500 overflow-hidden"
                >
                  <span className="text-xl md:text-2xl font-light tracking-[0.2em] group-hover:scale-110 transition-transform duration-500">{brand}</span>
                  <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/5 transition-colors" />
                  <div className="absolute bottom-2 right-4 translate-x-10 group-hover:translate-x-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                    <ArrowRight size={14} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <div id="catalog">
          <ProductGrid products={PRODUCTS} activeCategory={activeCategory as any} />
        </div>

        {/* Featured Editorial Section */}
        <section className="py-20 bg-stone-900 text-white">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&q=80&w=1000" 
                alt="Editorial" 
                className="w-full h-[600px] object-cover rounded-sm grayscale"
              />
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <p className="text-xs uppercase tracking-[0.4em] font-medium text-stone-400">The Modern Muse</p>
              <h2 className="text-4xl md:text-6xl serif leading-tight">Effortless <br /> <i>Elegance</i></h2>
              <p className="text-stone-400 leading-relaxed text-sm md:text-base max-w-md">
                Our design philosophy is rooted in the belief that true luxury is subtle. 
                We create timeless pieces that transition seamlessly from dawn till dusk, 
                empowering women to lead with confidence and grace.
              </p>
              <button className="border border-white px-8 py-3 text-[10px] uppercase tracking-widest hover:bg-white hover:text-stone-900 transition-all duration-300">
                Read the Story
              </button>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-24 bg-[#faf9f6] border-t border-stone-200">
          <div className="container mx-auto px-4 max-w-2xl text-center space-y-8">
            <h2 className="text-3xl serif">Join the Elysian Circle</h2>
            <p className="text-stone-500 text-sm tracking-wide">
              Subscribe to receive exclusive access to new collection launches, styling tips, and private events.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="flex-grow border-b border-stone-300 bg-transparent py-3 focus:border-stone-900 outline-none text-sm transition-colors"
              />
              <button className="bg-stone-900 text-white px-10 py-3 text-xs uppercase tracking-widest font-bold hover:bg-stone-800">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-stone-50 border-t border-stone-200 py-16">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-12">
          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-stone-900 mb-8">Customer Care</h4>
            <ul className="space-y-4 text-stone-500 text-xs">
              <li><a href="#" className="hover:text-stone-900 transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-stone-900 mb-8">Explore</h4>
            <ul className="space-y-4 text-stone-500 text-xs">
              <li><a href="#" className="hover:text-stone-900 transition-colors">Our Heritage</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-stone-900 transition-colors">Journal</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-stone-900 mb-8">Follow Us</h4>
            <div className="flex flex-wrap gap-6 text-stone-400">
              <a href="#" className="hover:text-rose-600 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-rose-600 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-rose-600 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-rose-600 transition-colors"><TikTok size={20} /></a>
            </div>
            <p className="mt-8 text-[10px] text-stone-400 uppercase tracking-widest leading-loose">
              Tag us with #ElysianLuxe <br /> for a chance to be featured.
            </p>
          </div>
          <div className="col-span-2 md:col-span-1">
             <div className="text-3xl serif italic mb-6">Elysian Luxe</div>
             <p className="text-[10px] text-stone-400 uppercase tracking-widest leading-loose">
               © 2024 Elysian Luxe International. <br /> All Rights Reserved.
             </p>
          </div>
        </div>
      </footer>

      {isStylistOpen && <AIStylist onClose={() => setIsStylistOpen(false)} />}
    </div>
  );
};

export default App;
