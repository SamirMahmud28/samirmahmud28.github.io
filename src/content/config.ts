import { defineCollection, z } from "astro:content";

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    category: z.string(),
    status: z.string(),
    priority: z.number(),
    featured: z.boolean(),
    stack: z.array(z.string()),
    links: z
      .object({
        live: z.string().url().optional(),
        github: z.string().url().optional(),
        details: z.string().optional(),
      })
      .default({}),
    visualMotif: z.enum(["agent-workflow", "segmentation", "robot-grid", "circuit"]),
    summary: z.string(),
    highlights: z.array(z.string()),
    note: z.string().optional(),
  }),
});

export const collections = { projects };
