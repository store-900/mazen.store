import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getProduct, type Product } from "./products";

type Line = { id: string; qty: number };
type Ctx = {
  lines: (Line & { product: Product })[];
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  count: number;
  total: number;
};
const CartCtx = createContext<Ctx | null>(null);
const KEY = "icon-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<Line[]>([]);
  useEffect(() => {
    try { setRaw(JSON.parse(localStorage.getItem(KEY) ?? "[]") as Line[]); } catch { /* ignore */ }
  }, []);
  const save = (next: Line[]) => { setRaw(next); localStorage.setItem(KEY, JSON.stringify(next)); };
  const lines = raw.flatMap((l) => { const p = getProduct(l.id); return p ? [{ ...l, product: p }] : []; });
  const value: Ctx = {
    lines,
    add: (id, qty = 1) => {
      const ex = raw.find((l) => l.id === id);
      save(ex ? raw.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l)) : [...raw, { id, qty }]);
    },
    setQty: (id, qty) => save(qty <= 0 ? raw.filter((l) => l.id !== id) : raw.map((l) => (l.id === id ? { ...l, qty } : l))),
    remove: (id) => save(raw.filter((l) => l.id !== id)),
    clear: () => save([]),
    count: lines.reduce((s, l) => s + l.qty, 0),
    total: lines.reduce((s, l) => s + l.qty * l.product.price, 0),
  };
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export const useCart = () => {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
};
