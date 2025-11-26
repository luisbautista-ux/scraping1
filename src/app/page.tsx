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
      <PageHeader title="Panel de Control" description="Resumen de la concientización sobre phishing en su organización.">
        <Link href="/campaigns/new">
          <Button>Crear Campaña</Button>
        </Link>
      </PageHeader>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <MetricCard
          title="Tasa de Clics General"
          value="12.5%"
          trend="2.1% desde el mes pasado"
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
        />
        <MetricCard
          title="Tasa de Reportes"
          value="78.2%"
          trend="5.3% desde el mes pasado"
          icon={<Activity className="h-4 w-4 text-muted-foreground" />}
        />
        <MetricCard
          title="Campañas Activas"
          value="4"
          icon={<BarChart3 className="h-4 w-4 text-muted-foreground" />}
        />
        <MetricCard
          title="Mejor Desempeño"
          value="Depto. de Marketing"
          trend="95% tasa de reportes"
          icon={<ArrowUpRight className="h-4 w.4 text-muted-foreground" />}
        />
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Rendimiento de Campañas</CardTitle>
            <CardDescription>
              Tasas de clics vs. reportes de las últimas 6 campañas.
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
