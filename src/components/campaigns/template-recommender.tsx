'use client';

import { useState } from 'react';
import { Bot, Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { users, emailTemplates } from '@/lib/data';
import type { EmailTemplate } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Label } from '../ui/label';
import { suggestTemplate, type TemplateSuggestionOutput } from '@/ai/ai-template-recommendation';


type TemplateRecommenderProps = {
  onSelectTemplate: (templateId: string) => void;
};

export function TemplateRecommender({ onSelectTemplate }: TemplateRecommenderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [department, setDepartment] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [recommendation, setRecommendation] = useState<EmailTemplate & {reason: string} | null>(null);
  const { toast } = useToast();

  const uniqueDepartments = [...new Set(users.map(u => u.department))];
  const uniqueRoles = [...new Set(users.map(u => u.role))];


  const handleGetRecommendation = async () => {
    if (!department || !role) {
      toast({
        title: "Información Faltante",
        description: "Por favor, seleccione un departamento y un rol.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    setRecommendation(null);
    try {
        const result: TemplateSuggestionOutput = await suggestTemplate({ employeeRole: role, employeeDepartment: department });
        const template = emailTemplates.find(t => t.name === result.templateSuggestion);
        if (template) {
          setRecommendation({...template, reason: result.reason});
        } else {
           throw new Error('Template not found');
        }

    } catch (error) {
        console.error(error);
        toast({
            title: "Error de IA",
            description: "No se pudo obtener una recomendación. Por favor, inténtelo de nuevo.",
            variant: "destructive",
        });
    } finally {
        setIsLoading(false);
    }
  };

  const handleUseTemplate = () => {
    if (recommendation) {
      onSelectTemplate(recommendation.id);
      toast({
        title: "Plantilla Seleccionada",
        description: `"${recommendation.name}" se ha aplicado a la campaña.`,
      });
      setIsOpen(false);
      resetState();
    }
  };

  const resetState = () => {
    setDepartment(null);
    setRole(null);
    setRecommendation(null);
    setIsLoading(false);
  }

  const onOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
        resetState();
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" type="button">
          <Bot className="h-4 w-4" />
          <span className="sr-only">Obtener Recomendación de IA</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Recomendador de Plantillas con IA
          </DialogTitle>
          <DialogDescription>
            Obtenga una sugerencia de plantilla basada en el perfil del objetivo para una máxima efectividad.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="department" className="text-right">
              Departamento
            </Label>
            <Select onValueChange={setDepartment}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Seleccione un departamento" />
              </SelectTrigger>
              <SelectContent>
                {uniqueDepartments.map(dept => <SelectItem key={dept} value={dept}>{dept}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="role" className="text-right">
              Rol
            </Label>
             <Select onValueChange={setRole}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Seleccione un rol" />
              </SelectTrigger>
              <SelectContent>
                {uniqueRoles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading && (
            <div className="flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )}

        {recommendation && !isLoading && (
            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20 space-y-2">
                <h4 className="font-semibold text-lg">{recommendation.name}</h4>
                <p className="text-sm text-muted-foreground italic">Razón: {recommendation.reason}</p>
                <div className="flex justify-between items-center text-sm pt-2">
                    <span className="font-medium">Asunto:</span>
                    <span>"{recommendation.subject}"</span>
                </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="font-medium">Dificultad:</span>
                    <span className="font-semibold">{recommendation.difficulty}</span>
                </div>
            </div>
        )}

        <DialogFooter>
          {recommendation ? (
            <Button onClick={handleUseTemplate} className="w-full">Usar esta Plantilla</Button>
          ) : (
            <Button onClick={handleGetRecommendation} disabled={isLoading} className="w-full">
              {isLoading ? 'Analizando...' : 'Obtener Recomendación'}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
