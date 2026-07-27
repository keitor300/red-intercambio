import type { MetadataRoute } from "next";
import { appConfig } from "@/lib/config";

const routes = ["", "/como-funciona", "/explorar", "/categorias", "/comunidad", "/preguntas-frecuentes", "/terminos", "/privacidad", "/normas"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${appConfig.appUrl}${route}`,
    lastModified: new Date(),
  }));
}
