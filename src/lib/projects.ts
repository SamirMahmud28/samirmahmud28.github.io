import type { CollectionEntry } from "astro:content";

export function byPriority(a: CollectionEntry<"projects">, b: CollectionEntry<"projects">) {
  return a.data.priority - b.data.priority;
}

export function getProjectUrl(project: CollectionEntry<"projects">) {
  return `/projects/${project.slug}/`;
}
