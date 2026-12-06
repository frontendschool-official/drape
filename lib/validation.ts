import { z } from "zod";

// The client only sends WHAT it wants and HOW MANY. Prices come from the database.
export const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().min(1).max(64),
        qty: z.number().int().min(1).max(20),
      }),
    )
    .min(1)
    .max(50),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
