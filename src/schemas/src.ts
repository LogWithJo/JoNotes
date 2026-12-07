import { z } from "zod";

export const AuthResponseSchema = z.object({
  token: z.string(),
  user: z.object({
    id: z.number(),
    email: z.email(),
    name: z.null(),
    avatar: z.null(),
  }),
});

export const NotesSchema = z.object({
  category: z.string(),
  id: z.number(),
  title: z.string(),
  content: z.string(),
  isPin: z.boolean(),
  userId: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export type NotesResponse = z.infer<typeof NotesSchema>[]
export type AuthResponse = z.infer<typeof AuthResponseSchema>;
