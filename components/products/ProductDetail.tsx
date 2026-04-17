// components/products/ProductDetail.tsx — Full product detail with image gallery
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShoppingCart, Truck, Shield, RefreshCw, Minus, Plus } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { PriceComparison } from './PriceComparison';
import toast from 'react-hot-toast';

interface ProductDetailProps {
  product: {
    id: string;
    name: string;
    description: string;
    price: number;
    brand: string;
    rating: number;
    reviewCount: number;
    images: string[];
    category: string;
    stock: number;
    tags: string[];
    platformPrices: any[];
    reviews?: any[];
  };
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useAppStore();

  const handleAddToCart = () => {
    addToCart({
      id: Math.random().toString(36).slice(2),
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity,
    });
    toast.success('Added to cart!', {
      icon: '🛒',
      style: { borderRadius: '12px', background: '#1f2937', color: '#fff' },
    });
  };

  const reviews = (product.reviews as any[]) || [];

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Image Gallery */}
      <div className="space-y-4">
        <motion.div
          className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800"
          layoutId={`product-image-${product.id}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative h-full w-full"
            >
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
        {/* Thumbnails */}
        <div className="flex gap-3">
          {product.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(idx)}
              className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 transition-all ${
                idx === selectedImage
                  ? 'border-indigo-500 ring-2 ring-indigo-200 dark:ring-indigo-800'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-400'
              }`}
            >
              <Image src={img} alt="" fill className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        <div>
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">{product.brand}</p>
          <h1 className="mt-1 text-2xl font-bold text-gray-900 dark:text-gray-100 lg:text-3xl">
            {product.name}
          </h1>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={
                    i < Math.floor(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-gray-300 dark:text-gray-600'
                  }
                />
              ))}
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-sm text-gray-400">
              ({product.reviewCount.toLocaleString()} reviews)
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-50 p-6 dark:from-indigo-950/50 dark:to-violet-950/50">
          <span className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <p className="mt-1 text-sm text-gray-500">Inclusive of all taxes</p>
        </div>

        {/* Stock */}
        <div className="flex items-center gap-2">
          <div
            className={`h-2 w-2 rounded-full ${
              product.stock > 10 ? 'bg-emerald-500' : product.stock > 0 ? 'bg-amber-500' : 'bg-red-500'
            }`}
          />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {product.stock > 10
              ? 'In Stock'
              : product.stock > 0
              ? `Only ${product.stock} left`
              : 'Out of Stock'}
          </span>
        </div>

        {/* Quantity & Add to Cart */}
        <div className="flex items-center gap-4">
          <div className="flex items-center rounded-xl border border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-3 text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800 rounded-l-xl"
            >
              <Minus size={16} />
            </button>
            <span className="w-12 text-center font-medium text-gray-900 dark:text-gray-100">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
              className="p-3 text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800 rounded-r-xl"
            >
              <Plus size={16} />
            </button>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart size={18} />
            Add to Cart
          </motion.button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Truck, label: 'Free Delivery' },
            { icon: Shield, label: '1yr Warranty' },
            { icon: RefreshCw, label: '7-day Return' },
          ].map((feature) => (
            <div
              key={feature.label}
              className="flex flex-col items-center rounded-xl border border-gray-100 bg-gray-50 p-3 text-center dark:border-gray-800 dark:bg-gray-900"
            >
              <feature.icon size={18} className="mb-1 text-gray-500" />
              <span className="text-xs text-gray-600 dark:text-gray-400">{feature.label}</span>
            </div>
          ))}
        </div>

        {/* Description */}
        <div>
          <h3 className="mb-2 font-semibold text-gray-900 dark:text-gray-100">Description</h3>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {product.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Price Comparison */}
        <PriceComparison platformPrices={product.platformPrices} />

        {/* Reviews */}
        {reviews.length > 0 && (
          <div>
            <h3 className="mb-4 font-semibold text-gray-900 dark:text-gray-100">
              Customer Reviews
            </h3>
            <div className="space-y-4">
              {reviews.map((review: any, idx: number) => (
                <div
                  key={idx}
                  className="rounded-xl border border-gray-100 p-4 dark:border-gray-800"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {review.name}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star size={12} className="fill-amber-400 text-amber-400" />
                      <span className="text-xs text-gray-500">{Number(review.rating).toFixed(1)}</span>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{review.comment}</p>
                  <p className="mt-2 text-xs text-gray-400">
                    {new Date(review.date).toLocaleDateString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
