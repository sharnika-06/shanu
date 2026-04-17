// app/api/orders/route.ts — Create and list orders
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { checkAndAwardBadges, trackEvent } from '@/lib/analytics';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const orders = await prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error('Orders GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, total, address, payment, mode = 'EXPLORE' } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Items required' }, { status: 400 });
    }

    const session = await getServerSession(authOptions);
    const userId = session?.user ? (session.user as any).id : null;

    // Create order (supports guest checkout)
    const order = await prisma.order.create({
      data: {
        userId: userId || 'guest',
        items,
        total,
        address,
        payment,
        status: 'confirmed',
      },
    });

    // If authenticated, handle analytics and badges
    if (userId) {
      // Clear server-side cart
      await prisma.cartItem.deleteMany({ where: { userId } });

      // Track spending analytics
      await trackEvent(userId, mode as 'FOCUS' | 'EXPLORE', {
        amountSpent: total,
        productsBought: items.length,
      });

      // Check for new badges
      const newBadges = await checkAndAwardBadges(userId);

      return NextResponse.json({ order, newBadges });
    }

    return NextResponse.json({ order, newBadges: [] });
  } catch (error) {
    console.error('Orders POST error:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
