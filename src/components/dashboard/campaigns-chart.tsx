'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { campaigns } from '@/lib/data';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';

const chartConfig = {
  clickRate: {
    label: "Click Rate",
    color: "hsl(var(--destructive))",
  },
  reportRate: {
    label: "Report Rate",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export function CampaignsChart() {
  const chartData = campaigns
    .filter(c => c.status !== 'Draft')
    .map(c => ({
      name: c.name.split(' ')[0],
      clickRate: c.clickRate,
      reportRate: c.reportRate,
    }));

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}%`}
        />
        <ChartTooltip
            cursor={{ fill: 'hsl(var(--muted))' }}
            content={<ChartTooltipContent indicator="dot" />}
        />
        <Legend iconSize={10} />
        <Bar dataKey="clickRate" fill="var(--color-clickRate)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="reportRate" fill="var(--color-reportRate)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
