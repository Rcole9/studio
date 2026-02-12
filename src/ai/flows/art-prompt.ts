'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export async function generateArtPrompt(theme: string): Promise<string> {
  return await artPromptFlow({ theme });
}

const artPromptFlow = ai.defineFlow(
  {
    name: 'artPromptGenerator',
    inputSchema: z.object({ theme: z.string() }),
    outputSchema: z.string(),
  },
  async ({ theme }) => {
    const llmResponse = await ai.generate({
      prompt: `Generate a unique and inspiring art prompt based on the following theme: "${theme}". The prompt should be concise, imaginative, and visually descriptive. Avoid common clichés. Focus on creating a scene or concept that sparks creativity.`,
      model: 'googleai/gemini-2.5-flash',
      temperature: 0.8,
    });

    return llmResponse.text;
  }
);
