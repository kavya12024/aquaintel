// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview Provides disease predictions based on submitted health reports.
 *
 * - healthReportDiseasePrediction - A function that handles the health report submission and provides a disease prediction.
 * - HealthReportDiseasePredictionInput - The input type for the healthReportDiseasePrediction function.
 * - HealthReportDiseasePredictionOutput - The return type for the healthReportDiseasePrediction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HealthReportDiseasePredictionInputSchema = z.object({
  symptoms: z
    .array(z.string())
    .describe('A list of symptoms reported by the user.'),
});
export type HealthReportDiseasePredictionInput = z.infer<
  typeof HealthReportDiseasePredictionInputSchema
>;

const HealthReportDiseasePredictionOutputSchema = z.object({
  diseasePrediction: z
    .string()
    .describe('The predicted disease based on the symptoms.'),
});
export type HealthReportDiseasePredictionOutput = z.infer<
  typeof HealthReportDiseasePredictionOutputSchema
>;

export async function healthReportDiseasePrediction(
  input: HealthReportDiseasePredictionInput
): Promise<HealthReportDiseasePredictionOutput> {
  return healthReportDiseasePredictionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'healthReportDiseasePredictionPrompt',
  input: {schema: HealthReportDiseasePredictionInputSchema},
  output: {schema: HealthReportDiseasePredictionOutputSchema},
  prompt: `Based on the following symptoms: {{{symptoms}}}, predict the most likely disease.`,
});

const healthReportDiseasePredictionFlow = ai.defineFlow(
  {
    name: 'healthReportDiseasePredictionFlow',
    inputSchema: HealthReportDiseasePredictionInputSchema,
    outputSchema: HealthReportDiseasePredictionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
