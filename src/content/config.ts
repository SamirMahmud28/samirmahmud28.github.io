import { defineCollection, z } from "astro:content";

const projectImage = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
  emphasis: z.boolean().optional(),
});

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
    coverImage: projectImage.optional(),
    gallery: z.array(projectImage).optional(),
    summary: z.string(),
    highlights: z.array(z.string()),
    note: z.string().optional(),
  }),
});

export const collections = { projects };
