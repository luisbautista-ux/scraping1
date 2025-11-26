import { Activity, ArrowUpRight, BarChart3, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { MetricCard } from '@/components/dashboard/metric-card';
import { CampaignsChart } from '@/components/dashboard/campaigns-chart';
import { Leaderboard } from '@/components/dashboard/leaderboard';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";


export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader title="Dashboard" description="Overview of your organization's phishing awareness.">
        <Link href="/campaigns/new">
          <Button>Create Campaign</Button>
        </Link>
      </PageHeader>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <MetricCard
          title="Overall Click Rate"
          value="12.5%"
          trend="2.1% from last month"
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
        />
        <MetricCard
          title="Report Rate"
          value="78.2%"
          trend="5.3% from last month"
          icon={<Activity className="h-4 w-4 text-muted-foreground" />}
        />
        <MetricCard
          title="Campaigns Active"
          value="4"
          icon={<BarChart3 className="h-4 w-4 text-muted-foreground" />}
        />
        <MetricCard
          title="Top Performer"
          value="Marketing Dept."
          trend="95% report rate"
          icon={<ArrowUpRight className="h-4 w.4 text-muted-foreground" />}
        />
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Campaign Performance</CardTitle>
            <CardDescription>
              Click vs. Report rates for the last 6 campaigns.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <CampaignsChart />
          </CardContent>
        </Card>
        <div className="flex flex-col gap-4">
          <Leaderboard />
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
