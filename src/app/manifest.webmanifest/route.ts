import { appConfig } from "@/lib/config";

export function GET() {
  return Response.json({
    name: appConfig.name,
    short_name: "Intercambio",
    description: "Marketplace comunitario con Creditos de Intercambio.",
    start_url: "/",
    display: "standalone",
    background_color: appConfig.colors.background,
    theme_color: appConfig.colors.primary,
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  });
}
