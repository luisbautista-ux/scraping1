'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { CalendarIcon, Loader2, Mail } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { emailTemplates } from '@/lib/data';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';
import { cn } from '@/lib/utils';
import { TemplateRecommender } from './template-recommender';
import { useToast } from '@/hooks/use-toast';
import { sendCampaign } from '@/app/actions/send-campaign';
import { useRouter } from 'next/navigation';
import { Textarea } from '../ui/textarea';

const formSchema = z.object({
  name: z.string().min(2, 'El nombre de la campaña debe tener al menos 2 caracteres.'),
  description: z.string().optional(),
  templateId: z.string({ required_error: 'Por favor, seleccione una plantilla de correo.' }),
  targetEmails: z.string().min(1, 'Debe ingresar al menos un correo electrónico.'),
  startDate: z.date({ required_error: 'Se requiere una fecha de inicio.' }),
  endDate: z.date({ required_error: 'Se requiere una fecha de finalización.' }),
});

export function CampaignForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
      targetEmails: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    const result = await sendCampaign({
      templateId: values.templateId,
      targetEmails: values.targetEmails,
    });
    setIsSubmitting(false);

    if (result.success) {
      toast({
        title: '¡Campaña Programada!',
        description: result.message || 'Los correos han sido enviados correctamente.',
      });
      router.push('/campaigns');
    } else {
      toast({
        title: 'Error al Enviar la Campaña',
        description: result.error || 'Ocurrió un problema inesperado.',
        variant: 'destructive',
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Detalles de la Campaña</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre de la Campaña</FormLabel>
                  <FormControl>
                    <Input placeholder="Ej: Prueba de Seguridad Onboarding Q1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción (Opcional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Una breve descripción de los objetivos de la campaña" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Plantilla de Correo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <FormField
              control={form.control}
              name="templateId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Seleccionar Plantilla</FormLabel>
                  <div className="flex items-center gap-2">
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Elija una plantilla de correo de phishing" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {emailTemplates.map((template) => (
                          <SelectItem key={template.id} value={template.id}>
                            {template.name} ({template.difficulty})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <TemplateRecommender onSelectTemplate={(id) => form.setValue('templateId', id)} />
                  </div>
                  <FormDescription>
                    Este es el correo que se enviará a los objetivos.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Audiencia Objetivo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <FormField
                control={form.control}
                name="targetEmails"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel className='flex items-center gap-2'>
                        <Mail className="w-4 h-4" /> 
                        Correos Electrónicos de Destino
                    </FormLabel>
                     <FormControl>
                        <Textarea
                            placeholder="Ingrese uno o más correos electrónicos, separados por comas o saltos de línea."
                            className="min-h-[100px]"
                            {...field}
                        />
                    </FormControl>
                    <FormDescription>
                        Puede pegar múltiples correos aquí.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Programación de la Campaña</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
             <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Fecha de Inicio</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? (
                              format(field.value, 'PPP', { locale: es })
                            ) : (
                              <span>Elige una fecha</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          locale={es}
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date < new Date() || date < new Date('1900-01-01')
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="endDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Fecha de Finalización</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? (
                              format(field.value, 'PPP', { locale: es })
                            ) : (
                              <span>Elige una fecha</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          locale={es}
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date < new Date() || date < new Date('1900-01-01')
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
          </CardContent>
        </Card>

        <div className="flex justify-end gap-2">
            <Button variant="outline" type="button" disabled={isSubmitting}>Guardar como Borrador</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting ? 'Programando...' : 'Programar Campaña'}
            </Button>
        </div>
      </form>
    </Form>
  );
}
