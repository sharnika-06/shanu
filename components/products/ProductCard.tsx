// components/products/ProductCard.tsx — Product card with hover effects and deal badges
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { DealBadge } from '@/components/ui/Badge';
import toast from 'react-hot-toast';

interface PlatformPrice {
  platform: string;
  price: number;
  url: string;
}

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  brand: string;
  rating: number;
  reviewCount: number;
  images: string[];
  category: string;
  platformPrices: PlatformPrice[];
  stock: number;
}

export function ProductCard({
  id,
  name,
  price,
  brand,
  rating,
  reviewCount,
  images,
  category,
  platformPrices,
  stock,
}: ProductCardProps) {
  const { addToCart, mode } = useAppStore();

  // Calculate deal discount (difference between Amazon price and cheapest platform)
  const amazonPrice = platformPrices.find((p) => p.platform === 'Amazon')?.price || price;
  const cheapestPrice = Math.min(...platformPrices.map((p) => p.price));
  const discount = ((amazonPrice - cheapestPrice) / amazonPrice) * 100;
  const showDeal = mode === 'explore' && discount > 15;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: Math.random().toString(36).slice(2),
      productId: id,
      name,
      price,
      image: images[0],
      quantity: 1,
    });
    toast.success(`${name.slice(0, 30)}... added to cart!`, {
      icon: '🛒',
      style: {
        borderRadius: '12px',
        background: '#1f2937',
        color: '#fff',
      },
    });
  };

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="group"
    >
      <Link href={`/product/${id}`}>
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-xl dark:border-gray-800 dark:bg-gray-900">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
            <Image
              src={images[0]}
              alt={name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
            {/* Deal badge */}
            {showDeal && (
              <div className="absolute left-2 top-2">
                <DealBadge discount={discount} />
              </div>
            )}
            {/* Quick add */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ scale: 1.1 }}
              onClick={handleAddToCart}
              className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 hover:bg-indigo-700"
            >
              <ShoppingCart size={16} />
            </motion.button>
            {/* Stock warning */}
            {stock < 10 && (
              <span className="absolute right-2 top-2 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:bg-amber-900 dark:text-amber-300">
                Only {stock} left
              </span>
            )}
          </div>

          {/* Info */}
          <div className="p-4">
            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">{brand}</p>
            <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
              {name}
            </h3>
            <div className="mt-2 flex items-center gap-1">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                {rating.toFixed(1)}
              </span>
              <span className="text-xs text-gray-400">({reviewCount.toLocaleString()})</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                ₹{price.toLocaleString('en-IN')}
              </span>
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                {category}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// Skeleton loading card
export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="aspect-square animate-pulse bg-gray-200 dark:bg-gray-800" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-16 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
        <div className="h-4 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
        <div className="h-3 w-24 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
        <div className="h-5 w-20 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
      </div>
    </div>
  );
}
