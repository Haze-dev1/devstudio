import type { MetadataRoute } from "next";
import { pages, posts, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/writing", "/about", ...pages.map((p) => `/${p.kind}/${p.slug}`), ...posts.map((p) => `/writing/${p.slug}`)];
  return paths.map((p) => ({ url: site.url + p }));
}
