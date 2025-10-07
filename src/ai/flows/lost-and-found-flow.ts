'use server';
/**
 * @fileOverview An AI-powered flow to assist with lost and found reports.
 *
 * - reportLostItemOrPerson - A function to handle the report submission.
 * - LostAndFoundInput - The input type for the flow.
 * - LostAndFoundOutput - The output type for the flow.
 */

import { ai } from '@/ai/genkit';
import { LostAndFoundInputSchema, LostAndFoundOutputSchema, type LostAndFoundInput, type LostAndFoundOutput } from '@/ai/schemas';
import { z } from 'genkit';


const prompt = ai.definePrompt({
  name: 'lostAndFoundPrompt',
  input: { schema: LostAndFoundInputSchema },
  output: { schema: LostAndFoundOutputSchema.pick({ message: true, potentialMatchFound: true }) },
  prompt: `You are a helpful assistant at a temple's lost and found center.
A user has submitted the following report:
- Type: {{{reportType}}}
- Description: {{{description}}}
- Last Seen: {{{lastSeenLocation}}}
{{#if photoDataUri}}- Photo: {{media url=photoDataUri}}{{/if}}

Your task is to:
1. Acknowledge receipt of the report.
2. Simulate a quick search in a database of found items/persons.
3. Based on the description, decide if a potential match is plausible. For this simulation, if the description contains common items like 'phone', 'wallet', 'bag' or is about a 'child' or 'elderly', set potentialMatchFound to true. Otherwise, set it to false.
4. Craft a user-friendly message that confirms the report and informs them about the search status and whether a potential match was found. If a match is found, tell them to visit the help desk for verification.
`,
});

const lostAndFoundFlow = ai.defineFlow(
  {
    name: 'lostAndFoundFlow',
    inputSchema: LostAndFoundInputSchema,
    outputSchema: LostAndFoundOutputSchema,
  },
  async (input) => {
    // Generate a unique report ID
    const reportId = `LF-${Date.now().toString().slice(-8)}`;

    const { output } = await prompt(input);

    if (!output) {
      throw new Error('The AI model did not return a valid output.');
    }
    
    return {
      reportId,
      status: output.potentialMatchFound ? "Potential Match Found" : "Searching",
      message: output.message,
      potentialMatchFound: output.potentialMatchFound,
    };
  }
);

export async function reportLostItemOrPerson(input: LostAndFoundInput): Promise<LostAndFoundOutput> {
  return lostAndFoundFlow(input);
}
