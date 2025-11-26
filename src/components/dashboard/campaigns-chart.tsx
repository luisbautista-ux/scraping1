'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { campaigns } from '@/lib/data';
import { ChartTooltipContent } from '@/components/ui/chart';

export function CampaignsChart() {
  const chartData = campaigns
    .filter(c => c.status !== 'Draft')
    .map(c => ({
      name: c.name.split(' ')[0],
      clickRate: c.clickRate,
      reportRate: c.reportRate,
    }));

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={chartData}>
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
        <Tooltip
            content={<ChartTooltipContent indicator="dot" />}
            cursor={{ fill: 'hsl(var(--muted))' }}
        />
        <Legend iconSize={10} />
        <Bar dataKey="clickRate" name="Click Rate" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
        <Bar dataKey="reportRate" name="Report Rate" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
