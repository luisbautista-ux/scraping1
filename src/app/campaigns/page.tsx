import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { campaigns } from "@/lib/data";
import { CampaignsDataTable } from "@/components/campaigns/data-table";
import { columns } from "@/components/campaigns/columns";

export default function CampaignsPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader title="Campañas" description="Administre y monitoree sus campañas de simulación de phishing.">
        <Link href="/campaigns/new">
          <Button>Crear Campaña</Button>
        </Link>
      </PageHeader>
      <CampaignsDataTable columns={columns} data={campaigns} />
    </div>
  );
}
