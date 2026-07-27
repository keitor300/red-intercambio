import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
export const metadata = { title: "Mis publicaciones" };
export default function Page() { return <AppShell title="Mis publicaciones"><Card className="p-5"><p className="text-muted">Administra borradores, publicaciones en revision, activas, pausadas y archivadas.</p><Button asChild className="mt-4"><Link href="/panel/publicaciones/nueva">Nueva publicacion</Link></Button></Card></AppShell>; }
