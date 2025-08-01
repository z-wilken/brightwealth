
import { z } from 'zod';

export const joinCommunitySchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters long' }),
  email: z.string().email({ message: 'Invalid email address' }),
  goals: z.string().optional(),
});

export const shareStorySchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters long' }),
  email: z.string().email({ message: 'Invalid email address' }),
  title: z.string().min(5, { message: 'Title must be at least 5 characters long' }),
  category: z.string().min(1, { message: 'Please select a category' }),
  content: z.string().min(100, { message: 'Story must be at least 100 characters long' }),
});

export const newsletterSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
});
