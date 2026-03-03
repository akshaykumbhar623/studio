import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/components/icons';
import type { RecentActivity } from '@/lib/types';

interface RecentActivityProps {
  data: RecentActivity[];
}

export function RecentActivity({ data }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>
          A log of your most recent quizzes and exams.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((activity) => (
            <div key={activity.id} className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                {activity.type === 'quiz' ? (
                  <Icons.practice className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <Icons.exam className="h-5 w-5 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium">{activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.date}</p>
              </div>
              <Badge variant={activity.score > 75 ? 'default' : 'secondary'} className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                Score: {activity.score}%
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
