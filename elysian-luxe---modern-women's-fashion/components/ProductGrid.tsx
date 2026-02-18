
import React from 'react';
import { Product } from '../types';
import { Heart, Plus } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  activeCategory: string;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, activeCategory }) => {
  const filteredProducts = activeCategory === 'New Arrivals' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section className="py-20 bg-[#faf9f6]">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl serif mb-2">{activeCategory}</h2>
            <p className="text-stone-500 text-sm tracking-wide">Curated pieces for the timeless woman.</p>
          </div>
          <div className="hidden md:block">
            <button className="text-xs uppercase tracking-widest font-bold border-b border-stone-900 pb-1">
              Filter By
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-4 bg-stone-100 aspect-[3/4]">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <button className="p-2 bg-white/80 backdrop-blur rounded-full hover:bg-white transition-colors">
                    <Heart size={18} className="text-stone-600" />
                  </button>
                </div>
                <button className="absolute bottom-0 left-0 right-0 bg-stone-900 text-white py-3 text-xs uppercase tracking-widest font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Plus size={16} className="mr-2" /> Add to Cart
                </button>
              </div>
              <div className="flex flex-col items-center text-center">
                <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-1">{product.category}</p>
                <h3 className="text-sm font-medium text-stone-900 mb-1">{product.name}</h3>
                <p className="text-stone-600 text-sm">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
