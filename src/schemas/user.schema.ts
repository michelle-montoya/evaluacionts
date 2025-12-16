import { z } from 'zod';

export const userSchema = z.object({
    name: z.string().main(2),
    email: z.string().email()
});