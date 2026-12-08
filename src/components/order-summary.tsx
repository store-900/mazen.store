import type { ReactNode } from "react";
import { useCart } from "@/lib/cart";
import { formatSAR } from "@/lib/products";
import { STORE } from "@/lib/store-info";
import { shippingFee } from "@/lib/pricing";

export function OrderSummary({ children }: { children?: ReactNode }) {
  const { total } = useCart();
  const ship = shippingFee(total);
  const grand = total + ship;
  const vat = grand - grand / (1 + STORE.vatRate);
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h2 className="mb-4 text-lg font-bold">ملخص الطلب</h2>
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between"><dt>المجموع الفرعي</dt><dd>{formatSAR(total)}</dd></div>
        <div className="flex justify-between"><dt>الشحن</dt><dd>{ship === 0 ? "مجاني" : formatSAR(ship)}</dd></div>
        <div className="flex justify-between text-muted-foreground"><dt>منها ضريبة القيمة المضافة (15%)</dt><dd>{formatSAR(vat)}</dd></div>
        <div className="flex justify-between border-t border-border pt-3 text-base font-extrabold"><dt>الإجمالي</dt><dd>{formatSAR(grand)}</dd></div>
      </dl>
      {children}
    </div>
  );
}
