import { z } from 'zod';

// Schema for Occupancy Prediction
export const OccupancyPredictionInputSchema = z.object({
  slotId: z.string().describe('The ID of the parking slot.'),
  timeOfDay: z.string().describe('The current time of day (e.g., "10:30 AM").'),
  dayOfWeek: z.string().describe('The current day of the week (e.g., "Saturday").'),
  weather: z.string().describe('The current weather conditions (e.g., "Sunny").'),
});
export type OccupancyPredictionInput = z.infer<typeof OccupancyPredictionInputSchema>;

export const OccupancyPredictionOutputSchema = z.object({
  predictedOccupancy: z.number().min(0).max(100).describe('The predicted parking occupancy percentage in the next 30 minutes (0-100).'),
});
export type OccupancyPredictionOutput = z.infer<typeof OccupancyPredictionOutputSchema>;


// Schema for Intelligent Slot Recommendation
const ParkingSlotSchema = z.object({
  slotId: z.string().describe('The unique ID of the parking slot.'),
  location: z.object({
    latitude: z.number(),
    longitude: z.number(),
  }).describe('The geographical coordinates of the parking slot.'),
  predictedAvailability: z.number().describe('The predicted percentage of available spots in this lot (0-100). Higher is better.'),
});

export const IntelligentSlotRecommendationInputSchema = z.object({
  currentLocation: z.object({
    latitude: z.number(),
    longitude: z.number(),
  }).describe("The user's current location."),
  parkingSlots: z.array(ParkingSlotSchema).describe('An array of available parking slots with their details.'),
});
export type IntelligentSlotRecommendationInput = z.infer<typeof IntelligentSlotRecommendationInputSchema>;

export const IntelligentSlotRecommendationOutputSchema = z.object({
  recommendedSlotId: z.string().describe('The ID of the recommended parking slot.'),
  reason: z.string().describe('A brief explanation for why this slot was recommended, considering both distance and availability.'),
});
export type IntelligentSlotRecommendationOutput = z.infer<typeof IntelligentSlotRecommendationOutputSchema>;

// Schema for Lost and Found
export const LostAndFoundInputSchema = z.object({
  reportType: z.enum(['Lost Item', 'Lost Person']),
  description: z.string().describe('A detailed description of the lost item or person.'),
  lastSeenLocation: z.string().describe('The last known location.'),
  contactInfo: z.string().describe('Contact information for the person filing the report.'),
  photoDataUri: z.string().optional().describe("An optional photo as a data URI."),
});
export type LostAndFoundInput = z.infer<typeof LostAndFoundInputSchema>;

export const LostAndFoundOutputSchema = z.object({
  reportId: z.string().describe('The unique ID generated for this report.'),
  status: z.string().describe('The current status of the search (e.g., "Searching", "Match Found").'),
  message: z.string().describe('A confirmation or status update message for the user.'),
  potentialMatchFound: z.boolean().describe('Indicates if a potential match has been found.'),
});
export type LostAndFoundOutput = z.infer<typeof LostAndFoundOutputSchema>;
