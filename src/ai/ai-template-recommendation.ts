// src/ai/ai-template-recommendation.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow to suggest relevant phishing email templates based on employee roles and departments.
 *
 * - suggestTemplate - A function that suggests phishing email templates.
 * - TemplateSuggestionInput - The input type for the suggestTemplate function.
 * - TemplateSuggestionOutput - The return type for the suggestTemplate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TemplateSuggestionInputSchema = z.object({
  employeeRole: z.string().describe('El rol del empleado.'),
  employeeDepartment: z.string().describe('El departamento del empleado.'),
});
export type TemplateSuggestionInput = z.infer<typeof TemplateSuggestionInputSchema>;

const TemplateSuggestionOutputSchema = z.object({
  templateSuggestion: z.string().describe('El nombre de la plantilla de correo de phishing sugerida.'),
  reason: z.string().describe('La razón para sugerir esta plantilla.'),
});
export type TemplateSuggestionOutput = z.infer<typeof TemplateSuggestionOutputSchema>;

export async function suggestTemplate(input: TemplateSuggestionInput): Promise<TemplateSuggestionOutput> {
  return suggestTemplateFlow(input);
}

const prompt = ai.definePrompt({
  name: 'templateSuggestionPrompt',
  input: {schema: TemplateSuggestionInputSchema},
  output: {schema: TemplateSuggestionOutputSchema},
  prompt: `Eres un experto en ciberseguridad y simulaciones de phishing. Dado el rol y departamento del empleado, sugiere una plantilla de correo de phishing relevante y explica por qué es adecuada para ellos.

Rol del Empleado: {{{employeeRole}}}
Departamento del Empleado: {{{employeeDepartment}}}

Sugiere un nombre de plantilla de estas opciones: Falso Restablecimiento de Contraseña, Alerta de Seguridad de TI, Comunicado de Beneficios de RRHH, Falsa Firma de Documento.
Sé breve. Devuelve la razón en menos de 10 palabras.
`,
});

const suggestTemplateFlow = ai.defineFlow(
  {
    name: 'suggestTemplateFlow',
    inputSchema: TemplateSuggestionInputSchema,
    outputSchema: TemplateSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
