'use client';

import { useEffect, useState, use } from 'react';
import { ProductDetail } from '@/components/products/ProductDetail';
import { ProductCard } from '@/components/products/ProductCard';
import { useAppStore } from '@/store/useAppStore';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [product, setProduct] = useState<any>(null);
  const [similar, setSimilar] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { mode } = useAppStore();

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data.product);

          // If in explore mode, fetch similar products conceptually
          if (mode === 'explore' && data.product?.category) {
            const simRes = await fetch(`/api/products?category=${encodeURIComponent(data.product.category)}&limit=4`);
            if (simRes.ok) {
              const simData = await simRes.json();
              setSimilar(simData.products.filter((p: any) => p.id !== id).slice(0, 4));
            }
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id, mode]);

  if (loading) {
    return <div className="py-20 text-center">Loading product...</div>;
  }

  if (!product) {
    return <div className="py-20 text-center">Product not found</div>;
  }

  return (
    <div className="space-y-16 py-6">
      <ProductDetail product={product} />

      {/* "You may also like" - Only in Explore Mode */}
      {mode === 'explore' && similar.length > 0 && (
        <div className="space-y-6 border-t border-gray-200 pt-16 dark:border-gray-800">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            You may also like
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {similar.map((p) => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
