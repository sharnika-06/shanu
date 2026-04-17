'use client';

import { Suspense, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { SearchBar } from '@/components/ui/SearchBar';
import { CategoryBrowser } from '@/components/explore/CategoryBrowser';
import { TrendingSection } from '@/components/explore/TrendingSection';
import { ProductGrid } from '@/components/products/ProductGrid';
import { useSession } from 'next-auth/react';
import { useState } from 'react';

function ExplorePageContent() {
  const { setMode, mode } = useAppStore();
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    setMode('explore');
    if (session?.user) {
      fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'EXPLORE', productsViewed: 1 }),
      });
    }
  }, [setMode, session]);

  useEffect(() => {
    if (query) {
      setLoading(true);
      fetch(`/api/search?q=${encodeURIComponent(query)}`)
        .then((res) => res.json())
        .then((data) => setProducts(data.products || []))
        .finally(() => setLoading(false));
    }
  }, [query]);

  return (
    <div className="space-y-10 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 sm:text-5xl lg:text-6xl">
          Discover the{' '}
          <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            Extraordinary
          </span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
          Explore top trends, deals, and hand-picked collections today.
        </p>

        <div className="mx-auto max-w-xl space-y-4">
          <Suspense fallback={<div>Loading...</div>}>
            <SearchBar large />
            <CategoryBrowser />
          </Suspense>
        </div>
      </motion.div>

      {query ? (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Search Results for "{query}"
          </h2>
          <ProductGrid products={products} loading={loading} />
        </div>
      ) : (
        <div className="space-y-12">
          <TrendingSection />
        </div>
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ExplorePageContent />
    </Suspense>
  );
}
