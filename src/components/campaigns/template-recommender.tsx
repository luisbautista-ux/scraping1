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

// Mock AI function
async function recommendTemplate(role: string, department: string): Promise<EmailTemplate> {
    console.log(`AI is thinking for role: ${role} and department: ${department}`);
    // Simulate API call
    return new Promise(resolve => {
        setTimeout(() => {
            // Simple logic for mock: 'Hard' for IT, 'Medium' for Sales/Finance, 'Easy' for others.
            let recommended: EmailTemplate;
            if (department === 'IT') {
                recommended = emailTemplates.find(t => t.id === 'tpl_2')!;
            } else if (department === 'Sales' || department === 'Finance') {
                recommended = emailTemplates.find(t => t.id === 'tpl_4')!;
            } else {
                recommended = emailTemplates.find(t => t.id === 'tpl_3')!;
            }
            resolve(recommended);
        }, 1500);
    });
}


type TemplateRecommenderProps = {
  onSelectTemplate: (templateId: string) => void;
};

export function TemplateRecommender({ onSelectTemplate }: TemplateRecommenderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [department, setDepartment] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [recommendation, setRecommendation] = useState<EmailTemplate | null>(null);
  const { toast } = useToast();

  const uniqueDepartments = [...new Set(users.map(u => u.department))];
  const uniqueRoles = [...new Set(users.map(u => u.role))];


  const handleGetRecommendation = async () => {
    if (!department || !role) {
      toast({
        title: "Missing Information",
        description: "Please select both a department and a role.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    setRecommendation(null);
    try {
        const result = await recommendTemplate(role, department);
        setRecommendation(result);
    } catch (error) {
        toast({
            title: "AI Error",
            description: "Could not fetch a recommendation. Please try again.",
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
        title: "Template Selected",
        description: `"${recommendation.name}" has been applied to the campaign.`,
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
          <span className="sr-only">Get AI Recommendation</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            AI Template Recommender
          </DialogTitle>
          <DialogDescription>
            Get a template suggestion based on the target's profile for maximum effectiveness.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="department" className="text-right">
              Department
            </Label>
            <Select onValueChange={setDepartment}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select a department" />
              </SelectTrigger>
              <SelectContent>
                {uniqueDepartments.map(dept => <SelectItem key={dept} value={dept}>{dept}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="role" className="text-right">
              Role
            </Label>
             <Select onValueChange={setRole}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select a role" />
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
                <p className="text-sm text-muted-foreground">{recommendation.description}</p>
                <div className="flex justify-between items-center text-sm">
                    <span className="font-medium">Subject:</span>
                    <span>"{recommendation.subject}"</span>
                </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="font-medium">Difficulty:</span>
                    <span className="font-semibold">{recommendation.difficulty}</span>
                </div>
            </div>
        )}

        <DialogFooter>
          {recommendation ? (
            <Button onClick={handleUseTemplate} className="w-full">Use This Template</Button>
          ) : (
            <Button onClick={handleGetRecommendation} disabled={isLoading} className="w-full">
              {isLoading ? 'Analyzing...' : 'Get Recommendation'}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
