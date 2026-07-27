import Link from "next/link";
import { Bell, CirclePlus, Handshake, Search, WalletCards } from "lucide-react";
import { appConfig } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./mobile-nav";

const nav = [
  ["Como funciona", "/como-funciona"],
  ["Explorar", "/explorar"],
  ["Beneficios", "/#beneficios"],
  ["Comunidad", "/comunidad"],
] as const;

export function SiteHeader() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#edf1fb] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-navy">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/25">
              <Handshake className="h-5 w-5" />
            </span>
            <span className="leading-tight">{appConfig.name}</span>
          </Link>
          <nav className="hidden flex-1 items-center justify-center gap-1 md:flex">
            {nav.map(([label, href]) => (
              <Link key={href} href={href} className="rounded-xl px-3 py-2 text-sm font-semibold text-muted hover:bg-[#f2f6ff] hover:text-primary">
                {label}
              </Link>
            ))}
          </nav>
          <form action="/explorar" className="hidden min-w-64 items-center rounded-2xl border border-[#e7ecfa] bg-[#f8faff] px-3 py-2 lg:flex">
            <Search className="h-4 w-4 text-muted" aria-hidden="true" />
            <input name="q" className="ml-2 w-full bg-transparent text-sm outline-none" placeholder="Buscar oficios, productos o servicios" />
          </form>
          <Link href="/panel/notificaciones" className="hidden rounded-xl p-2 text-muted hover:bg-[#f2f6ff] md:block" aria-label="Notificaciones">
            <Bell className="h-5 w-5" />
          </Link>
          <Button asChild variant="ghost" className="hidden md:inline-flex">
            <Link href="/panel/billetera"><WalletCards className="h-4 w-4" /> Billetera</Link>
          </Button>
          <Button asChild className="hidden md:inline-flex">
            <Link href="/panel/publicaciones/nueva"><CirclePlus className="h-4 w-4" /> Publicar</Link>
          </Button>
          <Button asChild variant="secondary" size="sm" className="ml-auto hidden sm:inline-flex md:ml-0">
            <Link href="/login">Iniciar sesion</Link>
          </Button>
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="/registro">Registrarme</Link>
          </Button>
        </div>
      </header>
      <MobileNav />
    </>
  );
}
