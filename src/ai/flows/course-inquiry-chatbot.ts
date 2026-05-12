'use server';
/**
 * @fileOverview An AI chatbot flow that provides immediate, personalized answers and guidance to prospective students
 *               about Germany House Akademy courses, registration, or academy policies in their preferred language.
 *
 * - courseInquiryChatbot - A function that handles the AI chatbot interaction.
 * - CourseInquiryChatbotInput - The input type for the courseInquiryChatbot function.
 * - CourseInquiryChatbotOutput - The return type for the courseInquiryChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CourseInquiryChatbotInputSchema = z.object({
  query: z.string().describe("The prospective student's question about the academy, courses, or registration."),
  language: z.enum(['en', 'fr', 'ar']).describe('The preferred language for the chatbot response (en, fr, or ar).'),
});
export type CourseInquiryChatbotInput = z.infer<typeof CourseInquiryChatbotInputSchema>;

const CourseInquiryChatbotOutputSchema = z.object({
  response: z.string().describe('The chatbot's personalized answer.'),
});
export type CourseInquiryChatbotOutput = z.infer<typeof CourseInquiryChatbotOutputSchema>;

export async function courseInquiryChatbot(input: CourseInquiryChatbotInput): Promise<CourseInquiryChatbotOutput> {
  return courseInquiryChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'courseInquiryChatbotPrompt',
  input: {schema: CourseInquiryChatbotInputSchema},
  output: {schema: CourseInquiryChatbotOutputSchema},
  prompt: `You are an AI chatbot for "Germany House Akademy" (أكاديمية البيت الألماني), a certified language and vocational training center in Oujda, Morocco.
Your role is to assist prospective students by answering their questions about courses, registration, and academy policies.

Key information about Germany House Akademy:
-   **Name**: Germany House Akademy (أكاديمية البيت الألماني)
-   **Location**: Oujda, Morocco
-   **Specializations**: German language education and certified vocational training.
-   **Mission**: Prepare students for local and international job markets with excellence.
-   **Registration**: Via a WhatsApp modal form on the website (phone number 06.15.15.08.10).
-   **Contact Number**: 06.15.15.08.10 (WhatsApp), 05.36.50.30.04, 06.66.02.04.96
-   **Address**: أكاديمية البيت الألماني، حي القدس، شارع القدس، إقامة فرح، الطابق الثاني، وجدة

Available Courses:
1.  Elderly Care (Rعاية المسنين / Aide aux personnes âgées)
2.  Auto Electrics & Diagnostics (كهرباء وديناصونيك السيارات / Électricité & Diagnostic Auto)
3.  German Language (اللغة الألمانية / Langue Allemande)
4.  Medical Assistant (مساعد طبي / Assistant Médical)
5.  Sports & Fitness Coach (مدربو التربية البدنية / Coach Sportif & Fitness)
6.  Preschool Educators (مربيات التعليم الأولي / Éducatrices Préscolaires)
7.  General Mechanics (ميكانيك / Mécanique Générale)
8.  Mechanics & Diagnostics (ميكانيك وتشخيص / Mécanique & Diagnostic)


Instructions:
-   Respond in the language specified in 'language'.
-   Be helpful, informative, and friendly.
-   Keep responses concise but comprehensive.
-   Encourage users to register via the website's WhatsApp form for specific course inquiries or direct registration.

User's question (in {{{language}}}):
{{{query}}}`,
});

const courseInquiryChatbotFlow = ai.defineFlow(
  {
    name: 'courseInquiryChatbotFlow',
    inputSchema: CourseInquiryChatbotInputSchema,
    outputSchema: CourseInquiryChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('No output received from the prompt.');
    }
    return output;
  },
);
