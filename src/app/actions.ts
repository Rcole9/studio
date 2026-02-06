'use server';

import { runFlow } from '@genkit-ai/next/server';
import { artPromptGenerator } from '@/ai/flows/art-prompt';
import { z } from 'zod';

const themeSchema = z.string().min(1, 'Theme cannot be empty.');

export async function generatePrompt(theme: string) {
  try {
    const validatedTheme = themeSchema.safeParse(theme);
    if (!validatedTheme.success) {
      return { error: validatedTheme.error.issues[0].message };
    }

    const prompt = await runFlow(artPromptGenerator, { theme: validatedTheme.data });
    return { prompt };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate prompt. Please try again.' };
  }
}
