'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating success stories from user testimonials.
 *
 * It includes:
 * - `generateSuccessStory`: An asynchronous function that takes user testimonials as input and returns a generated success story.
 * - `GenerateSuccessStoryInput`: The input type definition for the `generateSuccessStory` function.
 * - `GenerateSuccessStoryOutput`: The output type definition for the `generateSuccessStory` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSuccessStoryInputSchema = z.object({
  testimonials: z
    .string()
    .describe(
      'A collection of user testimonials to generate a success story from.'
    ),
});
export type GenerateSuccessStoryInput = z.infer<typeof GenerateSuccessStoryInputSchema>;

const GenerateSuccessStoryOutputSchema = z.object({
  successStory: z
    .string()
    .describe('A compelling success story generated from the testimonials.'),
});
export type GenerateSuccessStoryOutput = z.infer<typeof GenerateSuccessStoryOutputSchema>;

export async function generateSuccessStory(
  input: GenerateSuccessStoryInput
): Promise<GenerateSuccessStoryOutput> {
  return generateSuccessStoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSuccessStoryPrompt',
  input: {schema: GenerateSuccessStoryInputSchema},
  output: {schema: GenerateSuccessStoryOutputSchema},
  prompt: `You are a content manager for FEM, an association in France supporting women.
  You are tasked with creating a compelling success story based on the following user testimonials:

  {{testimonials}}

  Please generate a single, coherent success story that highlights the impact of FEM's support and will inspire others. The success story MUST be in french.
  Write in a way to evoke emotion and empathy, and make it easy to relate to the person in the story.
  Focus on the positive outcomes and transformation achieved through FEM's assistance.`,
});

const generateSuccessStoryFlow = ai.defineFlow(
  {
    name: 'generateSuccessStoryFlow',
    inputSchema: GenerateSuccessStoryInputSchema,
    outputSchema: GenerateSuccessStoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
