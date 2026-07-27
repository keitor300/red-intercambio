import { StaticPage } from "@/components/static-page";

export const metadata = { title: "Comunidad" };

export default function Page() {
  return (
    <StaticPage title="Comunidad">
      <p>La plataforma prioriza acuerdos claros, respeto, reputacion verificable y resolucion responsable de conflictos.</p>
      <p>Las cuentas pueden ser personales, emprendimientos o comercios. La verificacion inicial es manual y no expone documentos publicamente.</p>
    </StaticPage>
  );
}
