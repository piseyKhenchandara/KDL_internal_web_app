export interface PromoTier {
  base_qty: number;
  free_qty: number;
}

export interface ProductPromotion {
  product_id: string;
  product_name: string;
  base_price_per_case: number;
  promo_tiers: PromoTier[];
}

export const PROMOTIONS: ProductPromotion[] = [
  {
    product_id: "w1",
    product_name: "ទឹកកម្ពុជា ១៥០០ ម.ល",
    base_price_per_case: 4.60,
    promo_tiers: [
      { base_qty: 5, free_qty: 1 },
      { base_qty: 25, free_qty: 6 },
      { base_qty: 50, free_qty: 15 },
      { base_qty: 100, free_qty: 35 },
      { base_qty: 200, free_qty: 75 },
      { base_qty: 400, free_qty: 160 },
    ],
  },
  {
    product_id: "w2",
    product_name: "ទឹកកម្ពុជា ៥០០ ម.ល",
    base_price_per_case: 3.20,
    promo_tiers: [
      { base_qty: 10, free_qty: 1 },
      { base_qty: 50, free_qty: 6 },
      { base_qty: 100, free_qty: 20 },
      { base_qty: 200, free_qty: 47 },
      { base_qty: 400, free_qty: 104 },
    ],
  },
  {
    product_id: "b2",
    product_name: "កម្ពុជា ឡាយស៍",
    base_price_per_case: 12.60,
    promo_tiers: [
      { base_qty: 25, free_qty: 7 },
      { base_qty: 50, free_qty: 15 },
      { base_qty: 100, free_qty: 32 },
    ],
  },
  {
    product_id: "b3",
    product_name: "កម្ពុជា ខ្មៅ",
    base_price_per_case: 18.10,
    promo_tiers: [
      { base_qty: 10, free_qty: 1 },
      { base_qty: 50, free_qty: 6 },
    ],
  },
];

export function getPromotionByProductId(productId: string): ProductPromotion | undefined {
  return PROMOTIONS.find((p) => p.product_id === productId);
}
