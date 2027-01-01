import type { MetadataRoute } from "next";
import { defaultBlogPosts } from "@/data/blog-posts";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { listCmsEntries } from "@/lib/db";
import { isTestPost } from "@/lib/seo";
import { siteConfig } from "@/lib/utils";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = new Map<string, MetadataRoute.Sitemap[number]>();
  function add(path: string, modified?: string) {
    const url = new URL(path, siteConfig.url).href;
    pages.set(url, modified ? { url, lastModified: new Date(modified) } : { url });
  }

  for (const path of [
    "/", "/name-change", "/newspaper-publication", "/plans", "/services",
    "/locations", "/about", "/contact", "/privacy", "/terms", "/legal-disclaimer",
    "/blog", "/appointments", "/apply",
  ]) add(path);

  for (const service of services) add(`/services/${service.slug}`);
  for (const location of locations) add(`/locations/${location.slug}`);
  for (const post of defaultBlogPosts) add(`/blog/${post.slug}`, post.created_at);

  const routes = { blog: "blog", service: "services", page: "pages" } as const;
  for (const type of ["blog", "service", "page"] as const) {
    const entries = await listCmsEntries(type, true).catch(() => {
      console.warn("Sitemap could not load published content", type);
      return [];
    });
    for (const entry of entries) {
      if (!entry.slug || (type === "blog" && isTestPost(entry))) continue;
      add(`/${routes[type]}/${entry.slug}`, entry.updated_at || entry.created_at);
    }
  }
  return [...pages.values()];
}
