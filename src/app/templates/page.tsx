import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { emailTemplates } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function TemplatesPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <PageHeader
        title="Plantillas de Correo"
        description="Administre las plantillas de correo de phishing utilizadas en sus campañas."
      >
        <Button>Crear Plantilla</Button>
      </PageHeader>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {emailTemplates.map(template => (
          <Card key={template.id}>
            <CardHeader>
              <CardTitle className="flex justify-between items-start">
                <span>{template.name}</span>
                <Badge variant="outline" className={cn(
                  template.difficulty === 'Difícil' && 'border-red-500 text-red-500',
                  template.difficulty === 'Medio' && 'border-yellow-500 text-yellow-500',
                  template.difficulty === 'Fácil' && 'border-green-500 text-green-500',
                )}>
                  {template.difficulty}
                </Badge>
              </CardTitle>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-sm p-3 bg-muted rounded-md">
                <p className="font-medium text-muted-foreground">Asunto:</p>
                <p>{template.subject}</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm">Editar</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
