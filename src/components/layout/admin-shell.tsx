import Link from "next/link";
import type { ReactNode } from "react";
import { Activity, BadgeCheck, BookOpen, Boxes, Gauge, Gavel, ListChecks, Settings, Users, WalletCards } from "lucide-react";
import { SiteHeader } from "./site-header";

const nav = [
  ["Dashboard", "/admin", Gauge],
  ["Usuarios", "/admin/usuarios", Users],
  ["Verificaciones", "/admin/verificaciones", BadgeCheck],
  ["Publicaciones", "/admin/publicaciones", Boxes],
  ["Categorias", "/admin/categorias", ListChecks],
  ["Ordenes", "/admin/ordenes", BookOpen],
  ["Transacciones", "/admin/transacciones", WalletCards],
  ["Creditos", "/admin/creditos", Activity],
  ["Reclamos", "/admin/reclamos", Gavel],
  ["Auditoria", "/admin/auditoria", BookOpen],
  ["Configuracion", "/admin/configuracion", Settings],
] as const;

export function AdminShell({ children, title }: { children: ReactNode; title: string }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 py-8 sm:px-6 md:grid-cols-[260px_1fr] lg:px-8">
        <aside className="self-start rounded-3xl border border-[#17265b] bg-[linear-gradient(180deg,#111a3b,#0c132d)] p-3 text-white shadow-[0_22px_60px_rgba(12,19,45,0.28)]">
          <p className="px-3 pb-3 text-xs font-bold uppercase text-white/64">Administracion</p>
          <nav className="grid gap-1">
            {nav.map(([label, href, Icon]) => (
              <Link key={href} href={href} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-bold text-white/74 hover:bg-white/10 hover:text-white">
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </Link>
            ))}
          </nav>
        </aside>
        <section>
          <h1 className="mb-6 text-3xl font-bold tracking-tight text-navy">{title}</h1>
          {children}
        </section>
      </main>
    </>
  );
}
