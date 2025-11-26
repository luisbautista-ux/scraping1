import { PageHeader } from "@/components/shared/page-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { reportData, campaigns, badges } from "@/lib/data";
import { CheckCircle, MousePointerClick, ShieldAlert, XCircle } from "lucide-react";
import Image from "next/image";

const ReportSignal = ({ signal, details, tip }: { signal: string, details: string, tip: string }) => (
    <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
            <ShieldAlert className="w-6 h-6 text-yellow-500" />
        </div>
        <div>
            <h4 className="font-semibold">{signal}</h4>
            <p className="text-sm text-muted-foreground">{details}</p>
            <p className="mt-1 text-xs text-primary/80 italic"><strong>Consejo:</strong> {tip}</p>
        </div>
    </div>
)

export default function ReportsPage() {
    const completedCampaigns = campaigns.filter(c => c.status === 'Completada');

    return (
        <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            <PageHeader
                title="Mis Reportes de Phishing"
                description="Revise su desempeño en simulaciones pasadas y aprenda cómo mejorar."
            />
            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Historial de Simulaciones</CardTitle>
                            <CardDescription>Haga clic en una campaña para ver su informe detallado.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Accordion type="single" collapsible className="w-full">
                                {completedCampaigns.map((campaign, index) => (
                                    <AccordionItem value={`item-${index}`} key={campaign.id}>
                                        <AccordionTrigger className="font-medium hover:no-underline">
                                            <div className="flex items-center justify-between w-full pr-4">
                                                <span>{campaign.name}</span>
                                                <Badge variant={index === 0 ? "destructive" : "secondary"}>
                                                    {index === 0 ? "Acción Tomada: Clic" : "Acción Tomada: Reportado"}
                                                </Badge>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="p-2">
                                            <Alert variant={index === 0 ? "destructive" : "default"} className={index === 0 ? "" : "bg-green-500/10 border-green-500/50"}>
                                                <div className="flex items-center gap-2">
                                                    {index === 0 ? <XCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                                                    <AlertTitle className="font-bold">
                                                        {index === 0 ? "Hiciste clic en el enlace." : "¡Excelente trabajo! Reportaste el correo."}
                                                    </AlertTitle>
                                                </div>
                                                <AlertDescription className="mt-2 pl-6">
                                                    {index === 0 ? reportData.analysis.whatHappened : "Identificaste correctamente este correo como un intento de phishing y lo reportaste. Esto ayuda a proteger nuestra organización."}
                                                </AlertDescription>
                                            </Alert>

                                            <div className="mt-6 space-y-6">
                                                <h3 className="font-semibold text-lg flex items-center gap-2"><MousePointerClick className="w-5 h-5" /> Señales de Alerta en esta Simulación</h3>
                                                {reportData.analysis.redFlags.map(flag => (
                                                    <ReportSignal key={flag.signal} {...flag} />
                                                ))}
                                            </div>
                                             <div className="mt-6 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                                                <h3 className="font-semibold text-lg text-primary">Qué hacer a continuación</h3>
                                                <p className="text-sm text-primary/80">{reportData.analysis.nextSteps}</p>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle>Mis Insignias</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-3 gap-4">
                            {badges.map(badge => (
                                <div key={badge.id} className="flex flex-col items-center text-center gap-2">
                                    <Image data-ai-hint="shield award" src={badge.iconUrl} alt={badge.name} width={64} height={64} className="rounded-full bg-muted p-2" />
                                    <p className="text-xs font-semibold">{badge.name}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
