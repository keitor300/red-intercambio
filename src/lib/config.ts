export const appConfig = {
  name: "Red Intercambio",
  creditName: "Creditos de Intercambio",
  creditAbbr: "CI",
  tagline: "Lo que sabes hacer tambien tiene valor.",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  colors: {
    primary: "#123f46",
    positive: "#3f8f6b",
    background: "#f7f7f2",
  },
} as const;

export const creditNotice =
  "Los Creditos de Intercambio no son dinero y solo pueden utilizarse dentro de la comunidad.";

export const legalNotice =
  "Los Creditos de Intercambio no constituyen dinero, moneda de curso legal, inversion, deposito ni activo financiero. No pueden retirarse ni convertirse en pesos, dolares u otras monedas y solo pueden utilizarse dentro de la plataforma.";

export const prohibitedItems = [
  "armas",
  "drogas",
  "medicamentos sujetos a receta",
  "productos robados",
  "falsificaciones",
  "servicios ilegales",
  "contenido sexual explicito",
  "datos personales",
  "esquemas financieros",
  "apuestas",
  "creditos canjeables por dinero",
];
