// app/api/search/autocomplete/route.ts — Autocomplete suggestions
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');

    if (!q || q.length < 2) {
      return NextResponse.json({ suggestions: [] });
    }

    // Search products for name suggestions
    const products = await prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { brand: { contains: q, mode: 'insensitive' } },
          { category: { contains: q, mode: 'insensitive' } },
        ],
      },
      select: { name: true, category: true },
      take: 10,
    });

    // Build unique suggestions
    const suggestions: { type: string; text: string }[] = [];
    const seen = new Set<string>();

    // Add matching categories first
    const categories = [...new Set(products.map((p) => p.category))];
    for (const cat of categories) {
      if (!seen.has(cat.toLowerCase())) {
        suggestions.push({ type: 'category', text: cat });
        seen.add(cat.toLowerCase());
      }
    }

    // Add product names
    for (const product of products) {
      if (!seen.has(product.name.toLowerCase()) && suggestions.length < 5) {
        suggestions.push({ type: 'product', text: product.name });
        seen.add(product.name.toLowerCase());
      }
    }

    return NextResponse.json({ suggestions: suggestions.slice(0, 5) });
  } catch (error) {
    console.error('Autocomplete error:', error);
    return NextResponse.json({ suggestions: [] });
  }
}
