import { StatsCards } from '@/components/dashboard/stats-cards';
import { PerformanceChart } from '@/components/dashboard/performance-chart';
import { SubjectBreakdown } from '@/components/dashboard/subject-breakdown';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { mockAnalyticsData, mockRecentActivity, mockUser } from '@/lib/data';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {mockUser.name.split(' ')[0]}!</h1>
        <p className="text-muted-foreground">Here's a summary of your progress. Keep up the great work.</p>
      </div>

      <StatsCards data={mockAnalyticsData} />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PerformanceChart data={mockAnalyticsData.performanceTrend} />
        </div>
        <div className="lg:col-span-1">
          <SubjectBreakdown data={mockAnalyticsData.subjectBreakdown} />
        </div>
      </div>
      
      <RecentActivity data={mockRecentActivity} />
    </div>
  );
}
