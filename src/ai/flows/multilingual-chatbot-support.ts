// src/ai/flows/multilingual-chatbot-support.ts
'use server';

/**
 * @fileOverview A multilingual chatbot support AI agent.
 *
 * - multilingualChatbot - A function that handles the chatbot interactions.
 * - MultilingualChatbotInput - The input type for the multilingualChatbot function.
 * - MultilingualChatbotOutput - The return type for the multilingualChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const MultilingualChatbotInputSchema = z.object({
  query: z.string().describe('The user query in any supported language.'),
  language: z
    .enum(['en', 'hi', 'tribal'])
    .describe('The language of the user query.'),
  userId: z.string().describe('The ID of the user interacting with the chatbot.'),
});
export type MultilingualChatbotInput = z.infer<typeof MultilingualChatbotInputSchema>;

const MultilingualChatbotOutputSchema = z.object({
  response: z.string().describe('The chatbot response in the same language as the query.'),
});
export type MultilingualChatbotOutput = z.infer<typeof MultilingualChatbotOutputSchema>;

export async function multilingualChatbot(input: MultilingualChatbotInput): Promise<MultilingualChatbotOutput> {
  return multilingualChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'multilingualChatbotPrompt',
  input: {
    schema: MultilingualChatbotInputSchema,
  },
  output: {
    schema: MultilingualChatbotOutputSchema,
  },
  prompt: `You are a multilingual chatbot that can answer questions about water quality and health.

You can respond in English, Hindi, or a tribal language.

The user query is: {{{query}}}

Respond in the same language as the query.

User ID: {{{userId}}}`,
});

const multilingualChatbotFlow = ai.defineFlow(
  {
    name: 'multilingualChatbotFlow',
    inputSchema: MultilingualChatbotInputSchema,
    outputSchema: MultilingualChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
