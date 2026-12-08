import { describe, it, expect } from "vitest";
import { shippingFee } from "@/lib/pricing";
describe("shippingFee", () => {
  it("charges 25 SAR below 299", () => expect(shippingFee(100)).toBe(25));
  it("is free from 299", () => expect(shippingFee(299)).toBe(0));
});
