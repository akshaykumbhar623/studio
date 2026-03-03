'use client';

import { Bar, BarChart, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent
} from '@/components/ui/chart';
import type { AnalyticsData } from '@/lib/types';

interface SubjectBreakdownProps {
  data: AnalyticsData['subjectBreakdown'];
}

const chartConfig = {
  correct: {
    label: 'Correct',
    color: 'hsl(var(--primary))',
  },
  incorrect: {
    label: 'Incorrect',
    color: 'hsl(var(--destructive))',
  },
};

export function SubjectBreakdown({ data }: SubjectBreakdownProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Subject Breakdown</CardTitle>
        <CardDescription>Correct vs. Incorrect answers by subject.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <BarChart
            accessibilityLayer
            data={data}
            layout="vertical"
            margin={{ right: 16 }}
          >
            <XAxis type="number" hide />
            <YAxis
              dataKey="subject"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value}
              className="text-xs"
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
             <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="correct" stackId="a" fill="var(--color-correct)" radius={[0, 4, 4, 0]} />
            <Bar dataKey="incorrect" stackId="a" fill="var(--color-incorrect)" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
