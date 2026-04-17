'use client';

import { useAppStore } from '@/store/useAppStore';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, AlertTriangle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, sessionBudget } = useAppStore();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const overBudget = sessionBudget ? total > sessionBudget : false;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <div className="mb-6 rounded-full bg-indigo-50 p-6 dark:bg-indigo-950/30">
          <ShoppingBag size={48} className="text-indigo-400 dark:text-indigo-600" />
        </div>
        <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-gray-100">
          Your cart is empty
        </h2>
        <p className="mb-8 text-gray-500">Looks like you haven't added anything yet.</p>
        <Link
          href="/"
          className="rounded-xl bg-indigo-600 px-8 py-3.5 font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl py-8">
      <h1 className="mb-8 text-3xl font-bold text-gray-900 dark:text-gray-100">
        Shopping Cart ({cart.length})
      </h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {overBudget && (
            <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-400">
              <AlertTriangle size={16} />
              You've exceeded your Focus Mode budget of ₹{sessionBudget?.toLocaleString('en-IN')}!
            </div>
          )}

          {cart.map((item) => (
            <motion.div
              layout
              key={item.productId}
              className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-4">
                  <h3 className="line-clamp-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {item.name}
                  </h3>
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="flex items-end justify-between">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                  <div className="flex items-center rounded-lg border border-gray-200 dark:border-gray-700">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 h-fit sticky top-24">
          <h2 className="mb-6 text-lg font-bold text-gray-900 dark:text-gray-100">
            Order Summary
          </h2>
          <div className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium text-gray-900 dark:text-gray-100">
                ₹{total.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-medium text-emerald-600 dark:text-emerald-400">Free</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>Included</span>
            </div>
            <div className="my-4 border-t border-gray-200 dark:border-gray-800" />
            <div className="flex justify-between text-base font-bold text-gray-900 dark:text-gray-100">
              <span>Total</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>
          <Link
            href="/checkout"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Checkout <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
