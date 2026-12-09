import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/policy-page";
import { STORE } from "@/lib/store-info";
import { SHIPPING_FEE, FREE_SHIPPING_FROM } from "@/lib/pricing";

export const Route = createFileRoute("/shipping-policy")({
  head: () => ({ meta: [{ title: "سياسة الشحن والتوصيل | رحاب ستور" }, { name: "description", content: "مناطق التوصيل ومدد الشحن وشركات النقل ورسوم الشحن في متجر رحاب ستور." }, { property: "og:title", content: "سياسة الشحن والتوصيل | رحاب ستور" }, { property: "og:description", content: "مناطق التوصيل ومدد الشحن وشركات النقل ورسوم الشحن في متجر رحاب ستور." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <PolicyPage title="سياسة الشحن والتوصيل">
      <h2>1. مناطق التوصيل</h2>
      <p>نوصل الطلبات إلى جميع مدن ومناطق المملكة العربية السعودية. لا نقدم الشحن الدولي حاليًا.</p>
      <h2>2. مدة التجهيز والتوصيل</h2>
      <ul>
        <li>تجهيز الطلب: خلال 24 ساعة عمل من تأكيد الدفع.</li>
        <li>الرياض: 1–2 يوم عمل.</li>
        <li>المدن الرئيسية (جدة، مكة، المدينة، الدمام، الخبر): 2–3 أيام عمل.</li>
        <li>بقية المناطق والمحافظات: 3–5 أيام عمل.</li>
      </ul>
      <p>قد تتأخر المدة في المواسم والعطل الرسمية أو لظروف خارجة عن إرادتنا، وسنبلغك بأي تأخير.</p>
      <h2>3. شركات الشحن</h2>
      <p>نتعامل مع شركات شحن معتمدة داخل المملكة، منها: سمسا (SMSA)، أرامكس (Aramex)، سبل (البريد السعودي)، ورد بوكس (RedBox). يتم اختيار الشركة الأنسب حسب مدينتك.</p>
      <h2>4. رسوم الشحن</h2>
      <p>رسوم الشحن {SHIPPING_FEE} ريال سعودي شاملة الضريبة، والشحن مجاني للطلبات بقيمة {FREE_SHIPPING_FROM} ريال فأكثر. تظهر الرسوم بوضوح في صفحة إتمام الطلب قبل الدفع.</p>
      <h2>5. تتبع الشحنة</h2>
      <p>يصلك رقم التتبع عبر رسالة نصية أو البريد الإلكتروني فور شحن الطلب.</p>
      <h2>6. استلام الطلب</h2>
      <p>يرجى فحص الشحنة عند الاستلام، وفي حال وجود تلف ظاهر يرجى التواصل معنا خلال 48 ساعة على {STORE.phone} أو {STORE.email}.</p>
    </PolicyPage>
  ),
});
