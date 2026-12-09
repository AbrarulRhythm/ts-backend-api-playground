import { z } from 'zod';

export const createUserValidationSchema = z.object({
    body: z.object({
        name: z.string().trim().min(2, 'Name is required'),
        email: z.string().trim().toLowerCase().email('Invalid email'),
        password: z.string().min(6, 'Password must be at least 6 characters'),
        role: z
            .enum(['admin', 'customer'], {
                message: 'Role must be either admin or customer',
            })
            .optional(),
    }),
});

export const updateUserSchama = z.object({
    body: z
        .object({
            name: z.string().trim().min(1).optional(),
            // email: z.string().trim().toLowerCase().email().optional(),
            email: z.string().email().optional(),
            role: z.string().optional(),
            status: z.boolean().optional(),
        })
        .refine((data) => Object.keys(data).length > 0, {
            message: 'At least one field is required to update',
        }),
});

export type IUpdateUser = z.infer<typeof updateUserSchama>;
