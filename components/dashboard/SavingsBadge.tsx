// components/dashboard/SavingsBadge.tsx — Savings display + streak counter
'use client';

import { motion } from 'framer-motion';
import { Flame, Target, TrendingDown, ShoppingBag } from 'lucide-react';

interface SavingsBadgeProps {
  totalSaved: number;
  streak: number;
  monthlySummary: {
    totalSpent: number;
    ordersPlaced: number;
    avgPerOrder: number;
  };
}

export function SavingsBadge({ totalSaved, streak, monthlySummary }: SavingsBadgeProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* Savings */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-5 dark:border-emerald-800 dark:from-emerald-950/50 dark:to-teal-950/50"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900">
            <TrendingDown size={20} className="text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Total Saved</p>
            <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">
              ₹{totalSaved.toLocaleString('en-IN')}
            </p>
          </div>
        </div>
        <p className="mt-2 text-xs text-emerald-600/70 dark:text-emerald-400/70">
          By shopping in Focus Mode
        </p>
      </motion.div>

      {/* Streak */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-5 dark:border-amber-800 dark:from-amber-950/50 dark:to-orange-950/50"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-900">
            <Flame size={20} className="text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <p className="text-xs font-medium text-amber-600 dark:text-amber-400">Streak</p>
            <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">
              {streak} {streak === 1 ? 'day' : 'days'}
            </p>
          </div>
        </div>
        <p className="mt-2 text-xs text-amber-600/70 dark:text-amber-400/70">
          Consecutive mindful shopping
        </p>
      </motion.div>

      {/* Monthly Spent */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-violet-50 p-5 dark:border-indigo-800 dark:from-indigo-950/50 dark:to-violet-950/50"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-900">
            <ShoppingBag size={20} className="text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">This Month</p>
            <p className="text-2xl font-bold text-indigo-700 dark:text-indigo-300">
              ₹{monthlySummary.totalSpent.toLocaleString('en-IN')}
            </p>
          </div>
        </div>
        <p className="mt-2 text-xs text-indigo-600/70 dark:text-indigo-400/70">
          {monthlySummary.ordersPlaced} orders placed
        </p>
      </motion.div>

      {/* Avg Per Order */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-purple-50 p-5 dark:border-violet-800 dark:from-violet-950/50 dark:to-purple-950/50"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 dark:bg-violet-900">
            <Target size={20} className="text-violet-600 dark:text-violet-400" />
          </div>
          <div>
            <p className="text-xs font-medium text-violet-600 dark:text-violet-400">Avg/Order</p>
            <p className="text-2xl font-bold text-violet-700 dark:text-violet-300">
              ₹{monthlySummary.avgPerOrder.toLocaleString('en-IN')}
            </p>
          </div>
        </div>
        <p className="mt-2 text-xs text-violet-600/70 dark:text-violet-400/70">
          Average order value
        </p>
      </motion.div>
    </div>
  );
}
