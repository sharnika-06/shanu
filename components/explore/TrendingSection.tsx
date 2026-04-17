// components/explore/TrendingSection.tsx — Trending products section
'use client';

import { useEffect, useState } from 'react';
import { TrendingUp } from 'lucide-react';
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

export function TrendingSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTrending() {
      try {
        const res = await fetch('/api/products?sortBy=rating&limit=8');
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
    fetchTrending();
  }, []);

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900">
          <TrendingUp size={16} className="text-amber-600 dark:text-amber-400" />
        </div>
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          Trending Now 🔥
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
          : products.map((p) => <ProductCard key={p.id} {...p} />)}
      </div>
    </section>
  );
}
