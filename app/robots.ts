import type { MetadataRoute } from "next";
import { indexar, urlSite } from "@/content/seo";

/** robots.txt: libera buscadores e assistentes de IA quando o domínio oficial estiver conectado. */
export default function robots(): MetadataRoute.Robots {
  if (!indexar) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      // assistentes de IA: liberados de propósito (GEO)
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "Google-Extended", "PerplexityBot", "ClaudeBot", "Claude-SearchBot"], allow: "/" },
    ],
    sitemap: `${urlSite}/sitemap.xml`,
    host: urlSite,
  };
}
