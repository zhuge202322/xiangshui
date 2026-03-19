
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { Product } from '@/lib/products';
import ProductCard from './ProductCard';
import clsx from 'clsx';

interface ProductListProps {
  products: Product[];
  categories: string[];
}

export default function ProductList({ products, categories }: ProductListProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isExpanded, setIsExpanded] = useState(false);
  
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const INITIAL_VISIBLE_COUNT = 10;
  const visibleCategories = isExpanded ? categories : categories.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMoreCategories = categories.length > INITIAL_VISIBLE_COUNT;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 pb-4 mb-8 border-b border-gray-100 sticky top-[73px] bg-white z-40 py-2">
        <button
          onClick={() => setSelectedCategory('All')}
          className={clsx(
            "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border",
            selectedCategory === 'All' 
              ? "bg-black text-white border-black" 
              : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
          )}
        >
          All
        </button>
        {visibleCategories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={clsx(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border",
              selectedCategory === cat
                ? "bg-black text-white border-black"
                : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
            )}
          >
            {cat}
          </button>
        ))}
        
        {hasMoreCategories && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100 flex items-center gap-1"
          >
            {isExpanded ? (
              <>Less <ChevronUp size={14} /></>
            ) : (
              <>+{categories.length - INITIAL_VISIBLE_COUNT} More <ChevronDown size={14} /></>
            )}
          </button>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No products found in this category.
        </div>
      )}
      
      <div className="mt-12 text-center text-sm text-gray-400">
        Showing {filteredProducts.length} products
      </div>
    </div>
  );
}
