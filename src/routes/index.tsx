import { createFileRoute, Link } from "@tanstack/react-router";
import { Truck, ShieldCheck, RotateCcw, CreditCard } from "lucide-react";
import { products, categories } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { STORE } from "@/lib/store-info";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "أيقونة ستور | إكسسوارات آبل والشواحن الأصلية" }, { name: "description", content: "تسوق إكسسوارات آيفون وآيباد والشواحن والسماعات وكاميرات السيارة بأسعار شاملة الضريبة وشحن لكل المملكة." }, { property: "og:title", content: "أيقونة ستور | إكسسوارات آبل والشواحن الأصلية" }, { property: "og:description", content: "تسوق إكسسوارات آيفون وآيباد والشواحن والسماعات وكاميرات السيارة بأسعار شاملة الضريبة وشحن لكل المملكة." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Index,
});

const featured = products.filter((p) => p.available).slice(0, 8);
const deals = products.filter((p) => p.onSale && p.available).slice(0, 4);
const topCats = categories.slice(0, 10);

function Index() {
  return (
    <div>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">منتجات أصلية بضمان</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-6xl">كل ما يحتاجه جهازك، في مكان واحد</h1>
            <p className="mt-5 max-w-lg text-lg opacity-80">إكسسوارات آيفون وآيباد، شواحن وكيابل من ANKER وJEEBEL وPROMATE، سماعات، وملحقات السيارة — من {STORE.brandAr}.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90"><Link to="/products">تسوق الآن</Link></Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"><Link to="/shipping-policy">سياسة الشحن</Link></Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {featured.slice(0, 4).map((p) => (
              <div key={p.id} className="aspect-square rounded-2xl bg-card p-4"><img src={p.image} alt={p.name} className="h-full w-full object-contain" fetchPriority="high" /></div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-10 md:grid-cols-4">
        {[[Truck, "شحن لجميع المناطق", "خلال 1–5 أيام عمل"], [ShieldCheck, "منتجات أصلية", "ضمان على المنتجات"], [RotateCcw, "استرجاع خلال 7 أيام", "وفق سياسة الاسترداد"], [CreditCard, "دفع آمن", "مدى وفيزا وماستركارد وApple Pay"]].map(([Icon, t, d]) => {
          const I = Icon as typeof Truck;
          return (
            <div key={t as string} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
              <I className="h-8 w-8 shrink-0 text-ring" />
              <div className="min-w-0"><div className="text-sm font-bold">{t as string}</div><div className="text-xs text-muted-foreground">{d as string}</div></div>
            </div>
          );
        })}
      </section>

      <section className="mx-auto max-w-7xl px-4">
        <h2 className="mb-5 text-2xl font-extrabold">تسوق حسب الفئة</h2>
        <div className="flex flex-wrap gap-2">
          {topCats.map((c) => <Link key={c} to="/products" search={{ category: c }} className="rounded-full border border-border bg-card px-4 py-2 text-sm hover:border-ring">{c}</Link>)}
        </div>
      </section>

      {deals.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-14">
          <h2 className="mb-5 text-2xl font-extrabold">عروض مميزة</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{deals.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 pt-14">
        <div className="mb-5 flex items-center justify-between"><h2 className="text-2xl font-extrabold">وصل حديثًا</h2><Link to="/products" className="text-sm font-semibold text-ring">عرض الكل</Link></div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{featured.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>
    </div>
  );
}
