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
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t bg-white md:hidden">
      {items.map(([label, href, Icon]) => (
        <Link key={href} href={href} className="flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted">
          <Icon className="h-5 w-5" aria-hidden="true" />
          {label}
        </Link>
      ))}
    </nav>
  );
}
