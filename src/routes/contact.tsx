import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Clock, FileText } from "lucide-react";
import { STORE, fullAddress } from "@/lib/store-info";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "اتصل بنا | أيقونة ستور" }, { name: "description", content: "معلومات التواصل الرسمية مع متجر أيقونة ستور: البريد الإلكتروني ورقم الجوال والعنوان الوطني." }, { property: "og:title", content: "اتصل بنا | أيقونة ستور" }, { property: "og:description", content: "معلومات التواصل الرسمية مع متجر أيقونة ستور: البريد الإلكتروني ورقم الجوال والعنوان الوطني." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Contact,
});

function Contact() {
  const items = [
    { icon: Mail, t: "البريد الإلكتروني", v: <a href={`mailto:${STORE.email}`} dir="ltr">{STORE.email}</a> },
    { icon: Phone, t: "الجوال / خدمة العملاء", v: <a href={`tel:${STORE.phone.replace(/\s/g, "")}`} dir="ltr">{STORE.phone}</a> },
    { icon: Clock, t: "أوقات العمل", v: STORE.workingHours },
    { icon: MapPin, t: "العنوان الوطني", v: fullAddress() },
    { icon: FileText, t: "البيانات النظامية", v: <>{STORE.nameAr}<br />السجل التجاري: {STORE.crNumber}<br />الرقم الضريبي: {STORE.vatNumber}</> },
  ];
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-extrabold">اتصل بنا</h1>
      <p className="mt-2 text-muted-foreground">يسعدنا تواصلك معنا لأي استفسار عن الطلبات أو المنتجات أو الاسترجاع.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {items.map(({ icon: I, t, v }) => (
          <div key={t} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
            <I className="h-6 w-6 shrink-0 text-ring" />
            <div className="min-w-0"><div className="font-bold">{t}</div><div className="mt-1 text-sm text-foreground/80">{v}</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}
