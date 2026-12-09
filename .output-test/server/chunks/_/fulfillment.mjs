import { z } from 'zod';
import { a as addressSchema } from './common.mjs';

const locationInputSchema = z.object({
  name: z.string().trim().min(1).max(200),
  address: addressSchema.nullish()
});
const inventoryListQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(50),
  offset: z.coerce.number().int().min(0).default(0),
  q: z.string().trim().max(200).optional(),
  locationId: z.string().optional(),
  status: z.enum(["low_stock", "out_of_stock", "in_stock"]).optional()
});
const levelUpdateSchema = z.object({
  locationId: z.string().min(1),
  stocked: z.number().int().min(0).max(1e7).optional(),
  adjustment: z.number().int().min(-1e7).max(1e7).optional(),
  incoming: z.number().int().min(0).max(1e7).optional()
}).refine((v) => v.stocked === void 0 || v.adjustment === void 0, { message: "Send stocked or adjustment, not both" });
const inventoryItemUpdateSchema = z.object({
  lowStockThreshold: z.number().int().min(0).max(1e5).optional(),
  levels: z.array(levelUpdateSchema).max(50).optional()
});
const shippingProfileInputSchema = z.object({
  name: z.string().trim().min(1).max(100),
  type: z.enum(["default", "gift_card", "custom"]).default("custom")
});
const serviceZoneInputSchema = z.object({
  name: z.string().trim().min(1).max(100),
  countries: z.array(z.string().trim().toLowerCase().length(2)).min(1).max(250)
});
const shippingRuleSchema = z.object({
  attribute: z.enum(["subtotal", "is_return", "enabled_in_store"]),
  operator: z.enum(["gte", "lte", "eq"]),
  value: z.union([z.number(), z.string(), z.boolean()])
});
const shippingOptionInputSchema = z.object({
  name: z.string().trim().min(1).max(100),
  serviceZoneId: z.string().min(1),
  shippingProfileId: z.string().min(1),
  priceType: z.enum(["flat", "calculated"]).default("flat"),
  description: z.string().trim().max(300).nullish(),
  isReturn: z.boolean().default(false),
  adminOnly: z.boolean().default(false),
  rules: z.array(shippingRuleSchema).max(10).default([]),
  prices: z.array(z.object({ currencyCode: z.string().trim().toUpperCase().length(3), regionId: z.string().nullish(), amount: z.number().int().min(0).max(1e8) })).max(50).default([])
});

export { inventoryListQuerySchema as a, shippingOptionInputSchema as b, shippingProfileInputSchema as c, inventoryItemUpdateSchema as i, locationInputSchema as l, serviceZoneInputSchema as s };
//# sourceMappingURL=fulfillment.mjs.map
