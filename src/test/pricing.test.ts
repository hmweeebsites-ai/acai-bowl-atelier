import { describe, expect, it } from "vitest";

import { bowlPrice, cartTotals, DELIVERY_FEE } from "@/lib/menu";

describe("bowl pricing", () => {
  it("charges the size price for a plain classic bowl", () => {
    expect(bowlPrice({ size: "small", base: "classic", toppings: [], sauces: [] })).toBe(22);
    expect(bowlPrice({ size: "medium", base: "classic", toppings: [], sauces: [] })).toBe(29);
    expect(bowlPrice({ size: "large", base: "classic", toppings: [], sauces: [] })).toBe(36);
  });

  it("adds the base, every topping and every sauce", () => {
    expect(
      bowlPrice({
        size: "large",
        base: "pitaya",
        toppings: ["strawberries", "blueberries"],
        sauces: ["honey", "chocolate"],
      }),
    ).toBe(36 + 3 + 4 + 5 + 2 + 3);
  });

  it("totals the cart with quantities and one delivery fee", () => {
    const plain = { size: "medium" as const, base: "classic" as const, toppings: [], sauces: [] };
    expect(cartTotals([{ config: plain, quantity: 2 }])).toEqual({
      subtotal: 58,
      delivery: DELIVERY_FEE,
      total: 58 + DELIVERY_FEE,
    });
    expect(cartTotals([])).toEqual({ subtotal: 0, delivery: 0, total: 0 });
  });
});
