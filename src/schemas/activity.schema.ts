import { z } from "astro/zod";

export const activitySchema = z.object({
  title: z.string(),
  category: z.enum(["deporte", "arte", "música", "idioma", "ciencia"]),
  type: z.string(),
  school_name: z.string(),
  location: z.object({
    city: z.string(),
    address: z.string(),
  }),
  age_range: z.object({ min: z.number(), max: z.number().optional() }),
  base_price: z.number(),
  image: z.string(),
});
