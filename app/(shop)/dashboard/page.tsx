'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { SpendingChart } from '@/components/dashboard/SpendingChart';
import { SavingsBadge } from '@/components/dashboard/SavingsBadge';
import { BadgeDisplay } from '@/components/ui/Badge';
import { Loader2, LayoutDashboard, Award } from 'lucide-react';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetch('/api/analytics/dashboard')
        .then((res) => res.json())
        .then((resData) => setData(resData))
        .finally(() => setLoading(false));
    }
  }, [status, router]);

  if (status === 'loading' || loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-8 py-6">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-900">
          <LayoutDashboard size={24} className="text-indigo-600 dark:text-indigo-400" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Your Insights
          </h1>
          <p className="text-gray-500">Track your mindful shopping journey</p>
        </div>
      </div>

      <SavingsBadge
        totalSaved={data.totalSaved}
        streak={data.streak}
        monthlySummary={data.monthlySummary}
      />

      <SpendingChart
        weeklyData={data.weeklySpending}
        categoryData={data.categoryBreakdown}
      />

      <div className="space-y-6 pt-6">
        <div className="flex items-center gap-2">
          <Award size={24} className="text-amber-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Your Badges</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
          {data.allBadges.map((badge: any) => {
            const userBadge = data.badges.find((ub: any) => ub.badgeId === badge.id);
            return (
              <BadgeDisplay
                key={badge.id}
                icon={badge.icon}
                name={badge.name}
                description={badge.description}
                earned={!!userBadge}
                earnedAt={userBadge?.earnedAt}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
