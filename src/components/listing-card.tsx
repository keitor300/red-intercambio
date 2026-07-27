import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import type { ListingSummary } from "@/lib/data";
import { formatCI } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/card";

export function ListingCard({ listing }: { listing: ListingSummary }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <div className="aspect-[4/3] bg-[linear-gradient(135deg,#d8e9e1,#f8f4df)] p-4">
        <div className="flex h-full items-end rounded-md border border-white/60 bg-white/55 p-4">
          <p className="text-lg font-bold text-primary">{listing.category_name}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <Badge>{listing.listing_type === "product" ? "Producto" : "Servicio"}</Badge>
          <span className="text-lg font-bold text-primary">{formatCI(listing.price_ci)}</span>
        </div>
        <Link href={`/publicacion/${listing.slug}`} className="text-lg font-bold leading-tight hover:text-primary">
          {listing.title}
        </Link>
        <p className="line-clamp-3 text-sm leading-6 text-muted">{listing.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
          <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {listing.city}</span>
          <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-[#f2c94c] text-[#a97908]" /> {listing.seller_rating}</span>
        </div>
      </div>
    </Card>
  );
}
