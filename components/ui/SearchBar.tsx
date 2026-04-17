// components/ui/SearchBar.tsx — Debounced search with autocomplete
'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Loader2, TrendingUp } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

interface Suggestion {
  type: 'product' | 'category';
  text: string;
  id?: string;
}

interface SearchBarProps {
  className?: string;
  large?: boolean;
  onSearch?: (query: string) => void;
}

export function SearchBar({ className = '', large = false, onSearch }: SearchBarProps) {
  const { searchQuery, setSearchQuery, mode, setSessionBudget } = useAppStore();
  const [query, setQuery] = useState(searchQuery);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Debounced autocomplete
  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search/autocomplete?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data.suggestions || []);
          setShowSuggestions(true);
        }
      } catch {
        // Silently fail autocomplete
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Close on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = useCallback(
    (searchTerm: string) => {
      setSearchQuery(searchTerm);
      setSessionBudget(null); // Clear session budget on new search
      setShowSuggestions(false);
      if (onSearch) {
        onSearch(searchTerm);
      } else {
        const path = mode === 'explore' ? '/' : '/focus';
        router.push(`${path}?q=${encodeURIComponent(searchTerm)}`);
      }
    },
    [setSearchQuery, setSessionBudget, mode, onSearch, router]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter') {
      if (selectedIndex >= 0 && suggestions[selectedIndex]) {
        handleSearch(suggestions[selectedIndex].text);
      } else {
        handleSearch(query);
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div
        className={`flex items-center rounded-2xl border bg-white transition-all dark:bg-gray-900 ${
          large
            ? 'h-14 px-5 shadow-lg shadow-black/5 border-gray-200 dark:border-gray-700 focus-within:shadow-xl focus-within:border-indigo-300 dark:focus-within:border-indigo-700'
            : 'h-10 px-3 border-gray-200 dark:border-gray-700 focus-within:border-indigo-400'
        }`}
      >
        <Search size={large ? 20 : 16} className="text-gray-400 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedIndex(-1);
          }}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search products, brands, categories..."
          className={`flex-1 bg-transparent outline-none ${
            large ? 'ml-3 text-base' : 'ml-2 text-sm'
          } text-gray-900 placeholder:text-gray-400 dark:text-gray-100`}
        />
        {loading && <Loader2 size={16} className="animate-spin text-gray-400" />}
        {query && !loading && (
          <button
            onClick={() => {
              setQuery('');
              setSuggestions([]);
              inputRef.current?.focus();
            }}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Autocomplete dropdown */}
      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-900"
          >
            {suggestions.map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => handleSearch(suggestion.text)}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors ${
                  idx === selectedIndex
                    ? 'bg-indigo-50 dark:bg-indigo-950'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {suggestion.type === 'category' ? (
                  <TrendingUp size={14} className="text-indigo-500" />
                ) : (
                  <Search size={14} className="text-gray-400" />
                )}
                <span className="text-gray-700 dark:text-gray-300">{suggestion.text}</span>
                <span className="ml-auto text-xs text-gray-400">{suggestion.type}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
