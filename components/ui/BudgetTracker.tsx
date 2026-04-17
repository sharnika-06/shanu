// components/ui/BudgetTracker.tsx — Session budget progress bar for Focus Mode
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, AlertTriangle, Check, X } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export function BudgetTracker() {
  const { sessionBudget, setSessionBudget, cart } = useAppStore();
  const [inputOpen, setInputOpen] = useState(false);
  const [budgetInput, setBudgetInput] = useState('');

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const percentage = sessionBudget ? Math.min((cartTotal / sessionBudget) * 100, 100) : 0;
  const overBudget = sessionBudget ? cartTotal > sessionBudget : false;

  const handleSetBudget = () => {
    const amount = parseFloat(budgetInput);
    if (amount > 0) {
      setSessionBudget(amount);
      setInputOpen(false);
      setBudgetInput('');
    }
  };

  return (
    <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-emerald-50 p-4 dark:border-teal-800 dark:from-teal-950/50 dark:to-emerald-950/50">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900">
            <Wallet size={16} className="text-teal-600 dark:text-teal-400" />
          </div>
          <span className="text-sm font-semibold text-teal-800 dark:text-teal-200">
            Session Budget
          </span>
        </div>
        {sessionBudget ? (
          <button
            onClick={() => setSessionBudget(null)}
            className="text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
          >
            <X size={14} />
          </button>
        ) : null}
      </div>

      {sessionBudget ? (
        <div className="space-y-3">
          {/* Progress bar */}
          <div className="relative h-3 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <motion.div
              className={`h-full rounded-full ${
                overBudget
                  ? 'bg-gradient-to-r from-red-500 to-red-600'
                  : percentage > 75
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600'
                  : 'bg-gradient-to-r from-teal-500 to-emerald-500'
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">
              ₹{cartTotal.toLocaleString('en-IN')} / ₹{sessionBudget.toLocaleString('en-IN')}
            </span>
            <span className={`font-medium ${overBudget ? 'text-red-500' : 'text-emerald-600 dark:text-emerald-400'}`}>
              {overBudget
                ? `₹${(cartTotal - sessionBudget).toLocaleString('en-IN')} over`
                : `₹${(sessionBudget - cartTotal).toLocaleString('en-IN')} left`}
            </span>
          </div>

          {/* Over budget warning */}
          <AnimatePresence>
            {overBudget && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2 rounded-lg bg-red-100 px-3 py-2 text-xs text-red-700 dark:bg-red-950 dark:text-red-300"
              >
                <AlertTriangle size={14} />
                You&apos;ve exceeded your budget! Consider removing some items.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          {inputOpen ? (
            <motion.div
              key="input"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex gap-2"
            >
              <input
                type="number"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                placeholder="Enter budget (₹)"
                className="flex-1 rounded-lg border border-teal-200 bg-white px-3 py-2 text-sm outline-none focus:border-teal-500 dark:border-teal-700 dark:bg-gray-900"
                onKeyDown={(e) => e.key === 'Enter' && handleSetBudget()}
                autoFocus
              />
              <button
                onClick={handleSetBudget}
                className="rounded-lg bg-teal-600 p-2 text-white hover:bg-teal-700"
              >
                <Check size={16} />
              </button>
            </motion.div>
          ) : (
            <motion.button
              key="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setInputOpen(true)}
              className="w-full rounded-lg border-2 border-dashed border-teal-300 py-3 text-sm font-medium text-teal-600 transition-colors hover:border-teal-400 hover:bg-teal-50 dark:border-teal-700 dark:text-teal-400 dark:hover:bg-teal-950"
            >
              + Set a spending budget
            </motion.button>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
