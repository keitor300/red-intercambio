import { BadgeCheck, Heart, MapPin, Star, Store } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Badge, Card, StatCard } from "@/components/ui/card";
import { DataList } from "@/components/ui/product";

export const metadata = { title: "Perfil" };

export default function Page() {
  return (
    <AppShell title="Perfil">
      <Card className="overflow-hidden">
        <div className="h-32 bg-[linear-gradient(135deg,#4e7bff,#a8bdff)]" />
        <div className="-mt-12 flex flex-wrap items-end justify-between gap-5 p-6">
          <div className="flex items-end gap-4">
            <div className="grid h-24 w-24 place-items-center rounded-3xl border-4 border-white bg-[#f2f6ff] text-3xl font-bold text-primary shadow-lg">RI</div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-navy">Perfil comunitario</h2>
                <Badge><BadgeCheck className="h-3.5 w-3.5" /> Verificable</Badge>
              </div>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted"><MapPin className="h-4 w-4" /> Buenos Aires, Argentina</p>
            </div>
          </div>
          <div className="flex gap-2 text-sm font-bold text-primary">
            <span className="rounded-full bg-[#f2f6ff] px-3 py-2">Publicaciones</span>
            <span className="rounded-full bg-[#f2f6ff] px-3 py-2">Calificaciones</span>
            <span className="rounded-full bg-[#f2f6ff] px-3 py-2">Favoritos</span>
          </div>
        </div>
      </Card>
      <div className="mt-6 grid gap-5 md:grid-cols-4">
        <StatCard label="Reputacion" value="4.8" helper="18 calificaciones" />
        <StatCard label="Intercambios" value="28" helper="operaciones totales" />
        <StatCard label="Publicaciones" value="12" helper="8 activas" />
        <StatCard label="Estado" value="Activo" helper="cuenta comunitaria" />
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="text-xl font-bold text-navy">Sobre el perfil</h2>
          <p className="mt-3 leading-7 text-muted">Espacio para presentar habilidades, intereses, rubros de intercambio y datos publicos de confianza sin exponer informacion sensible.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Servicios", "Hogar", "Educacion", "Comunidad"].map((tag) => <Badge key={tag}>{tag}</Badge>)}
          </div>
        </Card>
        <DataList title="Actividad destacada" items={[
          { title: "Clase de guitarra inicial", meta: "Publicacion activa", value: "450 CI" },
          { title: "Calificacion recibida", meta: "Excelente comunicacion", value: "5.0" },
          { title: "Favorito guardado", meta: "Servicio de reparacion", value: "Nuevo" },
        ]} />
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {[Store, Star, Heart].map((Icon, index) => (
          <Card key={index} className="p-5">
            <Icon className="h-6 w-6 text-primary" />
            <h3 className="mt-4 font-bold text-navy">{["Publicaciones", "Calificaciones", "Favoritos"][index]}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">Vista preparada para conectar datos reales del usuario y sus operaciones.</p>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
