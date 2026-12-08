import data from "@/data/products.json";

export type Product = {
  id: string; name: string; category: string; price: number; regularPrice: number;
  onSale: boolean; available: boolean; description: string; image: string;
};

export const products = data as Product[];
export const categories = Array.from(new Set(products.map((p) => p.category)));
export const getProduct = (id: string) => products.find((p) => p.id === id);
export const formatSAR = (n: number) =>
  `${n.toLocaleString("ar-SA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ر.س`;
