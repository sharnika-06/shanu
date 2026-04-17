// components/explore/RecommendationRow.tsx — AI-powered horizontal recommendation row
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronRight } from 'lucide-react';
import { ProductCard, ProductCardSkeleton } from '@/components/products/ProductCard';

interface Product {
  id: string;
  name: string;
  price: number;
  brand: string;
  rating: number;
  reviewCount: number;
  images: string[];
  category: string;
  platformPrices: any[];
  stock: number;
}

export function RecommendationRow() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        const res = await fetch('/api/recommendations');
        if (res.ok) {
          const data = await res.json();
          setProducts(data.products || []);
        }
      } catch {
        // Silently fail
      } finally {
        setLoading(false);
      }
    }
    fetchRecommendations();
  }, []);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 dark:bg-violet-900">
            <Sparkles size={16} className="text-violet-600 dark:text-violet-400" />
          </div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
            Recommended for You
          </h2>
        </div>
        <button 
          onClick={() => setShowAll(!showAll)}
          className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
        >
          {showAll ? 'Show less' : 'See all'} <ChevronRight size={14} className={showAll ? "rotate-90" : ""} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
          : products.slice(0, showAll ? products.length : 4).map((p) => <ProductCard key={p.id} {...p} />)}
      </div>
    </section>
  );
}
