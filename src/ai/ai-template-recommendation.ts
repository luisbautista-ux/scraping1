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
  employeeRole: z.string().describe('The role of the employee.'),
  employeeDepartment: z.string().describe('The department of the employee.'),
});
export type TemplateSuggestionInput = z.infer<typeof TemplateSuggestionInputSchema>;

const TemplateSuggestionOutputSchema = z.object({
  templateSuggestion: z.string().describe('The suggested phishing email template name.'),
  reason: z.string().describe('The reason for suggesting this template.'),
});
export type TemplateSuggestionOutput = z.infer<typeof TemplateSuggestionOutputSchema>;

export async function suggestTemplate(input: TemplateSuggestionInput): Promise<TemplateSuggestionOutput> {
  return suggestTemplateFlow(input);
}

const prompt = ai.definePrompt({
  name: 'templateSuggestionPrompt',
  input: {schema: TemplateSuggestionInputSchema},
  output: {schema: TemplateSuggestionOutputSchema},
  prompt: `You are an expert in cybersecurity and phishing simulations. Given the employee's role and department, suggest a relevant phishing email template and explain why it is suitable for them.

Employee Role: {{{employeeRole}}}
Employee Department: {{{employeeDepartment}}}

Suggest one template name from these options: FalsoCorreoActualizacionContrasena, FalsoMensajeAlertaITSecurity, FalsaComunicacionRRHHBeneficios, FalsoMensajeProveedorInternoFirmaDocumento.
Be brief. Return the reason in less than 10 words.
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
