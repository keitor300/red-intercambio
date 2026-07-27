import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StaticPage } from "@/components/static-page";
import { Badge } from "@/components/ui/card";
import { getCategories } from "@/lib/data";

export const metadata = { title: "Categorias" };

export default async function Page() {
  const categories = await getCategories();
  return (
    <StaticPage title="Categorias">
      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((category, index) => (
          <Link key={category.id} href={`/explorar?categoria=${category.slug}`} className="rounded-3xl border border-[#e7ecfa] bg-[#fbfcff] p-5 no-underline transition hover:-translate-y-0.5 hover:border-primary">
            <div className="flex items-center justify-between">
              <Badge>Categoria {index + 1}</Badge>
              <ArrowUpRight className="h-4 w-4 text-primary" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-navy">{category.name}</h2>
            <p>{category.description}</p>
          </Link>
        ))}
      </div>
    </StaticPage>
  );
}
