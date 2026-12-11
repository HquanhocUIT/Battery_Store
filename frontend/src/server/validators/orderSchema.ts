import { z } from "zod";

export const orderSchema = z.object({
  items: z
    .array(
      z.object({
        product_id: z.string().uuid(),
        quantity: z.number().int().min(1).max(99),
      })
    )
    .min(1)
    .max(50),
  payment_method: z.enum(["momo", "bank_transfer", "cod"]),
  shipping_address: z.object({
    full_name: z.string().trim().min(2).max(120),
    phone: z.string().trim().min(9).max(15),
    address_line: z.string().trim().min(5).max(300),
    ward: z.string().trim().min(1).max(120),
    district: z.string().trim().min(1).max(120),
    province: z.string().trim().min(1).max(120),
  }),
  note: z.string().trim().max(1000).optional(),
});

export type CreateOrderInput = z.infer<typeof orderSchema>;
