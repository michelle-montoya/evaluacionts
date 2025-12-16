import { z } from 'zod';
export declare const bookingSchema: z.ZodObject<{
    userId: z.ZodNumber;
    roomId: z.ZodNumber;
    date: z.ZodString;
    startTime: z.ZodString;
    endTime: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=booking.schema.d.ts.map