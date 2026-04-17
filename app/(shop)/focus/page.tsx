'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { SearchBar } from '@/components/ui/SearchBar';
import { BudgetTracker } from '@/components/ui/BudgetTracker';
import { ProductGrid } from '@/components/products/ProductGrid';
import { useSession } from 'next-auth/react';
import { Focus } from 'lucide-react';

function FocusPageContent() {
  const { setMode } = useAppStore();
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    setMode('focus');
    if (session?.user) {
      fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'FOCUS', productsViewed: 1 }),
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
    } else {
      setProducts([]);
    }
  }, [query]);

  return (
    <div className="mx-auto max-w-4xl space-y-8 py-6">
      {/* Focus Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center rounded-3xl bg-teal-50 px-6 py-10 text-center dark:bg-teal-950/20"
      >
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-600 dark:bg-teal-900/50 dark:text-teal-400">
          <Focus size={32} />
        </div>
        <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
          Focus Mode
        </h1>
        <p className="max-w-md text-gray-600 dark:text-gray-400">
          You are shopping with intention. No distractions, no upsells. Just what you need.
        </p>
      </motion.div>

      {/* Utilities */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex items-center">
          <Suspense fallback={<div>Loading...</div>}>
            <SearchBar className="w-full" />
          </Suspense>
        </div>
        <div>
          <BudgetTracker />
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {query ? (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Results for "{query}"
            </h2>
            <ProductGrid products={products} loading={loading} />
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center text-gray-500 dark:text-gray-400"
          >
            <p>Search for what you came here to buy.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FocusPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <FocusPageContent />
    </Suspense>
  );
}
