// lib/analytics.ts — Analytics helpers for tracking and dashboard
import { prisma } from './prisma';
import { startOfDay, subDays, startOfMonth, endOfMonth, format } from 'date-fns';

/**
 * Track a user action (page view, mode change, purchase)
 */
export async function trackEvent(
  userId: string,
  mode: 'FOCUS' | 'EXPLORE',
  data: {
    amountSpent?: number;
    amountSaved?: number;
    productsViewed?: number;
    productsBought?: number;
  }
) {
  const today = startOfDay(new Date());

  // Upsert today's analytics entry for this mode
  const existing = await prisma.userAnalytics.findFirst({
    where: {
      userId,
      mode,
      date: {
        gte: today,
        lt: new Date(today.getTime() + 24 * 60 * 60 * 1000),
      },
    },
  });

  if (existing) {
    await prisma.userAnalytics.update({
      where: { id: existing.id },
      data: {
        amountSpent: { increment: data.amountSpent || 0 },
        amountSaved: { increment: data.amountSaved || 0 },
        productsViewed: { increment: data.productsViewed || 0 },
        productsBought: { increment: data.productsBought || 0 },
      },
    });
  } else {
    await prisma.userAnalytics.create({
      data: {
        userId,
        mode,
        amountSpent: data.amountSpent || 0,
        amountSaved: data.amountSaved || 0,
        productsViewed: data.productsViewed || 0,
        productsBought: data.productsBought || 0,
      },
    });
  }

  // Update streak if in FOCUS mode
  if (mode === 'FOCUS') {
    await updateStreak(userId);
  }
}

/**
 * Update user's streak — consecutive days with at least 1 focus mode session
 */
async function updateStreak(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { streak: true, lastActiveDate: true },
  });

  if (!user) return;

  const today = startOfDay(new Date());
  const lastActive = user.lastActiveDate ? startOfDay(new Date(user.lastActiveDate)) : null;

  if (!lastActive) {
    // First focus session ever
    await prisma.user.update({
      where: { id: userId },
      data: { streak: 1, lastActiveDate: today },
    });
  } else if (lastActive.getTime() === today.getTime()) {
    // Already active today, no change
    return;
  } else if (today.getTime() - lastActive.getTime() === 24 * 60 * 60 * 1000) {
    // Consecutive day — increment streak
    await prisma.user.update({
      where: { id: userId },
      data: { streak: { increment: 1 }, lastActiveDate: today },
    });
  } else {
    // Streak broken — reset to 1
    await prisma.user.update({
      where: { id: userId },
      data: { streak: 1, lastActiveDate: today },
    });
  }
}

/**
 * Get dashboard data for user
 */
export async function getDashboardData(userId: string) {
  const now = new Date();
  const sevenDaysAgo = subDays(now, 7);
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);

  // Weekly spending
  const weeklyAnalytics = await prisma.userAnalytics.findMany({
    where: {
      userId,
      date: { gte: sevenDaysAgo },
    },
    orderBy: { date: 'asc' },
  });

  // Aggregate spending by day
  const weeklySpending: { date: string; amount: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const day = subDays(now, i);
    const dayStr = format(day, 'yyyy-MM-dd');
    const dayAnalytics = weeklyAnalytics.filter(
      (a) => format(new Date(a.date), 'yyyy-MM-dd') === dayStr
    );
    const amount = dayAnalytics.reduce((sum, a) => sum + a.amountSpent, 0);
    weeklySpending.push({ date: format(day, 'EEE'), amount });
  }

  // Category breakdown from orders
  const orders = await prisma.order.findMany({
    where: {
      userId,
      createdAt: { gte: monthStart, lte: monthEnd },
    },
  });

  const categoryMap: Record<string, number> = {};
  for (const order of orders) {
    const items = order.items as any[];
    for (const item of items) {
      // Try to get product category
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        select: { category: true },
      });
      const cat = product?.category || 'Other';
      categoryMap[cat] = (categoryMap[cat] || 0) + item.price * item.quantity;
    }
  }

  const categoryBreakdown = Object.entries(categoryMap).map(([category, amount]) => ({
    category,
    amount,
  }));

  // Monthly summary
  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);
  const ordersPlaced = orders.length;
  const avgPerOrder = ordersPlaced > 0 ? totalSpent / ordersPlaced : 0;

  // Total saved
  const allAnalytics = await prisma.userAnalytics.findMany({
    where: { userId },
  });
  const totalSaved = allAnalytics.reduce((sum, a) => sum + a.amountSaved, 0);

  // User streak
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { streak: true, totalSaved: true },
  });

  // Badges
  const userBadges = await prisma.userBadge.findMany({
    where: { userId },
    include: { badge: true },
  });

  const allBadges = await prisma.badge.findMany();

  return {
    weeklySpending,
    categoryBreakdown,
    monthlySummary: {
      totalSpent,
      ordersPlaced,
      avgPerOrder: Math.round(avgPerOrder),
    },
    totalSaved: user?.totalSaved || totalSaved,
    streak: user?.streak || 0,
    badges: userBadges,
    allBadges,
  };
}

/**
 * Check and award badges based on user activity
 */
export async function checkAndAwardBadges(userId: string): Promise<string[]> {
  const newBadges: string[] = [];
  const existingBadges = await prisma.userBadge.findMany({
    where: { userId },
    include: { badge: true },
  });
  const earnedNames = new Set(existingBadges.map((ub) => ub.badge.name));

  const allBadges = await prisma.badge.findMany();
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { streak: true, totalSaved: true },
  });

  // Count focus mode sessions
  const focusSessions = await prisma.userAnalytics.count({
    where: { userId, mode: 'FOCUS' },
  });

  // Count times stayed under budget (orders where total < user budget)
  const userWithBudget = await prisma.user.findUnique({
    where: { id: userId },
    select: { budget: true },
  });

  const orders = await prisma.order.findMany({ where: { userId } });

  for (const badge of allBadges) {
    if (earnedNames.has(badge.name)) continue;

    let earned = false;

    switch (badge.name) {
      case 'First Focus':
        earned = focusSessions >= 1;
        break;
      case 'Focus Shopper':
        earned = focusSessions >= 5;
        break;
      case 'Budget Hero':
        if (userWithBudget?.budget) {
          const underBudgetCount = orders.filter((o) => o.total <= userWithBudget.budget!).length;
          earned = underBudgetCount >= 3;
        }
        break;
      case 'Smart Saver':
        earned = (user?.totalSaved || 0) >= 500;
        break;
      case '7-Day Streak':
        earned = (user?.streak || 0) >= 7;
        break;
    }

    if (earned) {
      await prisma.userBadge.create({
        data: { userId, badgeId: badge.id },
      });
      newBadges.push(badge.name);
    }
  }

  return newBadges;
}
