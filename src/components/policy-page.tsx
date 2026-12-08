import type { ReactNode } from "react";
import { STORE } from "@/lib/store-info";

export function PolicyPage({ title, updated = "8 ديسمبر 2026", children }: { title: string; updated?: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">آخر تحديث: {updated} — {STORE.nameAr}، سجل تجاري رقم {STORE.crNumber}</p>
      <div className="policy mt-8 space-y-4 leading-8 text-foreground/90">{children}</div>
    </div>
  );
}
