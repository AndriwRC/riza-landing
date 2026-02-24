import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const activity = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/data/activities" }),
  schema: z.object({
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
  }),
});

export const collections = {
  activity,
};
