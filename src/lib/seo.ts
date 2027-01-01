import type { Metadata } from "next";
import { siteConfig } from "@/lib/utils";

type Options = {
  image?: string;
  published?: string;
  modified?: string;
  noindex?: boolean;
};

export function pageMetadata(path: string, heading: string, summary: string, options: Options = {}): Metadata {
  const url = new URL(path, siteConfig.url).href;
  const title = /\bGazette360\b/i.test(heading) ? heading : `${heading} | Gazette360`;
  const text = summary.replace(/\s+/g, " ").trim();
  const description = text.length > 165 ? text.slice(0, 162).replace(/\s+\S*$/, "") + "…" : text;
  const image = options.image || "/images/gazette-hero-publication.jpg";
  const images = [{ url: image, alt: options.image ? heading : "Gazette of India publication assistance" }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    ...(options.noindex && { robots: { index: false, follow: true } }),
    openGraph: {
      ...(options.published
        ? { type: "article", publishedTime: new Date(options.published).toISOString(),
            modifiedTime: options.modified ? new Date(options.modified).toISOString() : undefined }
        : { type: "website" }),
      title, description, url, images, locale: "en_IN", siteName: siteConfig.shortName,
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

// Keep the published placeholder accessible directly without promoting it in search.
export function isTestPost(post: { slug: string | null; title: string }) {
  return post.slug === "test" && post.title.trim().toLowerCase() === "test";
}
