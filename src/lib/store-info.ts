// Placeholder business details — replace with the real ones before submitting to a payment gateway.
export const STORE = {
  nameAr: "مؤسسة أيقونة التقنية للتجارة",
  brandAr: "أيقونة ستور",
  brandEn: "Icon Store",
  crNumber: "1010123456",
  vatNumber: "300123456700003",
  nationalAddress: {
    building: "1234",
    street: "طريق الملك فهد",
    district: "حي العليا",
    city: "الرياض",
    postalCode: "12211",
    additional: "5678",
    shortCode: "RAAA1234",
  },
  email: "info@example.com",
  phone: "+966 50 000 0000",
  whatsapp: "966500000000",
  workingHours: "السبت – الخميس، 9 صباحًا – 10 مساءً",
  logo: "/logo.svg",
  vatRate: 0.15,
} as const;

export const fullAddress = () => {
  const a = STORE.nationalAddress;
  return `مبنى ${a.building}، ${a.street}، ${a.district}، ${a.city} ${a.postalCode}، الرقم الإضافي ${a.additional}، المملكة العربية السعودية`;
};
