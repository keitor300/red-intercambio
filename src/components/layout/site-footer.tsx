import Link from "next/link";
import { appConfig, prohibitedItems } from "@/lib/config";

const links = [
  ["Preguntas frecuentes", "/preguntas-frecuentes"],
  ["Terminos", "/terminos"],
  ["Privacidad", "/privacidad"],
  ["Normas", "/normas"],
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-lg font-bold text-primary">{appConfig.name}</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted">
            Plataforma comunitaria para publicar productos y servicios, conversar y operar con Creditos de Intercambio internos.
          </p>
        </div>
        <div>
          <p className="font-semibold">Informacion</p>
          <div className="mt-3 grid gap-2 text-sm">
            {links.map(([label, href]) => <Link key={href} href={href} className="text-muted hover:text-primary">{label}</Link>)}
          </div>
        </div>
        <div>
          <p className="font-semibold">Publicaciones prohibidas</p>
          <p className="mt-3 text-sm text-muted">{prohibitedItems.slice(0, 5).join(", ")} y otras actividades no permitidas.</p>
        </div>
      </div>
    </footer>
  );
}
