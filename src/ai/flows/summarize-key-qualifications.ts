'use server';

/**
 * @fileOverview This file contains a Genkit flow that summarizes key qualifications from a resume or CV.
 *
 * The flow takes a string of text as input (representing the resume/CV content) and uses an AI model to
 * identify and extract the most impressive qualifications. These qualifications are then returned as a
 * string, suitable for display in an "About" section of a portfolio website.
 *
 * - summarizeKeyQualifications - A function that processes the resume/CV content and returns a summary of key qualifications.
 * - SummarizeKeyQualificationsInput - The input type for the summarizeKeyQualifications function (a string).
 * - SummarizeKeyQualificationsOutput - The return type for the summarizeKeyQualifications function (a string).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeKeyQualificationsInputSchema = z
  .string()
  .describe('The full text content of a resume or CV.');
export type SummarizeKeyQualificationsInput = z.infer<
  typeof SummarizeKeyQualificationsInputSchema
>;

const SummarizeKeyQualificationsOutputSchema = z
  .string()
  .describe(
    'A concise summary of the most impressive qualifications, extracted from the input resume/CV.'
  );
export type SummarizeKeyQualificationsOutput = z.infer<
  typeof SummarizeKeyQualificationsOutputSchema
>;

export async function summarizeKeyQualifications(
  input: SummarizeKeyQualificationsInput
): Promise<SummarizeKeyQualificationsOutput> {
  return summarizeKeyQualificationsFlow(input);
}

const summarizeKeyQualificationsPrompt = ai.definePrompt({
  name: 'summarizeKeyQualificationsPrompt',
  input: {schema: SummarizeKeyQualificationsInputSchema},
  output: {schema: SummarizeKeyQualificationsOutputSchema},
  prompt: `You are an expert resume/CV summarizer. Your task is to identify the most impressive qualifications from the provided text and create a concise summary highlighting those qualifications. Focus on skills, experiences, and certifications that would be most relevant and appealing to potential employers or collaborators.

Resume/CV Text:
{{{input}}}

Summary of Key Qualifications:`,
});

const summarizeKeyQualificationsFlow = ai.defineFlow(
  {
    name: 'summarizeKeyQualificationsFlow',
    inputSchema: SummarizeKeyQualificationsInputSchema,
    outputSchema: SummarizeKeyQualificationsOutputSchema,
  },
  async input => {
    const response = await summarizeKeyQualificationsPrompt(input);
    return response.output?.text || '';
  }
);
