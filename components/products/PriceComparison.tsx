// components/products/PriceComparison.tsx — Compare prices across platforms
'use client';

import { ExternalLink, Check } from 'lucide-react';

interface PlatformPrice {
  platform: string;
  price: number;
  url: string;
}

export function PriceComparison({ platformPrices }: { platformPrices: PlatformPrice[] }) {
  if (!platformPrices || platformPrices.length === 0) return null;

  const sorted = [...platformPrices].sort((a, b) => a.price - b.price);
  const lowestPrice = sorted[0].price;

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="bg-gray-50 px-4 py-3 dark:bg-gray-800">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
          📊 Price Comparison
        </h3>
      </div>
      <div className="divide-y divide-gray-100 dark:divide-gray-800">
        {sorted.map((pp) => (
          <div
            key={pp.platform}
            className={`flex items-center justify-between px-4 py-3 ${
              pp.price === lowestPrice
                ? 'bg-emerald-50/50 dark:bg-emerald-950/20'
                : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {pp.platform}
              </span>
              {pp.price === lowestPrice && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                  <Check size={10} />
                  Best Price
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`font-semibold ${
                  pp.price === lowestPrice
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                ₹{pp.price.toLocaleString('en-IN')}
              </span>
              <a
                href={pp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-indigo-600"
              >
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
