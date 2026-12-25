import { z } from "zod";

export const contactTopics = [
  "Full-time role",
  "Startup collab",
  "Freelance project",
  "Just saying hi",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  topic: z.enum(contactTopics),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters in your message.")
    .max(500, "Message must be 500 characters or fewer."),
  bookCall: z.boolean().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
