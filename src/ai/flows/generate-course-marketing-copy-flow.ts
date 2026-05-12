'use server';
/**
 * @fileOverview A Genkit flow for generating marketing copy for courses at Germany House Akademy.
 *
 * - generateCourseMarketingCopy - A function that generates culturally-nuanced marketing descriptions.
 * - GenerateCourseMarketingCopyInput - The input type for the generateCourseMarketingCopy function.
 * - GenerateCourseMarketingCopyOutput - The return type for the generateCourseMarketingCopy function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const GenerateCourseMarketingCopyInputSchema = z.object({
  courseName: z.string().describe('The name of the course for which to generate marketing copy.'),
  courseDescription: z.string().describe('A brief factual description of what the course entails.'),
  targetAudience: z.string().optional().describe('Specific demographic or professional group for the marketing copy, e.g., "young Moroccan professionals", "students aiming for Germany".'),
  tone: z.enum(['professional', 'inspirational', 'friendly', 'persuasive', 'formal']).default('professional').describe('The desired tone for the marketing copy.'),
  language: z.enum(['ar', 'fr', 'en']).default('en').describe('The language for the generated marketing copy (Arabic, French, or English).'),
  length: z.enum(['short', 'medium', 'long']).default('medium').describe('The desired length of the marketing copy.')
});
export type GenerateCourseMarketingCopyInput = z.infer<typeof GenerateCourseMarketingCopyInputSchema>;

// Output Schema
const GenerateCourseMarketingCopyOutputSchema = z.object({
  marketingCopy: z.string().describe('The generated marketing description for the course.'),
});
export type GenerateCourseMarketingCopyOutput = z.infer<typeof GenerateCourseMarketingCopyOutputSchema>;

// Wrapper function to be called from the client
export async function generateCourseMarketingCopy(input: GenerateCourseMarketingCopyInput): Promise<GenerateCourseMarketingCopyOutput> {
  return generateCourseMarketingCopyFlow(input);
}

// Define the prompt
const marketingCopyPrompt = ai.definePrompt({
  name: 'generateCourseMarketingCopyPrompt',
  input: { schema: GenerateCourseMarketingCopyInputSchema },
  output: { schema: GenerateCourseMarketingCopyOutputSchema },
  prompt: `You are a professional marketing copywriter for "Germany House Akademy", a language and vocational training center in Morocco.
Your task is to create compelling and culturally-nuanced marketing descriptions for courses.

The academy's aesthetic is "Refined European + Arab fusion", conveying a professional, trustworthy, and aspirational image, like a premium European-style academy in Morocco.

Generate marketing copy for the following course:

Course Name: {{{courseName}}}
Course Description: {{{courseDescription}}}

Desired Tone: {{{tone}}}
Target Audience: {{{targetAudience}}} (If no specific audience is provided, assume it's for ambitious individuals in Morocco seeking career advancement or international opportunities.)
Desired Length: {{{length}}} (Keep it concise for 'short', detailed for 'long'.)
Output Language: {{{language}}}

Ensure the copy resonates with the target audience and reflects the brand's premium, trustworthy, and aspirational values. The copy should highlight benefits and opportunities.
Output ONLY the marketing copy, formatted as a JSON object with a single key 'marketingCopy'.`
});

// Define the Genkit flow
const generateCourseMarketingCopyFlow = ai.defineFlow(
  {
    name: 'generateCourseMarketingCopyFlow',
    inputSchema: GenerateCourseMarketingCopyInputSchema,
    outputSchema: GenerateCourseMarketingCopyOutputSchema,
  },
  async (input) => {
    const { output } = await marketingCopyPrompt(input);
    return output!;
  }
);
