import { z } from 'zod';

export const bookingSchema = z.object({
    userId: z.number().positive(),
    roomId: z.number().positive(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    startTime: z.string().regex(/^\d{2}:\d{2}$/),
    endTime: z.string().regex(/^\d{2}:\d{2}$/)
});