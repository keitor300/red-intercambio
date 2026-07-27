import { prohibitedItems } from "@/lib/config";
import { StaticPage } from "@/components/static-page";

export const metadata = { title: "Normas de convivencia" };

export default function Page() {
  return (
    <StaticPage title="Normas de convivencia" legal>
      <p>La comunidad requiere trato respetuoso, informacion verdadera, cumplimiento de acuerdos y uso responsable del sistema de reclamos.</p>
      <h2>Publicaciones prohibidas</h2>
      <ul>{prohibitedItems.map((item) => <li key={item}>{item}</li>)}</ul>
    </StaticPage>
  );
}
