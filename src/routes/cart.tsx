import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatSAR } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { OrderSummary } from "@/components/order-summary";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "سلة المشتريات | أيقونة ستور" }, { name: "description", content: "راجع المنتجات في سلتك قبل إتمام الطلب." }, { property: "og:title", content: "سلة المشتريات | أيقونة ستور" }, { property: "og:description", content: "راجع المنتجات في سلتك قبل إتمام الطلب." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Cart,
});

function Cart() {
  const { lines, setQty, remove } = useCart();
  if (lines.length === 0) return (
    <div className="py-24 text-center"><h1 className="text-2xl font-extrabold">سلتك فارغة</h1><Button asChild className="mt-6"><Link to="/products">تصفح المنتجات</Link></Button></div>
  );
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[1fr_360px]">
      <div>
        <h1 className="mb-6 text-3xl font-extrabold">سلة المشتريات</h1>
        <div className="divide-y divide-border rounded-2xl border border-border bg-card">
          {lines.map((l) => (
            <div key={l.id} className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-4 p-4">
              <img src={l.product.image} alt="" className="h-16 w-16 rounded-lg bg-secondary object-contain" />
              <div className="min-w-0">
                <Link to="/products/$id" params={{ id: l.id }} className="line-clamp-2 text-sm font-semibold">{l.product.name}</Link>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <button className="h-7 w-7 rounded border border-border" onClick={() => setQty(l.id, l.qty - 1)} aria-label="إنقاص">−</button>
                  <span className="w-6 text-center">{l.qty}</span>
                  <button className="h-7 w-7 rounded border border-border" onClick={() => setQty(l.id, l.qty + 1)} aria-label="زيادة">+</button>
                </div>
              </div>
              <div className="text-left">
                <div className="font-bold">{formatSAR(l.product.price * l.qty)}</div>
                <button onClick={() => remove(l.id)} className="mt-2 text-muted-foreground" aria-label="حذف"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div><OrderSummary><Button asChild size="lg" className="mt-4 w-full"><Link to="/checkout">إتمام الطلب</Link></Button></OrderSummary></div>
    </div>
  );
}
