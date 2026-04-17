// app/api/analytics/track/route.ts — Track user events
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { trackEvent } from '@/lib/analytics';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const { mode, amountSpent, amountSaved, productsViewed, productsBought } = await request.json();

    await trackEvent(userId, mode || 'EXPLORE', {
      amountSpent,
      amountSaved,
      productsViewed,
      productsBought,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Analytics track error:', error);
    return NextResponse.json({ error: 'Failed to track' }, { status: 500 });
  }
}
