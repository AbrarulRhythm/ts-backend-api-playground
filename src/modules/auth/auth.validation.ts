import { z } from 'zod';

export const userLoginValidationSchema = z.object({
    body: z.object({
        email: z.string().trim().toLowerCase().email('Invalid email'),
        password: z.string().min(1, 'Password is required'),
    }),
});
