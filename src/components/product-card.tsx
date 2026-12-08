import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { formatSAR, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";

export function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg">
      <Link to="/products/$id" params={{ id: p.id }} className="relative block aspect-square bg-secondary">
        <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-contain p-4 transition-transform group-hover:scale-105" />
        {p.onSale && <span className="absolute top-3 right-3 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">تخفيض</span>}
        {!p.available && <span className="absolute top-3 left-3 rounded-full bg-muted px-2.5 py-1 text-xs">نفدت الكمية</span>}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-xs text-muted-foreground">{p.category}</span>
        <Link to="/products/$id" params={{ id: p.id }} className="line-clamp-2 min-h-10 text-sm font-semibold">{p.name}</Link>
        <div className="mt-auto flex items-baseline gap-2">
          <span className="font-extrabold text-primary">{formatSAR(p.price)}</span>
          {p.onSale && p.regularPrice > p.price && <span className="text-xs text-muted-foreground line-through">{formatSAR(p.regularPrice)}</span>}
        </div>
        <Button size="sm" disabled={!p.available} onClick={() => { add(p.id); toast.success("تمت الإضافة إلى السلة"); }}>
          {p.available ? "أضف إلى السلة" : "غير متوفر"}
        </Button>
      </div>
    </div>
  );
}
