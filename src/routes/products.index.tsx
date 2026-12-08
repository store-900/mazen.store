import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { products, categories } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { Input } from "@/components/ui/input";

const PER = 24;
export const Route = createFileRoute("/products/")({
  validateSearch: z.object({ category: z.string().optional(), q: z.string().optional(), page: z.number().default(1).catch(1) }),
  head: () => ({ meta: [{ title: "جميع المنتجات | أيقونة ستور" }, { name: "description", content: "تصفح أكثر من 250 منتجًا من إكسسوارات آبل والشواحن والسماعات وملحقات السيارة." }, { property: "og:title", content: "جميع المنتجات | أيقونة ستور" }, { property: "og:description", content: "تصفح أكثر من 250 منتجًا من إكسسوارات آبل والشواحن والسماعات وملحقات السيارة." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Products,
});

function Products() {
  const { category, q, page } = Route.useSearch();
  const navigate = Route.useNavigate();
  const list = products.filter((p) => (!category || p.category === category) && (!q || p.name.toLowerCase().includes(q.toLowerCase())));
  const pages = Math.max(1, Math.ceil(list.length / PER));
  const cur = Math.min(Math.max(1, page), pages);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-extrabold">{category ?? "جميع المنتجات"}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{list.length} منتج</p>
      <Input className="mt-6 max-w-md" placeholder="ابحث عن منتج..." defaultValue={q ?? ""} onChange={(e) => navigate({ to: ".", search: (prev) => ({ ...prev, q: e.target.value || undefined, page: 1 }), replace: true })} />
      <div className="mt-5 flex flex-wrap gap-2">
        <Link to="/products" search={{}} className={`rounded-full border px-3 py-1.5 text-xs ${!category ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>الكل</Link>
        {categories.map((c) => (
          <Link key={c} to="/products" search={{ category: c }} className={`rounded-full border px-3 py-1.5 text-xs ${category === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{c}</Link>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {list.slice((cur - 1) * PER, cur * PER).map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
      {pages > 1 && (
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Link key={n} to="/products" search={(prev) => ({ ...prev, page: n })} className={`grid h-9 w-9 place-items-center rounded-lg border text-sm ${n === cur ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{n}</Link>
          ))}
        </div>
      )}
    </div>
  );
}
