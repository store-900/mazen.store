import { Link } from "@tanstack/react-router";
import { ShoppingBag, Menu } from "lucide-react";
import { useState } from "react";
import { STORE } from "@/lib/store-info";
import { useCart } from "@/lib/cart";

const nav = [
  { to: "/", label: "الرئيسية" },
  { to: "/products", label: "المنتجات" },
  { to: "/about", label: "من نحن" },
  { to: "/contact", label: "اتصل بنا" },
] as const;

export function SiteHeader() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="mx-auto max-w-7xl px-4 py-1.5 text-center">شحن لجميع مناطق المملكة • الأسعار شاملة ضريبة القيمة المضافة 15%</div>
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 md:flex md:justify-between">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img src={STORE.logo} alt={`شعار ${STORE.brandAr}`} width={44} height={44} className="h-11 w-11 shrink-0" />
          <div className="min-w-0 leading-tight">
            <div className="truncate text-lg font-extrabold">{STORE.brandAr}</div>
            <div className="truncate text-[11px] text-muted-foreground">{STORE.nameAr}</div>
          </div>
        </Link>
        <nav className="hidden gap-7 md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm font-medium text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground" }} activeOptions={{ exact: n.to === "/" }}>{n.label}</Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link to="/cart" aria-label="سلة المشتريات" className="relative rounded-full bg-secondary p-2.5">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && <span className="absolute -top-1 -left-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-accent-foreground">{count}</span>}
          </Link>
          <button className="rounded-full bg-secondary p-2.5 md:hidden" aria-label="القائمة" onClick={() => setOpen(!open)}><Menu className="h-5 w-5" /></button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-border px-4 py-2 md:hidden">
          {nav.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 text-sm">{n.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
