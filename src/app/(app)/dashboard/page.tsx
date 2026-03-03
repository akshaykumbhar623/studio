'use client';

import { useUser } from '@/firebase';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { PerformanceChart } from '@/components/dashboard/performance-chart';
import { SubjectBreakdown } from '@/components/dashboard/subject-breakdown';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import type { AnalyticsData, RecentActivity as RecentActivityType } from '@/lib/types';

// Mock data, in a real app this would come from a backend/database
const analyticsData: AnalyticsData = {
  totalTests: 12,
  averageAccuracy: 78,
  strongestSubject: 'Cell Biology',
  weakestSubject: 'Genetics',
  performanceTrend: [
    { date: 'Jan', score: 65 },
    { date: 'Feb', score: 70 },
    { date: 'Mar', score: 68 },
    { date: 'Apr', score: 75 },
    { date: 'May', score: 78 },
    { date: 'Jun', score: 82 },
  ],
  subjectBreakdown: [
    { subject: 'Biochemistry', correct: 35, incorrect: 10 },
    { subject: 'Cell Biology', correct: 45, incorrect: 5 },
    { subject: 'Genetics', correct: 20, incorrect: 15 },
    { subject: 'Immunology', correct: 30, incorrect: 8 },
  ],
};

const recentActivityData: RecentActivityType[] = [
    { id: 'act1', type: 'quiz', title: 'Biochemistry: Enzymes', score: 80, date: '2 days ago' },
    { id: 'act2', type: 'exam', title: 'GATE Full Mock Test #3', score: 72, date: '5 days ago' },
    { id: 'act3', type: 'quiz', title: 'Cell Biology: Cell Cycle', score: 90, date: '1 week ago' },
];


export default function DashboardPage() {
  const { user } = useUser();
  const displayName = user?.displayName?.split(' ')[0] || 'User';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {displayName}!</h1>
        <p className="text-muted-foreground">Here's a summary of your progress. Keep up the great work.</p>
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
