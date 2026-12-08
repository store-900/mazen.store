export const SHIPPING_FEE = 25;
export const FREE_SHIPPING_FROM = 299;
export const shippingFee = (subtotal: number) => (subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE);
