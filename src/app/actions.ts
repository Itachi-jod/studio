'use server';

import { enhanceAesthetics, type EnhanceAestheticsOutput } from "@/ai/flows/enhance-aesthetics-with-ai";

export async function getAestheticSuggestions(animeTitle: string): Promise<EnhanceAestheticsOutput> {
  try {
    const result = await enhanceAesthetics({ animeTitle });
    return result;
  } catch (error) {
    console.error("Error getting aesthetic suggestions:", error);
    // Return a default/fallback style on error
    return {
      glowColor: 'hsl(285 100% 50%)', // Default accent color
      particleStyle: 'default',
    };
  }
}
