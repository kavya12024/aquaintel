'use server';
/**
 * @fileOverview Flow for detecting disease outbreaks and visualizing affected areas on a map.
 *
 * - detectOutbreak - A function that initiates the outbreak detection process.
 * - DetectOutbreakInput - The input type for the detectOutbreak function.
 * - DetectOutbreakOutput - The return type for the detectOutbreak function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const DetectOutbreakInputSchema = z.object({
  symptoms: z.array(z.string()).describe('List of reported symptoms.'),
  waterQualityData: z.object({
    pH: z.number().describe('pH level of the water.'),
    TDS: z.number().describe('Total dissolved solids in the water.'),
    turbidity: z.number().describe('Turbidity of the water.'),
    location: z.string().describe('The location of the water sample.'),
  }).describe('Water quality data.'),
  location: z.string().describe('The general geographical location for outbreak detection.'),
});
export type DetectOutbreakInput = z.infer<typeof DetectOutbreakInputSchema>;

const DetectOutbreakOutputSchema = z.object({
  outbreakDetected: z.boolean().describe('Whether an outbreak is detected.'),
  disease: z.string().describe('The identified disease, if any.'),
  affectedAreas: z.array(z.string()).describe('List of affected areas.'),
  clusterData: z.string().describe('Data for clustering affected areas on a map (e.g., GeoJSON).'),
  severity: z.string().describe('Severity of the outbreak (e.g., low, medium, high).'),
  recommendations: z.string().describe('Recommendations for public health officials.'),
});
export type DetectOutbreakOutput = z.infer<typeof DetectOutbreakOutputSchema>;

export async function detectOutbreak(input: DetectOutbreakInput): Promise<DetectOutbreakOutput> {
  return detectOutbreakFlow(input);
}

const outbreakDetectionPrompt = ai.definePrompt({
  name: 'outbreakDetectionPrompt',
  input: {
    schema: DetectOutbreakInputSchema,
  },
  output: {
    schema: DetectOutbreakOutputSchema,
  },
  prompt: `You are an expert epidemiologist responsible for detecting disease outbreaks.

  Analyze the following data to determine if an outbreak is occurring in the specified location.

  Symptoms: {{{symptoms}}}
  Water Quality Data: pH - {{{waterQualityData.pH}}}, TDS - {{{waterQualityData.TDS}}}, Turbidity - {{{waterQualityData.turbidity}}}, Location - {{{waterQualityData.location}}}
  General Location: {{{location}}}

  Based on this data, determine:
  - Whether an outbreak is detected (outbreakDetected: boolean).
  - The most likely disease (disease: string).
  - The specific affected areas (affectedAreas: string[]).
  - Data for clustering affected areas on a map (clusterData: string, e.g., GeoJSON format).
  - The severity of the outbreak (severity: string, e.g., low, medium, high).
  - Provide recommendations for public health officials (recommendations: string).

  Respond in a structured JSON format as defined in the output schema.
  `,
});

const detectOutbreakFlow = ai.defineFlow(
  {
    name: 'detectOutbreakFlow',
    inputSchema: DetectOutbreakInputSchema,
    outputSchema: DetectOutbreakOutputSchema,
  },
  async input => {
    const {output} = await outbreakDetectionPrompt(input);
    return output!;
  }
);
