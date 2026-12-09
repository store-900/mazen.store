// البيانات التجارية الحقيقية — مصدر واحد لكل صفحات المتجر والفواتير.
export const STORE = {
  nameAr: "مؤسسة رحاب مشبب مسعر المعاوي التجارية",
  brandAr: "رحاب ستور",
  brandEn: "Rehab Store",
  crNumber: "7049891299",
  nationalAddress: {
    building: "6776",
    street: "شارع محمد ابن صالح العثيمين",
    district: "حي مدائن الفهد",
    city: "جدة",
    postalCode: "22343",
    additional: "4877",
    shortCode: "JIMC6776",
  },
  email: "akramakrimn258@gmail.com",
  phone: "+966 55 761 7165",
  whatsapp: "966557617165",
  workingHours: "السبت – الخميس، 9 صباحًا – 10 مساءً",
  logo: "/logo.svg",
  vatRate: 0.15,
} as const;

export const fullAddress = () => {
  const a = STORE.nationalAddress;
  return `مبنى ${a.building}، ${a.street}، ${a.district}، ${a.city} ${a.postalCode}، الرقم الإضافي ${a.additional}، المملكة العربية السعودية`;
};
