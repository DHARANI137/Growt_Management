
'use server';
/**
 * @fileOverview An AI-powered tool that predicts parking occupancy.
 *
 * - predictOccupancy - A function that handles the occupancy prediction process.
 */
import { ai } from '@/ai/genkit';
import { OccupancyPredictionInputSchema, OccupancyPredictionOutputSchema, type OccupancyPredictionInput, type OccupancyPredictionOutput } from '@/ai/schemas';

const prompt = ai.definePrompt({
    name: 'predictParkingOccupancyPrompt',
    input: { schema: OccupancyPredictionInputSchema },
    output: { schema: OccupancyPredictionOutputSchema },
    prompt: `You are a parking prediction model for a large temple complex.
Based on the following inputs, predict the parking occupancy percentage for the specified lot in the next 30 minutes.
A higher number means the lot will be more full.

- Parking Lot ID: {{{slotId}}}
- Time of Day: {{{timeOfDay}}}
- Day of Week: {{{dayOfWeek}}}
- Weather: {{{weather}}}

Consider that weekends, festival days, and evenings generally lead to higher occupancy. Bad weather might decrease it slightly.
Return only the predicted occupancy percentage.
`,
});

const predictOccupancyFlow = ai.defineFlow(
  {
    name: 'predictOccupancyFlow',
    inputSchema: OccupancyPredictionInputSchema,
    outputSchema: OccupancyPredictionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

export async function predictOccupancy(input: OccupancyPredictionInput): Promise<OccupancyPredictionOutput> {
    return predictOccupancyFlow(input);
}
