// src/ai/flows/enhance-aesthetics-with-ai.ts
'use server';

/**
 * @fileOverview An AI agent that enhances the aesthetics of the AniFlow app based on the anime title.
 *
 * - enhanceAesthetics - A function that takes the anime title and returns the suggested glow color and background particle style.
 * - EnhanceAestheticsInput - The input type for the enhanceAesthetics function.
 * - EnhanceAestheticsOutput - The return type for the enhanceAesthetics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceAestheticsInputSchema = z.object({
  animeTitle: z.string().describe('The title of the anime currently playing.'),
});
export type EnhanceAestheticsInput = z.infer<typeof EnhanceAestheticsInputSchema>;

const EnhanceAestheticsOutputSchema = z.object({
  glowColor: z.string().describe('A CSS color value for the glow effect around the video player.'),
  particleStyle: z.string().describe('A description of the animated background particle style to use.'),
});
export type EnhanceAestheticsOutput = z.infer<typeof EnhanceAestheticsOutputSchema>;

export async function enhanceAesthetics(input: EnhanceAestheticsInput): Promise<EnhanceAestheticsOutput> {
  return enhanceAestheticsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'enhanceAestheticsPrompt',
  input: {schema: EnhanceAestheticsInputSchema},
  output: {schema: EnhanceAestheticsOutputSchema},
  prompt: `You are an AI aesthetic advisor for the AniFlow anime status player app.

  Given the title of the anime, you will suggest a visually appealing glow color for the video player and a style for the animated background particles to enhance the user experience.

  The glow color should be a valid CSS color value (e.g., "#RRGGBB", "hsl(H, S, L)", or a color name like "skyblue").
  The particle style should be a short description that can be used to generate animated particles (e.g., "glowing neon shards", "swirling cherry blossoms", or "dark energy").

  Anime Title: {{{animeTitle}}}

  Please provide the glow color and particle style suggestions in the format specified by the output schema. Be creative and match the anime.
`,
});

const enhanceAestheticsFlow = ai.defineFlow(
  {
    name: 'enhanceAestheticsFlow',
    inputSchema: EnhanceAestheticsInputSchema,
    outputSchema: EnhanceAestheticsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
