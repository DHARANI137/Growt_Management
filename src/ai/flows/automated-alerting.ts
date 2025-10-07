// src/ai/flows/automated-alerting.ts
'use server';

/**
 * @fileOverview An AI-powered tool that automatically generates alerts based on detected patterns and potential safety concerns from sensor data.
 *
 * - generateAlert - A function that handles the alert generation process.
 * - GenerateAlertInput - The input type for the generateAlert function.
 * - GenerateAlertOutput - The return type for the generateAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAlertInputSchema = z.object({
  sensorData: z.string().describe('The sensor data collected from the temple.'),
  historicalAlerts: z.string().optional().describe('Historical alert data for context.'),
});
export type GenerateAlertInput = z.infer<typeof GenerateAlertInputSchema>;

const GenerateAlertOutputSchema = z.object({
  alertTitle: z.string().describe('A title for the generated alert.'),
  alertMessage: z.string().describe('The detailed message for the generated alert, describing the potential safety concern.'),
  severity: z.enum(['low', 'medium', 'high']).describe('The severity level of the alert.'),
  suggestedAction: z.string().describe('A suggested action to address the safety concern.'),
});
export type GenerateAlertOutput = z.infer<typeof GenerateAlertOutputSchema>;

export async function generateAlert(input: GenerateAlertInput): Promise<GenerateAlertOutput> {
  return generateAlertFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAlertPrompt',
  input: {schema: GenerateAlertInputSchema},
  output: {schema: GenerateAlertOutputSchema},
  prompt: `You are an AI assistant designed to generate alerts for temple authorities based on sensor data.

You should analyze the provided sensor data and identify any patterns or anomalies that could indicate a potential safety concern.
Consider the historical alert data to provide context and identify recurring issues.

Based on your analysis, generate an alert with the following information:
- alertTitle: A concise title for the alert.
- alertMessage: A detailed message describing the potential safety concern, including the relevant sensor data and historical context.
- severity: The severity level of the alert (low, medium, or high), based on the potential impact of the safety concern.
- suggestedAction: A suggested action for the temple authorities to take to address the safety concern.

Sensor Data: {{{sensorData}}}
Historical Alerts: {{{historicalAlerts}}}

Please make sure the alert is clear, concise, and actionable.
`,
});

const generateAlertFlow = ai.defineFlow(
  {
    name: 'generateAlertFlow',
    inputSchema: GenerateAlertInputSchema,
    outputSchema: GenerateAlertOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
