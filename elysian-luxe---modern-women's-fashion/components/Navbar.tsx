
import React, { useState } from 'react';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';

interface NavbarProps {
  onCategoryChange: (cat: string) => void;
  onOpenStylist: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onCategoryChange, onOpenStylist }) => {
  const [isOpen, setIsOpen] = useState(false);
  const categories = ['New Arrivals', 'Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Accessories'];

  return (
    <nav className="sticky top-0 z-50 bg-[#faf9f6]/90 backdrop-blur-md border-b border-stone-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-stone-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Categories */}
          <div className="hidden md:flex space-x-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className="text-[11px] uppercase tracking-widest font-medium text-stone-600 hover:text-stone-900 transition-colors"
              >
                {cat}
              </button>
            ))}
            <button
              onClick={onOpenStylist}
              className="text-[11px] uppercase tracking-widest font-bold text-rose-600 hover:text-rose-700"
            >
              AI Stylist
            </button>
          </div>

          {/* Logo */}
          <button 
            onClick={() => onCategoryChange('New Arrivals')}
            className="absolute left-1/2 -translate-x-1/2 text-2xl md:text-3xl tracking-tight font-light serif italic"
          >
            Elysian Luxe
          </button>

          {/* Icons */}
          <div className="flex items-center space-x-2 md:space-x-5">
            <button className="p-2 text-stone-600 hover:text-stone-900"><Search size={20} /></button>
            <button className="p-2 text-stone-600 hover:text-stone-900"><User size={20} /></button>
            <button className="p-2 text-stone-600 hover:text-stone-900 flex items-center">
              <ShoppingBag size={20} />
              <span className="hidden md:inline ml-1 text-xs font-medium">(0)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-stone-100 absolute w-full left-0 animate-in fade-in slide-in-from-top duration-300">
          <div className="flex flex-col p-6 space-y-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { onCategoryChange(cat); setIsOpen(false); }}
                className="text-sm uppercase tracking-widest text-left font-medium text-stone-600"
              >
                {cat}
              </button>
            ))}
            <button
               onClick={() => { onOpenStylist(); setIsOpen(false); }}
               className="text-sm uppercase tracking-widest text-left font-bold text-rose-600"
            >
              AI Stylist
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
