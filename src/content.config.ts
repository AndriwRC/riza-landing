import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { activitySchema, partnerSchema } from "./schemas";

const activity = defineCollection({
  loader: glob({ pattern: "*.mdoc", base: "./src/data/activities" }),
  schema: activitySchema,
});

const partner = defineCollection({
  loader: file("./src/data/partners.json"),
  schema: partnerSchema,
});

export const collections = {
  activity,
  partner,
};
