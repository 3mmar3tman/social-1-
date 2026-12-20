import { z } from "zod";

const contentSchema = z
  .string()
  .trim()
  .min(1, "Content cannot be empty")
  .max(2000, "Content cannot exceed 2000 characters");

const imagesSchema = z
  .array(
    z
      .string()
      .trim()
      .max(2048, "Image URL cannot exceed 2048 characters")
      .url("Each image must be a valid URL")
  )
  .max(10, "A post can contain up to 10 images");

export const createPostSchema = z.object({
  content: contentSchema,
  images: imagesSchema.optional(),
});

export const updatePostSchema = z
  .object({
    content: contentSchema.optional(),
    images: imagesSchema.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export const postsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});
