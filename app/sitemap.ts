import type { MetadataRoute } from "next";
import { paginasSeo, urlSite } from "@/content/seo";

/** sitemap.xml com as páginas públicas do site. */
export default function sitemap(): MetadataRoute.Sitemap {
  return paginasSeo.map((p) => ({
    url: `${urlSite}${p.caminho === "/" ? "" : p.caminho}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p.prioridade,
  }));
}
