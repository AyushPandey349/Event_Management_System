'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized event recommendations
 * based on a user's booking history.
 *
 * - `getEventRecommendations` -  A function that retrieves event recommendations for a user.
 * - `EventRecommendationsInput` - The input type for the `getEventRecommendations` function.
 * - `EventRecommendationsOutput` - The output type for the `getEventRecommendations` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EventRecommendationsInputSchema = z.object({
  userBookingHistory: z
    .string()
    .describe("A stringified JSON array representing the user's past event bookings. Each object should contain event details."),
});
export type EventRecommendationsInput = z.infer<typeof EventRecommendationsInputSchema>;

const EventRecommendationsOutputSchema = z.object({
  recommendedEvents: z
    .string()
    .describe('A stringified JSON array of recommended events based on the user history.'),
});
export type EventRecommendationsOutput = z.infer<typeof EventRecommendationsOutputSchema>;

export async function getEventRecommendations(input: EventRecommendationsInput): Promise<EventRecommendationsOutput> {
  return eventRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'eventRecommendationsPrompt',
  input: {schema: EventRecommendationsInputSchema},
  output: {schema: EventRecommendationsOutputSchema},
  prompt: `You are an event recommendation system.

  Based on the user's past event bookings, provide a list of recommended events that the user might be interested in.
  Ensure that the recommended events are diverse and relevant to the user's preferences as indicated by their booking history.
  The output should be a JSON array of objects, each representing a recommended event.

  User Booking History:
  {{userBookingHistory}}
  `,
});

const eventRecommendationsFlow = ai.defineFlow(
  {
    name: 'eventRecommendationsFlow',
    inputSchema: EventRecommendationsInputSchema,
    outputSchema: EventRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
