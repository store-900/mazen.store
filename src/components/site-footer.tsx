import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, FileText } from "lucide-react";
import { STORE, fullAddress } from "@/lib/store-info";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src={STORE.logo} alt={`شعار ${STORE.brandAr}`} width={40} height={40} className="h-10 w-10" loading="lazy" />
            <span className="text-lg font-extrabold">{STORE.brandAr}</span>
          </div>
          <p className="mt-4 text-sm opacity-80">متجر متخصص في إكسسوارات آبل والشواحن والسماعات وملحقات السيارة بجودة أصلية وضمان.</p>
        </div>
        <div>
          <h3 className="mb-4 font-bold">روابط</h3>
          <ul className="space-y-2 text-sm opacity-85">
            <li><Link to="/products">المنتجات</Link></li>
            <li><Link to="/about">من نحن</Link></li>
            <li><Link to="/contact">اتصل بنا</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-bold">السياسات</h3>
          <ul className="space-y-2 text-sm opacity-85">
            <li><Link to="/shipping-policy">سياسة الشحن والتوصيل</Link></li>
            <li><Link to="/refund-policy">سياسة الاسترداد والإلغاء</Link></li>
            <li><Link to="/privacy-policy">سياسة الخصوصية</Link></li>
            <li><Link to="/terms">شروط الخدمة</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-bold">تواصل معنا</h3>
          <ul className="space-y-3 text-sm opacity-85">
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0" /><a href={`mailto:${STORE.email}`} dir="ltr">{STORE.email}</a></li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" /><a href={`tel:${STORE.phone.replace(/\s/g, "")}`} dir="ltr">{STORE.phone}</a></li>
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" /><span>{fullAddress()}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs opacity-80 md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} {STORE.nameAr}. جميع الحقوق محفوظة.</span>
          <span className="flex flex-wrap gap-x-4 gap-y-1"><span className="flex items-center gap-1"><FileText className="h-3.5 w-3.5" />السجل التجاري: {STORE.crNumber}</span><span>الرقم الضريبي: {STORE.vatNumber}</span></span>
        </div>
      </div>
    </footer>
  );
}
