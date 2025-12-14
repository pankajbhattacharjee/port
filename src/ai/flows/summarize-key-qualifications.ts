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

export type SummarizeKeyQualificationsInput = z.infer<typeof z.string>;
export type SummarizeKeyQualificationsOutput = z.infer<typeof z.string>;

const summarizeKeyQualificationsFlow = ai.defineFlow(
  {
    name: 'summarizeKeyQualificationsFlow',
    inputSchema: z.string(),
    outputSchema: z.string(),
  },
  async (resumeText) => {
    const llmResponse = await ai.generate({
      prompt: `You are an expert resume/CV summarizer. Your task is to identify the most impressive qualifications from the provided text and create a concise summary highlighting those qualifications. Focus on skills, experiences, and certifications that would be most relevant and appealing to potential employers or collaborators.

Resume/CV Text:
${resumeText}

Summary of Key Qualifications:`,
      model: 'googleai/gemini-2.5-flash',
    });

    return llmResponse.text || '';
  }
);

export async function summarizeKeyQualifications(
  input: SummarizeKeyQualificationsInput
): Promise<SummarizeKeyQualificationsOutput> {
  return summarizeKeyQualificationsFlow(input);
}
