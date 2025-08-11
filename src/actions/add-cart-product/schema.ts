import { z } from 'better-auth';

export const addCartProductSchema = z.object({
  productVariantId: z.string().uuid(),
  quantity: z.number().min(1).default(1),
});
export type AddProductToCartSchema = z.infer<typeof addCartProductSchema>;
