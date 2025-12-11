// src/ai/flows/generate-blog-topic-suggestions.ts
'use server';
/**
 * @fileOverview Generates blog topic suggestions using GenAI.
 *
 * - generateBlogTopicSuggestions - A function that generates blog topic suggestions.
 * - GenerateBlogTopicSuggestionsInput - The input type for the generateBlogTopicSuggestions function.
 * - GenerateBlogTopicSuggestionsOutput - The return type for the generateBlogTopicSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogTopicSuggestionsInputSchema = z.object({
  clinicType: z.enum(['Dental', 'Skin', 'Hair']).describe('The type of clinic.'),
  keywords: z.string().describe('Keywords related to the clinic and patient education.'),
});
export type GenerateBlogTopicSuggestionsInput = z.infer<
  typeof GenerateBlogTopicSuggestionsInputSchema
>;

const GenerateBlogTopicSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of suggested blog topics.'),
});
export type GenerateBlogTopicSuggestionsOutput = z.infer<
  typeof GenerateBlogTopicSuggestionsOutputSchema
>;

export async function generateBlogTopicSuggestions(
  input: GenerateBlogTopicSuggestionsInput
): Promise<GenerateBlogTopicSuggestionsOutput> {
  return generateBlogTopicSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBlogTopicSuggestionsPrompt',
  input: {schema: GenerateBlogTopicSuggestionsInputSchema},
  output: {schema: GenerateBlogTopicSuggestionsOutputSchema},
  prompt: `You are a content creation expert for healthcare clinics.
  Suggest 5 engaging blog topics for a {{{clinicType}}} clinic, focusing on patient education.
  Incorporate these keywords: {{{keywords}}}. Return the suggestions as an array of strings.
  Follow this format:
  {
    "suggestions": ["Suggestion 1", "Suggestion 2", "Suggestion 3", "Suggestion 4", "Suggestion 5"]
  }`,
});

const generateBlogTopicSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateBlogTopicSuggestionsFlow',
    inputSchema: GenerateBlogTopicSuggestionsInputSchema,
    outputSchema: GenerateBlogTopicSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
