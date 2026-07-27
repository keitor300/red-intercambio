"use client";

import Link from "next/link";
import { Home, Search, CirclePlus, WalletCards, UserRound } from "lucide-react";

const items = [
  ["Inicio", "/", Home],
  ["Explorar", "/explorar", Search],
  ["Publicar", "/panel/publicaciones/nueva", CirclePlus],
  ["Billetera", "/panel/billetera", WalletCards],
  ["Perfil", "/panel/perfil", UserRound],
] as const;

export function MobileNav() {
  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-5 overflow-hidden rounded-3xl border border-[#e4e9f6] bg-white/95 shadow-[0_18px_55px_rgba(34,50,100,0.16)] backdrop-blur md:hidden">
      {items.map(([label, href, Icon]) => (
        <Link key={href} href={href} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-bold text-muted hover:bg-[#f2f6ff] hover:text-primary">
          <Icon className="h-5 w-5" aria-hidden="true" />
          {label}
        </Link>
      ))}
    </nav>
  );
}
