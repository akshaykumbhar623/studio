import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Icons } from "@/components/icons";
import type { AnalyticsData } from "@/lib/types";

interface StatsCardsProps {
  data: AnalyticsData;
}

export function StatsCards({ data }: StatsCardsProps) {
  const stats = [
    { title: "Total Tests", value: data.totalTests, icon: Icons.exam },
    { title: "Average Accuracy", value: `${data.averageAccuracy}%`, icon: Icons.checkCircle },
    { title: "Strongest Subject", value: data.strongestSubject, icon: Icons.book },
    { title: "Weakest Subject", value: data.weakestSubject, icon: Icons.warning },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
