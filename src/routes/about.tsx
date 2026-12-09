import { createFileRoute } from "@tanstack/react-router";
import { STORE, fullAddress } from "@/lib/store-info";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "من نحن | رحاب ستور" }, { name: "description", content: "تعرف على مؤسسة رحاب مشبب مسعر المعاوي التجارية، متجر متخصص في إكسسوارات آبل والشواحن." }, { property: "og:title", content: "من نحن | رحاب ستور" }, { property: "og:description", content: "تعرف على مؤسسة رحاب مشبب مسعر المعاوي التجارية، متجر متخصص في إكسسوارات آبل والشواحن." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 leading-8">
      <h1 className="text-3xl font-extrabold">من نحن</h1>
      <p className="mt-6">{STORE.brandAr} هو متجر إلكتروني تابع لـ <b>{STORE.nameAr}</b>، مؤسسة سعودية مسجلة بالسجل التجاري رقم <b>{STORE.crNumber}</b>، ومقرها: {fullAddress()}.</p>
      <p className="mt-4">نتخصص في بيع إكسسوارات أجهزة آبل (آيفون، آيباد، ساعة آبل، ماك)، الشواحن والكيابل والشواحن المتنقلة من علامات مثل ANKER وJEEBEL وPROMATE وRAVPOWER، السماعات، وملحقات السيارة مثل الحوامل وكاميرات الطريق.</p>
      <p className="mt-4">نلتزم بتوفير منتجات أصلية، وأسعار واضحة شاملة ضريبة القيمة المضافة، وشحن سريع لجميع مناطق المملكة، وخدمة عملاء تستجيب لك.</p>
    </div>
  );
}
