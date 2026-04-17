// components/ui/ModeToggle.tsx — Animated Focus/Explore mode toggle
'use client';

import { motion } from 'framer-motion';
import { Focus, Compass } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';

export function ModeToggle() {
  const { mode, setMode } = useAppStore();
  const router = useRouter();

  const handleToggle = () => {
    const newMode = mode === 'focus' ? 'explore' : 'focus';
    setMode(newMode);
    router.push(newMode === 'focus' ? '/focus' : '/');
  };

  return (
    <button
      onClick={handleToggle}
      className="relative flex h-9 items-center rounded-full bg-gray-100 p-1 dark:bg-gray-800"
      aria-label={`Switch to ${mode === 'focus' ? 'explore' : 'focus'} mode`}
    >
      <motion.div
        className={`absolute h-7 w-20 rounded-full ${
          mode === 'focus'
            ? 'bg-gradient-to-r from-teal-500 to-teal-600'
            : 'bg-gradient-to-r from-violet-500 to-violet-600'
        }`}
        animate={{ x: mode === 'focus' ? 4 : 84 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
      <span
        className={`relative z-10 flex items-center gap-1 px-3 py-1 text-xs font-medium transition-colors ${
          mode === 'focus' ? 'text-white' : 'text-gray-500 dark:text-gray-400'
        }`}
      >
        <Focus size={12} />
        Focus
      </span>
      <span
        className={`relative z-10 flex items-center gap-1 px-3 py-1 text-xs font-medium transition-colors ${
          mode === 'explore' ? 'text-white' : 'text-gray-500 dark:text-gray-400'
        }`}
      >
        <Compass size={12} />
        Explore
      </span>
    </button>
  );
}
