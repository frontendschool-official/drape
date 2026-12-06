import { z } from "zod";

// First version (chapter 12): the client sends the price. See the next commit.
export const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().min(1),
        qty: z.number().int().min(1).max(20),
        price: z.number().int().positive(),
      }),
    )
    .min(1),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
