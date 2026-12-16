import { z } from 'zod';

export const createCategorySchema = z.object({
    body: z.object({
        name: z.string().min(1, 'Category name is required'),
        slug: z
            .string()
            .min(1, 'Slug is required')
            .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase letters, numbers and hyphens only'),
        description: z.string().optional(),
    }),
});

export type ICreateCategoryScheme = z.infer<typeof createCategorySchema>['body'];
