import { z } from 'zod/v4';

export const UserSchema = z.object({
  name: z
    .string({ error: 'Name is required' })
    .min(2, 'Name must be at least 2 chars')
    .max(10),

  email: z.string({ error: 'Email is required' }).email('Invalid Email'),

  age: z.number({ error: 'Age is required' }).int().positive(),
});

export type UserType = z.infer<typeof UserSchema>;
