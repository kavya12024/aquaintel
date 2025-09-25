'use server';

/**
 * @fileOverview This file implements the DetectFakeNews flow, which analyzes a news article or content
 * and determines the likelihood of it being fake news, providing a confidence score.
 *
 * @fileOverview
 * - detectFakeNews - A function that takes news content as input and returns a confidence score indicating the likelihood of it being fake news.
 * - DetectFakeNewsInput - The input type for the detectFakeNews function.
 * - DetectFakeNewsOutput - The return type for the detectFakeNews function, including the isFake boolean and confidence score.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectFakeNewsInputSchema = z.object({
  content: z.string().describe('The news article or content to analyze.'),
});
export type DetectFakeNewsInput = z.infer<typeof DetectFakeNewsInputSchema>;

const DetectFakeNewsOutputSchema = z.object({
  isFake: z.boolean().describe('Whether the content is likely fake news.'),
  confidenceScore: z
    .number()
    .describe('The confidence score (0-1) indicating the likelihood of the content being fake.'),
});
export type DetectFakeNewsOutput = z.infer<typeof DetectFakeNewsOutputSchema>;

export async function detectFakeNews(input: DetectFakeNewsInput): Promise<DetectFakeNewsOutput> {
  return detectFakeNewsFlow(input);
}

const detectFakeNewsPrompt = ai.definePrompt({
  name: 'detectFakeNewsPrompt',
  input: {schema: DetectFakeNewsInputSchema},
  output: {schema: DetectFakeNewsOutputSchema},
  prompt: `You are an AI trained to detect fake news. Analyze the following content and determine the likelihood of it being fake news.

Content: {{{content}}}

Provide a confidence score between 0 and 1, where 0 indicates definitely not fake and 1 indicates definitely fake. Also determine a boolean value isFake whether the content is fake or not.
`,
});

const detectFakeNewsFlow = ai.defineFlow(
  {
    name: 'detectFakeNewsFlow',
    inputSchema: DetectFakeNewsInputSchema,
    outputSchema: DetectFakeNewsOutputSchema,
  },
  async input => {
    const {output} = await detectFakeNewsPrompt(input);
    return output!;
  }
);
