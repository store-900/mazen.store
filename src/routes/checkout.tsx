import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useCart } from "@/lib/cart";
import { formatSAR } from "@/lib/products";
import { shippingFee } from "@/lib/pricing";
import { STORE, fullAddress } from "@/lib/store-info";
import { OrderSummary } from "@/components/order-summary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "إتمام الطلب | أيقونة ستور" }, { name: "description", content: "أدخل بيانات الشحن وأكمل طلبك بأمان." }, { property: "og:title", content: "إتمام الطلب | أيقونة ستور" }, { property: "og:description", content: "أدخل بيانات الشحن وأكمل طلبك بأمان." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Checkout,
});

type Invoice = { no: string; date: string; name: string; phone: string; city: string; address: string; items: { name: string; qty: number; price: number }[]; subtotal: number; ship: number };

function Checkout() {
  const { lines, total, clear } = useCart();
  const [agree, setAgree] = useState(false);
  const [invoice, setInvoice] = useState<Invoice | null>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setInvoice({
      no: `INV-${Date.now().toString().slice(-8)}`,
      date: new Date().toLocaleDateString("ar-SA"),
      name: String(f.get("name")), phone: String(f.get("phone")), city: String(f.get("city")), address: String(f.get("address")),
      items: lines.map((l) => ({ name: l.product.name, qty: l.qty, price: l.product.price })),
      subtotal: total, ship: shippingFee(total),
    });
    clear();
  };

  if (invoice) {
    const grand = invoice.subtotal + invoice.ship;
    const vat = grand - grand / (1 + STORE.vatRate);
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
            <div className="flex items-center gap-3">
              <img src={STORE.logo} alt={`شعار ${STORE.brandAr}`} className="h-12 w-12" />
              <div className="text-sm"><div className="font-bold">{STORE.nameAr}</div><div className="text-muted-foreground">س.ت: {STORE.crNumber} • الرقم الضريبي: {STORE.vatNumber}</div><div className="text-muted-foreground">{fullAddress()}</div></div>
            </div>
            <div className="text-sm"><div className="text-lg font-extrabold">فاتورة ضريبية مبسطة</div><div>رقم: {invoice.no}</div><div>التاريخ: {invoice.date}</div></div>
          </div>
          <div className="py-4 text-sm"><b>العميل:</b> {invoice.name} — {invoice.phone} — {invoice.city}، {invoice.address}</div>
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border text-right"><th className="py-2">المنتج</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead>
            <tbody>{invoice.items.map((i) => <tr key={i.name} className="border-b border-border"><td className="py-2">{i.name}</td><td>{i.qty}</td><td>{formatSAR(i.price)}</td><td>{formatSAR(i.price * i.qty)}</td></tr>)}</tbody>
          </table>
          <dl className="mr-auto mt-4 max-w-xs space-y-1 text-sm">
            <div className="flex justify-between"><dt>المجموع الفرعي</dt><dd>{formatSAR(invoice.subtotal)}</dd></div>
            <div className="flex justify-between"><dt>الشحن</dt><dd>{formatSAR(invoice.ship)}</dd></div>
            <div className="flex justify-between"><dt>ضريبة القيمة المضافة 15%</dt><dd>{formatSAR(vat)}</dd></div>
            <div className="flex justify-between font-extrabold"><dt>الإجمالي شامل الضريبة</dt><dd>{formatSAR(grand)}</dd></div>
          </dl>
          <p className="mt-6 rounded-lg bg-secondary p-3 text-sm">تم استلام طلبك. سيتم توجيهك لإتمام الدفع عبر بوابة الدفع الإلكتروني فور تفعيلها. للاستفسار: {STORE.phone}</p>
          <div className="mt-6 flex gap-3"><Button onClick={() => window.print()}>طباعة الفاتورة</Button><Button asChild variant="outline"><Link to="/products">متابعة التسوق</Link></Button></div>
        </div>
      </div>
    );
  }

  if (lines.length === 0) return <div className="py-24 text-center"><h1 className="text-2xl font-extrabold">سلتك فارغة</h1><Button asChild className="mt-6"><Link to="/products">تصفح المنتجات</Link></Button></div>;

  return (
    <form onSubmit={submit} className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[1fr_360px]">
      <div className="space-y-6">
        <h1 className="text-3xl font-extrabold">إتمام الطلب</h1>
        <div className="grid gap-4 rounded-2xl border border-border bg-card p-5 md:grid-cols-2">
          <div><Label htmlFor="name">الاسم الكامل</Label><Input id="name" name="name" required className="mt-1" /></div>
          <div><Label htmlFor="phone">رقم الجوال</Label><Input id="phone" name="phone" type="tel" required placeholder="05XXXXXXXX" dir="ltr" className="mt-1" /></div>
          <div><Label htmlFor="email">البريد الإلكتروني</Label><Input id="email" name="email" type="email" required dir="ltr" className="mt-1" /></div>
          <div><Label htmlFor="city">المدينة</Label><Input id="city" name="city" required className="mt-1" /></div>
          <div className="md:col-span-2"><Label htmlFor="address">العنوان الوطني / تفاصيل العنوان</Label><Input id="address" name="address" required className="mt-1" /></div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-2 font-bold">طريقة الدفع</h2>
          <p className="text-sm text-muted-foreground">الدفع الإلكتروني الآمن عبر مدى، فيزا، ماستركارد وApple Pay. جميع المعاملات مشفرة ولا نقوم بتخزين بيانات البطاقات.</p>
        </div>
        <label className="flex items-start gap-3 text-sm">
          <Checkbox checked={agree} onCheckedChange={(v) => setAgree(v === true)} aria-label="الموافقة على الشروط" />
          <span>أوافق على <Link to="/terms" className="underline">شروط الخدمة</Link> و<Link to="/refund-policy" className="underline">سياسة الاسترداد والإلغاء</Link> و<Link to="/privacy-policy" className="underline">سياسة الخصوصية</Link>.</span>
        </label>
      </div>
      <div>
        <OrderSummary><Button type="submit" size="lg" className="mt-4 w-full" disabled={!agree}>تأكيد الطلب والدفع</Button></OrderSummary>
      </div>
    </form>
  );
}
