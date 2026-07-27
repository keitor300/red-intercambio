import Link from "next/link";
import { StaticPage } from "@/components/static-page";
import { getCategories } from "@/lib/data";

export const metadata = { title: "Categorias" };

export default async function Page() {
  const categories = await getCategories();
  return (
    <StaticPage title="Categorias">
      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <Link key={category.id} href={`/explorar?categoria=${category.slug}`} className="rounded-lg border bg-white p-5 no-underline hover:border-primary">
            <h2 className="m-0 text-xl text-primary">{category.name}</h2>
            <p>{category.description}</p>
          </Link>
        ))}
      </div>
    </StaticPage>
  );
}
