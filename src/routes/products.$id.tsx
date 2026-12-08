import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { getProduct, products, formatSAR } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";

export const Route = createFileRoute("/products/$id")({
  loader: ({ params }) => {
    const p = getProduct(params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => loaderData ? {
    meta: [
      { title: `${loaderData.name} | أيقونة ستور` },
      { name: "description", content: loaderData.description.slice(0, 155) },
      { property: "og:title", content: loaderData.name },
      { property: "og:description", content: loaderData.description.slice(0, 155) },
      { property: "og:type", content: "product" },
      { property: "og:image", content: loaderData.image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: loaderData.image },
    ],
  } : { meta: [{ title: "منتج غير موجود" }, { name: "robots", content: "noindex" }] },
  notFoundComponent: () => (
    <div className="py-24 text-center"><h1 className="text-2xl font-bold">المنتج غير موجود</h1><Link to="/products" className="mt-4 inline-block text-ring">العودة للمنتجات</Link></div>
  ),
  errorComponent: () => <div className="py-24 text-center">حدث خطأ أثناء تحميل المنتج</div>,
  component: ProductPage,
});

function ProductPage() {
  const p = Route.useLoaderData();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <nav className="mb-6 text-sm text-muted-foreground"><Link to="/">الرئيسية</Link> / <Link to="/products" search={{ category: p.category }}>{p.category}</Link></nav>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="aspect-square rounded-3xl border border-border bg-card p-8"><img src={p.image} alt={p.name} className="h-full w-full object-contain" fetchPriority="high" /></div>
        <div>
          <h1 className="text-2xl font-extrabold leading-snug md:text-3xl">{p.name}</h1>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-primary">{formatSAR(p.price)}</span>
            {p.onSale && p.regularPrice > p.price && <span className="text-muted-foreground line-through">{formatSAR(p.regularPrice)}</span>}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">السعر شامل ضريبة القيمة المضافة 15%</p>
          <p className={`mt-3 text-sm font-semibold ${p.available ? "text-ring" : "text-destructive"}`}>{p.available ? "متوفر في المخزون" : "نفدت الكمية"}</p>
          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-lg border border-border">
              <button className="px-3 py-2" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="إنقاص">−</button>
              <span className="w-8 text-center">{qty}</span>
              <button className="px-3 py-2" onClick={() => setQty(qty + 1)} aria-label="زيادة">+</button>
            </div>
            <Button size="lg" className="flex-1" disabled={!p.available} onClick={() => { add(p.id, qty); toast.success("تمت الإضافة إلى السلة"); }}>أضف إلى السلة</Button>
          </div>
          <ul className="mt-6 space-y-2 rounded-2xl bg-secondary p-4 text-sm">
            <li className="flex gap-2"><Truck className="h-4 w-4 shrink-0" />التوصيل خلال 1–5 أيام عمل — <Link to="/shipping-policy" className="underline">سياسة الشحن</Link></li>
            <li className="flex gap-2"><RotateCcw className="h-4 w-4 shrink-0" />إرجاع خلال 7 أيام — <Link to="/refund-policy" className="underline">سياسة الاسترداد</Link></li>
            <li className="flex gap-2"><ShieldCheck className="h-4 w-4 shrink-0" />منتج أصلي مع ضمان</li>
          </ul>
          {p.description && <div className="mt-8"><h2 className="mb-2 text-lg font-bold">الوصف</h2><p className="whitespace-pre-line leading-8 text-foreground/85">{p.description}</p></div>}
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16"><h2 className="mb-5 text-2xl font-extrabold">منتجات مشابهة</h2><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div></section>
      )}
    </div>
  );
}
