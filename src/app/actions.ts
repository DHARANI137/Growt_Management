'use server';

import { generateAlert, GenerateAlertInput, GenerateAlertOutput } from '@/ai/flows/automated-alerting';

export async function handleGenerateAlert(input: GenerateAlertInput): Promise<GenerateAlertOutput> {
  try {
    const output = await generateAlert(input);
    return output;
  } catch (error) {
    console.error('Error in handleGenerateAlert:', error);
    throw new Error('Failed to generate alert due to a server error.');
  }
}
