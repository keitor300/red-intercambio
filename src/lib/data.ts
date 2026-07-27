import { createClient } from "@/lib/supabase/server";

export type ListingSummary = {
  id: string;
  slug: string;
  title: string;
  description: string;
  price_ci: number;
  listing_type: "product" | "service";
  modality: string;
  province: string;
  city: string;
  stock: number;
  category_name: string;
  seller_name: string;
  seller_rating: number;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
};

export const demoCategories: Category[] = [
  { id: "11111111-1111-4111-8111-111111111111", name: "Oficios", slug: "oficios", description: "Arreglos, instalaciones y mantenimiento." },
  { id: "22222222-2222-4222-8222-222222222222", name: "Alimentos", slug: "alimentos", description: "Producciones caseras y comercios locales." },
  { id: "33333333-3333-4333-8333-333333333333", name: "Educacion", slug: "educacion", description: "Clases, tutorias y talleres." },
  { id: "44444444-4444-4444-8444-444444444444", name: "Diseno", slug: "diseno", description: "Imagen, fotografia, redes y comunicacion." },
];

export const demoListings: ListingSummary[] = [
  {
    id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
    slug: "clase-de-guitarra-inicial",
    title: "Clase de guitarra inicial",
    description: "Encuentro remoto de 60 minutos para empezar con acordes, ritmo y canciones simples.",
    price_ci: 450,
    listing_type: "service",
    modality: "remoto",
    province: "Buenos Aires",
    city: "La Plata",
    stock: 8,
    category_name: "Educacion",
    seller_name: "Ana R.",
    seller_rating: 4.8,
  },
  {
    id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
    slug: "pan-integral-artesanal",
    title: "Pan integral artesanal",
    description: "Pan de masa madre, entrega por zona a coordinar. Produccion semanal.",
    price_ci: 320,
    listing_type: "product",
    modality: "retiro",
    province: "Cordoba",
    city: "Capital",
    stock: 12,
    category_name: "Alimentos",
    seller_name: "Cooperativa Norte",
    seller_rating: 4.9,
  },
  {
    id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
    slug: "revision-de-instalacion-electrica",
    title: "Revision de instalacion electrica",
    description: "Diagnostico basico para hogar o local, con informe de puntos a corregir.",
    price_ci: 1250,
    listing_type: "service",
    modality: "presencial",
    province: "Santa Fe",
    city: "Rosario",
    stock: 4,
    category_name: "Oficios",
    seller_name: "Martin C.",
    seller_rating: 4.7,
  },
];

export async function getCategories() {
  const supabase = await createClient();
  if (!supabase) return demoCategories;

  const { data, error } = await supabase
    .from("categories")
    .select("id,name,slug,description")
    .eq("is_active", true)
    .order("name");

  if (error || !data?.length) return demoCategories;
  return data as Category[];
}

export async function getListings(searchParams?: Record<string, string | string[] | undefined>) {
  const supabase = await createClient();
  if (!supabase) return demoListings;

  let query = supabase
    .from("listing_cards")
    .select("*")
    .eq("status", "active")
    .limit(24);

  const q = typeof searchParams?.q === "string" ? searchParams.q : "";
  if (q) query = query.ilike("title", `%${q}%`);

  const type = typeof searchParams?.tipo === "string" ? searchParams.tipo : "";
  if (type === "product" || type === "service") query = query.eq("listing_type", type);

  const { data, error } = await query;
  if (error || !data?.length) return demoListings;
  return data as ListingSummary[];
}

export async function getListingBySlug(slug: string) {
  const supabase = await createClient();
  if (!supabase) return demoListings.find((listing) => listing.slug === slug) ?? demoListings[0];

  const { data, error } = await supabase
    .from("listing_cards")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) return demoListings.find((listing) => listing.slug === slug) ?? null;
  return data as ListingSummary;
}
