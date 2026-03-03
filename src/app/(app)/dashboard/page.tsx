'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { PerformanceChart } from '@/components/dashboard/performance-chart';
import { SubjectBreakdown } from '@/components/dashboard/subject-breakdown';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import type { AnalyticsData, RecentActivity as RecentActivityType, ExamResult } from '@/lib/types';
import { useMemo } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';
import { Icons } from '@/components/icons';

const DashboardLoadingSkeleton = () => (
  <div className="space-y-8">
    <div className="space-y-2">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-96" />
    </div>
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-28 w-full" />
      <Skeleton className="h-28 w-full" />
    </div>
    <div className="grid gap-8 lg:grid-cols-3">
      <Skeleton className="h-96 lg:col-span-2" />
      <Skeleton className="h-96 lg:col-span-1" />
    </div>
    <Skeleton className="h-64 w-full" />
  </div>
);

const DashboardEmptyState = () => (
    <Card className="mt-8">
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                <Icons.exam className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold">No Exam Data Yet</h3>
            <p className="mt-2 text-muted-foreground">Complete an exam in the "Exam Mode" section to see your analytics.</p>
        </CardContent>
    </Card>
);

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const displayName = user?.displayName?.split(' ')[0] || 'User';

  const examResultsQuery = useMemoFirebase(
    () => user ? query(collection(firestore, 'users', user.uid, 'examResults'), orderBy('completedAt', 'desc')) : null,
    [firestore, user]
  );
  const { data: examResults, isLoading: isLoadingResults } = useCollection<ExamResult>(examResultsQuery);

  const analyticsData: AnalyticsData | null = useMemo(() => {
    if (!examResults || examResults.length === 0) {
      return null;
    }

    const totalTests = examResults.length;
    const totalAccuracy = examResults.reduce((acc, result) => acc + result.accuracy, 0);
    const averageAccuracy = Math.round(totalAccuracy / totalTests);

    const subjectMap: Record<string, { correct: number, incorrect: number, total: number }> = {};
    examResults.forEach(result => {
        result.subjectBreakdown.forEach(sub => {
            if (!subjectMap[sub.subject]) {
                subjectMap[sub.subject] = { correct: 0, incorrect: 0, total: 0 };
            }
            subjectMap[sub.subject].correct += sub.correct;
            subjectMap[sub.subject].incorrect += sub.incorrect;
            subjectMap[sub.subject].total += sub.correct + sub.incorrect;
        });
    });
    
    const subjectPerformance = Object.entries(subjectMap).map(([subject, data]) => ({
        subject,
        accuracy: data.total > 0 ? (data.correct / data.total) * 100 : 0,
    }));
    
    subjectPerformance.sort((a, b) => b.accuracy - a.accuracy);

    const strongestSubject = subjectPerformance.length > 0 ? subjectPerformance[0].subject : 'N/A';
    const weakestSubject = subjectPerformance.length > 0 ? subjectPerformance[subjectPerformance.length - 1].subject : 'N/A';

    const subjectBreakdown = Object.entries(subjectMap).map(([subject, data]) => ({
        subject,
        correct: data.correct,
        incorrect: data.incorrect,
    }));
    
    const performanceTrend = examResults
        .slice(0, 6)
        .reverse()
        .map(result => ({
            date: result.completedAt.toDate().toLocaleString('default', { month: 'short' }),
            score: Math.round((result.finalScore / result.totalMarks) * 100),
        }));

    return {
      totalTests,
      averageAccuracy,
      strongestSubject,
      weakestSubject,
      performanceTrend,
      subjectBreakdown,
    };
  }, [examResults]);

  const recentActivityData: RecentActivityType[] | null = useMemo(() => {
      if (!examResults || examResults.length === 0) {
          return null;
      }

      return examResults.slice(0, 3).map(result => ({
          id: result.id,
          type: 'exam',
          title: `${result.examType} Mock Test`,
          score: Math.round((result.finalScore / result.totalMarks) * 100),
          date: formatDistanceToNow(result.completedAt.toDate(), { addSuffix: true }),
      }));
  }, [examResults]);

  if (isUserLoading || isLoadingResults) {
    return <DashboardLoadingSkeleton />;
  }

  if (!analyticsData || !recentActivityData) {
     return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Welcome back, {displayName}!</h1>
                <p className="text-muted-foreground">Here's your performance summary. Keep up the great work!</p>
            </div>
            <DashboardEmptyState />
        </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {displayName}!</h1>
        <p className="text-muted-foreground">Here's your performance summary. Keep up the great work!</p>
      </div>
      
      <StatsCards data={analyticsData} />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <PerformanceChart data={analyticsData.performanceTrend} />
        </div>
        <div className="lg:col-span-1">
            <SubjectBreakdown data={analyticsData.subjectBreakdown} />
        </div>
      </div>
      
      <RecentActivity data={recentActivityData} />
    </div>
  );
}
