
'use server';
/**
 * @fileOverview An AI-powered tool that recommends the best parking slot.
 *
 * - intelligentSlotRecommendation - A function that handles the recommendation process.
 */

import { ai } from '@/ai/genkit';
import { IntelligentSlotRecommendationInputSchema, IntelligentSlotRecommendationOutputSchema, type IntelligentSlotRecommendationInput, type IntelligentSlotRecommendationOutput } from '@/ai/schemas';

const prompt = ai.definePrompt({
  name: 'intelligentSlotRecommendationPrompt',
  input: { schema: IntelligentSlotRecommendationInputSchema },
  output: { schema: IntelligentSlotRecommendationOutputSchema },
  prompt: `You are an intelligent parking assistant for the Somnath Temple. Your task is to recommend the optimal parking slot to a user based on their current location and the predicted availability of parking lots.

Analyze the user's current location: {{currentLocation.latitude}}, {{currentLocation.longitude}}
And the list of available parking slots:
{{#each parkingSlots}}
- Slot ID: {{slotId}}
  - Location: {{location.latitude}}, {{location.longitude}}
  - Predicted Availability: {{predictedAvailability}}%
{{/each}}

Your goal is to find the best balance between proximity to the user and high availability. A slightly further slot with much higher availability might be a better choice than a very close one that is nearly full.

Recommend the single best slot and provide a clear, concise reason for your choice.
`,
});

const intelligentSlotRecommendationFlow = ai.defineFlow(
  {
    name: 'intelligentSlotRecommendationFlow',
    inputSchema: IntelligentSlotRecommendationInputSchema,
    outputSchema: IntelligentSlotRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

export async function intelligentSlotRecommendation(input: IntelligentSlotRecommendationInput): Promise<IntelligentSlotRecommendationOutput> {
  return intelligentSlotRecommendationFlow(input);
}
