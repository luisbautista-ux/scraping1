import { PageHeader } from "@/components/shared/page-header";
import { CampaignForm } from "@/components/campaigns/campaign-form";

export default function NewCampaignPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader 
        title="Crear Nueva Campaña" 
        description="Configure y programe una nueva simulación de phishing." 
      />
      <div className="max-w-4xl mx-auto w-full">
        <CampaignForm />
      </div>
    </div>
  );
}
