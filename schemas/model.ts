import { z } from "zod";

export const promptSchema = z
  .string()
  .trim()
  .min(1)
  .max(4000);

export type Prompt = z.infer<typeof promptSchema>;