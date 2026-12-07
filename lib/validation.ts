import { z } from "zod";

const field = z.string().trim().min(1).max(200);

// The client only sends WHAT it wants and HOW MANY. Prices come from the database.
export const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().min(1).max(64),
        size: z.string().min(1).max(8),
        qty: z.number().int().min(1).max(20),
      }),
    )
    .min(1)
    .max(50),
  shipping: z.object({
    method: z.enum(["standard", "express"]),
    address: z.object({
      name: field,
      address: field,
      city: field,
      state: field,
      zip: z.string().trim().min(3).max(12),
      phone: z.string().trim().min(5).max(20),
    }),
  }),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type ShippingAddress = CheckoutInput["shipping"]["address"];
