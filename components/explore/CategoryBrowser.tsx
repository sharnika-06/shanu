'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Grid, ChevronRight } from 'lucide-react';

const categoryTree: Record<string, any> = {
  'Clothing & Dresses': {
    'Women': ['Dresses', 'Skirts', 'Pants', 'Tops'],
    'Men': ['Shirts', 'Pants', 'Sports'],
    'Kids': ['Boys', 'Girls'],
  },
  'Furniture': ['Living Room', 'Dining', 'Office'],
  'Accessories': ['Watch', 'Handbag', 'Sunglasses'],
  'Makeup Products': ['Lips', 'Eyes', 'Face'],
  'Toys': ['Building', 'Cars', 'Dolls'],
};

export function CategoryBrowser() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentQuery = searchParams.get('q');

  const [activeTop, setActiveTop] = useState<string | null>(null);
  const [activeSub, setActiveSub] = useState<string | null>(null);

  const handleSelect = (term: string, level: 'top' | 'sub' | 'leaf') => {
    if (level === 'top') {
      setActiveTop(activeTop === term ? null : term);
      setActiveSub(null);
    } else if (level === 'sub') {
      setActiveSub(activeSub === term ? null : term);
    }
    
    // Push the search query
    router.push(`/?q=${encodeURIComponent(term)}`);
  };

  return (
    <div className="space-y-4 rounded-2xl bg-white p-5 shadow-sm border border-gray-100 dark:bg-gray-900 dark:border-gray-800">
      <div className="flex items-center gap-2 mb-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900">
          <Grid size={16} className="text-indigo-600 dark:text-indigo-400" />
        </div>
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          Browse Categories
        </h2>
      </div>

      {/* Top Level Categories */}
      <div className="flex flex-wrap gap-2">
        {Object.keys(categoryTree).map((cat) => (
          <button
            key={cat}
            onClick={() => handleSelect(cat, 'top')}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeTop === cat || currentQuery === cat
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sub Level Categories */}
      <AnimatePresence mode="wait">
        {activeTop && !Array.isArray(categoryTree[activeTop]) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 dark:border-gray-800"
          >
            {Object.keys(categoryTree[activeTop]).map((sub) => (
              <button
                key={sub}
                onClick={() => handleSelect(sub, 'sub')}
                className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                  activeSub === sub || currentQuery === sub
                    ? 'bg-violet-500 text-white'
                    : 'bg-violet-50 text-violet-700 hover:bg-violet-100 dark:bg-violet-900/30 dark:text-violet-300'
                }`}
              >
                {sub}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Leaf Level Categories */}
      <AnimatePresence mode="wait">
        {activeTop && activeSub && !Array.isArray(categoryTree[activeTop]) && Array.isArray(categoryTree[activeTop][activeSub]) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 dark:border-gray-800"
          >
            {categoryTree[activeTop][activeSub].map((leaf: string) => (
              <button
                key={leaf}
                onClick={() => handleSelect(leaf, 'leaf')}
                className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs transition-colors ${
                  currentQuery === leaf
                    ? 'bg-fuchsia-500 text-white'
                    : 'bg-fuchsia-50 text-fuchsia-700 hover:bg-fuchsia-100 dark:bg-fuchsia-900/30 dark:text-fuchsia-300'
                }`}
              >
                <ChevronRight size={12} /> {leaf}
              </button>
            ))}
          </motion.div>
        )}
        
        {/* If top level is an array (no sub-objects, just strings) */}
        {activeTop && Array.isArray(categoryTree[activeTop]) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 dark:border-gray-800"
          >
            {categoryTree[activeTop].map((sub: string) => (
              <button
                key={sub}
                onClick={() => handleSelect(sub, 'leaf')}
                className={`flex items-center gap-1 rounded-full px-4 py-1.5 text-sm transition-colors ${
                  currentQuery === sub
                    ? 'bg-violet-500 text-white'
                    : 'bg-violet-50 text-violet-700 hover:bg-violet-100 dark:bg-violet-900/30 dark:text-violet-300'
                }`}
              >
                {sub}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
