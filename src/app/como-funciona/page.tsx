import { BadgeCheck, Handshake, Search, ShieldCheck, Sparkles } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Card, Section, SectionHeader } from "@/components/ui/card";
import { StatusItem } from "@/components/ui/product";

export const metadata = { title: "Como funciona" };

const steps = [
  ["1", "Unite", "Crea tu cuenta, completa tu perfil y entiende como funcionan los Creditos de Intercambio.", BadgeCheck],
  ["2", "Publica o explora", "Subi productos o servicios, usa filtros y encontra oportunidades cerca de tu comunidad.", Search],
  ["3", "Intercambia creditos", "Compra, vende o transfiere CI con operaciones trazables y reglas claras.", Handshake],
  ["4", "Gana y crece", "Suma reputacion, completa acuerdos y accede a nuevas oportunidades comunitarias.", Sparkles],
] as const;

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Section>
          <Card className="p-8">
            <SectionHeader
              title="Como funciona Red Intercambio"
              description="Un flujo simple para publicar lo que ofreces, encontrar lo que necesitas y operar con creditos internos de uso exclusivo en la plataforma."
            />
            <div className="mt-8 grid gap-4 md:grid-cols-4">
              {steps.map(([number, title, text, Icon]) => (
                <div key={title} className="rounded-3xl border border-[#e7ecfa] bg-[#fbfcff] p-5">
                  <div className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-sm font-bold text-white">{number}</span>
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="mt-6 text-xl font-bold text-navy">{title}</h2>
                  <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-3xl bg-[#f2f6ff] p-6">
              <h2 className="text-2xl font-bold text-navy">Principios de confianza</h2>
              <ul className="mt-5 grid gap-3 md:grid-cols-2">
                <StatusItem>Los CI no son dinero ni se convierten a monedas reales.</StatusItem>
                <StatusItem>Las operaciones sensibles se registran en el libro contable.</StatusItem>
                <StatusItem>La reputacion ayuda a tomar mejores decisiones.</StatusItem>
                <StatusItem>Los reclamos permiten revisar conflictos con trazabilidad.</StatusItem>
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-bold text-primary">
              {["Seguro", "Transparente", "Sin dinero", "Para todos"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm"><ShieldCheck className="h-4 w-4" /> {item}</span>
              ))}
            </div>
          </Card>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
