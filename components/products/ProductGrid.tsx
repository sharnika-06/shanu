// components/products/ProductGrid.tsx — Responsive product grid with animation
'use client';

import { motion } from 'framer-motion';
import { ProductCard, ProductCardSkeleton } from './ProductCard';
import { PackageSearch } from 'lucide-react';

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

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  emptyMessage?: string;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function ProductGrid({ products, loading, emptyMessage }: ProductGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <PackageSearch size={48} className="mb-4 text-gray-300 dark:text-gray-600" />
        <h3 className="text-lg font-semibold text-gray-500 dark:text-gray-400">
          {emptyMessage || 'No products found'}
        </h3>
        <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">
          Try adjusting your search or filters
        </p>
      </div>
    );
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
    >
      {products.map((product) => (
        <motion.div key={product.id} variants={item}>
          <ProductCard {...product} />
        </motion.div>
      ))}
    </motion.div>
  );
}
