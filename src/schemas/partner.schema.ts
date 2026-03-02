import { z } from "astro/zod";

export const partnerSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  categories: z.array(
    z.enum(["deporte", "arte", "música", "idioma", "ciencia"]),
  ),
  location: z.object({
    city: z.string(),
    address: z.string(),
  }),
  contact: z.object({
    whatsapp: z.string().optional(),
    email: z.string().optional(),
    website: z.string().optional(),
  }),
  logo: z.string(),
});
