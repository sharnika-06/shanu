// components/ui/Badge.tsx — Badge display component
'use client';

import { motion } from 'framer-motion';

interface BadgeProps {
  icon: string;
  name: string;
  description: string;
  earned: boolean;
  earnedAt?: string;
}

export function BadgeDisplay({ icon, name, description, earned, earnedAt }: BadgeProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`relative flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition-all ${
        earned
          ? 'border-amber-200 bg-gradient-to-br from-amber-50 to-yellow-50 shadow-lg shadow-amber-100/50 dark:border-amber-800 dark:from-amber-950/50 dark:to-yellow-950/50 dark:shadow-amber-900/20'
          : 'border-gray-200 bg-gray-50 opacity-50 grayscale dark:border-gray-800 dark:bg-gray-900'
      }`}
    >
      <span className="text-3xl">{icon}</span>
      <h3 className={`text-sm font-bold ${earned ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}`}>
        {name}
      </h3>
      <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
      {earned && earnedAt && (
        <span className="text-[10px] text-amber-600 dark:text-amber-400">
          Earned {new Date(earnedAt).toLocaleDateString()}
        </span>
      )}
      {!earned && (
        <span className="text-[10px] font-medium text-gray-400">🔒 Locked</span>
      )}
    </motion.div>
  );
}

// Small deal badge for product cards
export function DealBadge({ discount }: { discount: number }) {
  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
    >
      🔥 {Math.round(discount)}% cheaper elsewhere
    </motion.span>
  );
}
