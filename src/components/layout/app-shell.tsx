import Link from "next/link";
import type { ReactNode } from "react";
import { ShieldCheck, Store, UserRound, WalletCards, MessageSquare, Star, AlertCircle, Heart, Bell } from "lucide-react";
import { SiteHeader } from "./site-header";

const panelNav = [
  ["Perfil", "/panel/perfil", UserRound],
  ["Publicaciones", "/panel/publicaciones", Store],
  ["Billetera", "/panel/billetera", WalletCards],
  ["Compras", "/panel/compras", ShieldCheck],
  ["Ventas", "/panel/ventas", Star],
  ["Mensajes", "/panel/mensajes", MessageSquare],
  ["Favoritos", "/panel/favoritos", Heart],
  ["Notificaciones", "/panel/notificaciones", Bell],
  ["Reclamos", "/panel/reclamos", AlertCircle],
] as const;

export function AppShell({ children, title }: { children: ReactNode; title: string }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 pb-28 pt-8 sm:px-6 md:grid-cols-[250px_1fr] md:pb-12 lg:px-8">
        <aside className="hidden self-start rounded-3xl border border-[#e7ecfa] bg-white p-3 shadow-[0_18px_55px_rgba(34,50,100,0.08)] md:block">
          <p className="px-3 pb-3 text-xs font-bold uppercase text-muted">Mi espacio</p>
          <nav className="grid gap-1">
            {panelNav.map(([label, href, Icon]) => (
              <Link key={href} href={href} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-bold text-muted hover:bg-[#f2f6ff] hover:text-primary">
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
