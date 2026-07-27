import { StaticPage } from "@/components/static-page";

export const metadata = { title: "Preguntas frecuentes" };

export default function Page() {
  return (
    <StaticPage title="Preguntas frecuentes">
      <h2>Los CI son dinero?</h2><p>No. Son creditos internos de uso exclusivo dentro de la comunidad.</p>
      <h2>Puedo retirarlos?</h2><p>No. No se retiran ni convierten a ninguna moneda.</p>
      <h2>Como se evitan saldos negativos?</h2><p>Las operaciones sensibles validan saldo y stock dentro de funciones SQL transaccionales.</p>
    </StaticPage>
  );
}
