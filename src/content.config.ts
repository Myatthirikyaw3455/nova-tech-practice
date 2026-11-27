import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const services = defineCollection({
  loader: glob({
    base: "./src/content/services",
    pattern: "**/*.md",
  }),
schema: z.object({
  title: z.string(),
  description: z.string(),
  category: z.string(),
  image: z.string().optional(),
}),
});

const news = defineCollection({
  loader: glob({
    base: "./src/content/news",
    pattern: "**/*.md",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
  }),
});

export const collections = {
  services,
  news,
};
