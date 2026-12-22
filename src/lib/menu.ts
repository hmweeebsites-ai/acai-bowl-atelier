// Menu data and price rules for the Acai House demo. All prices are fictional demo prices (AED).

export type SizeId = "small" | "medium" | "large";
export type BaseId = "classic" | "pitaya" | "coconut";
export type ToppingId = "strawberries" | "banana" | "blueberries" | "mango" | "granola" | "nuts";
export type SauceId = "chocolate" | "honey" | "peanut";

export interface BowlConfig {
  size: SizeId;
  base: BaseId;
  toppings: ToppingId[];
  sauces: SauceId[];
}

export const SIZE_IDS: SizeId[] = ["small", "medium", "large"];
export const BASE_IDS: BaseId[] = ["classic", "pitaya", "coconut"];
export const TOPPING_IDS: ToppingId[] = [
  "strawberries",
  "banana",
  "blueberries",
  "mango",
  "granola",
  "nuts",
];
export const SAUCE_IDS: SauceId[] = ["chocolate", "honey", "peanut"];

export const SIZES: Record<SizeId, { price: number; ml: number; scale: number }> = {
  small: { price: 22, ml: 350, scale: 0.8 },
  medium: { price: 29, ml: 500, scale: 0.9 },
  large: { price: 36, ml: 650, scale: 1 },
};

export const BASE_PRICES: Record<BaseId, number> = { classic: 0, pitaya: 3, coconut: 2 };

export const TOPPING_PRICES: Record<ToppingId, number> = {
  strawberries: 4,
  banana: 3,
  blueberries: 5,
  mango: 5,
  granola: 3,
  nuts: 4,
};

export const SAUCE_PRICES: Record<SauceId, number> = { chocolate: 3, honey: 2, peanut: 3 };

export const DELIVERY_FEE = 7;

export const DEFAULT_BOWL: BowlConfig = { size: "medium", base: "classic", toppings: [], sauces: [] };

export function bowlPrice(config: BowlConfig): number {
  const toppings = config.toppings.reduce((sum, id) => sum + TOPPING_PRICES[id], 0);
  const sauces = config.sauces.reduce((sum, id) => sum + SAUCE_PRICES[id], 0);
  return SIZES[config.size].price + BASE_PRICES[config.base] + toppings + sauces;
}

export function cartTotals(items: { config: BowlConfig; quantity: number }[]) {
  const subtotal = items.reduce((sum, item) => sum + bowlPrice(item.config) * item.quantity, 0);
  const delivery = items.length > 0 ? DELIVERY_FEE : 0;
  return { subtotal, delivery, total: subtotal + delivery };
}

export type PresetId = "berry" | "tropical" | "choco";

export const PRESETS: Record<PresetId, BowlConfig> = {
  berry: {
    size: "medium",
    base: "classic",
    toppings: ["strawberries", "blueberries", "granola"],
    sauces: ["honey"],
  },
  tropical: {
    size: "medium",
    base: "classic",
    toppings: ["mango", "banana", "granola"],
    sauces: ["honey"],
  },
  choco: {
    size: "medium",
    base: "classic",
    toppings: ["banana", "nuts", "granola"],
    sauces: ["chocolate", "peanut"],
  },
};
