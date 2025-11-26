// This is a placeholder file to simulate an AI flow.
// Per project instructions, code in the src/ai directory should not be modified.

import { defineFlow } from 'genkit';
import { z } from 'zod';
import { ai } from '../genkit';

export const recommendTemplateFlow = defineFlow(
  {
    name: 'recommendTemplateFlow',
    inputSchema: z.object({
      role: z.string(),
      department: z.string(),
    }),
    outputSchema: z.object({
      templateId: z.string(),
      reasoning: z.string(),
    }),
  },
  async (input) => {
    // In a real scenario, this would use a model to generate a recommendation.
    // For this mock, we'll return a predefined recommendation.
    console.log(`AI flow running for: ${JSON.stringify(input)}`);

    let templateId = 'tpl_3'; // Default to 'Easy'
    let reasoning = 'Employees in this role are often less technical, so a simple benefits-related email is effective.';

    if (input.department === 'IT') {
      templateId = 'tpl_2';
      reasoning = 'IT professionals are more aware of security, so a convincing, technical-looking alert is needed to test them.'
    } else if (input.department === 'Sales' || input.department === 'Finance') {
      templateId = 'tpl_4';
      reasoning = 'Roles that handle documents and contracts are good targets for document-signing phishing attacks.'
    }
    
    return {
      templateId,
      reasoning
    };
  }
);
