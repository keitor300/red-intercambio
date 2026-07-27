import Link from "next/link";
import { ArrowUpRight, MapPin, Star } from "lucide-react";
import type { ListingSummary } from "@/lib/data";
import { formatCI } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/card";

export function ListingCard({ listing }: { listing: ListingSummary }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(34,50,100,0.14)]">
      <div className="aspect-[4/3] bg-[linear-gradient(135deg,#eaf1ff,#f8fbff)] p-4">
        <div className="flex h-full items-end rounded-3xl border border-white/70 bg-white/65 p-4 shadow-inner">
          <p className="text-lg font-bold text-navy">{listing.category_name}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <Badge>{listing.listing_type === "product" ? "Producto" : "Servicio"}</Badge>
          <span className="text-lg font-bold text-primary">{formatCI(listing.price_ci)}</span>
        </div>
        <Link href={`/publicacion/${listing.slug}`} className="flex items-start justify-between gap-2 text-lg font-bold leading-tight text-navy hover:text-primary">
          <span>{listing.title}</span>
          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 opacity-0 transition group-hover:opacity-100" />
        </Link>
        <p className="line-clamp-3 text-sm leading-6 text-muted">{listing.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
          <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {listing.city}</span>
          <span className="flex items-center gap-1 font-bold text-navy"><Star className="h-4 w-4 fill-[#f2c94c] text-[#f0b43d]" /> {listing.seller_rating}</span>
        </div>
      </div>
    </Card>
  );
}
