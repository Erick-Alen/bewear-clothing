import z from 'zod';

export const addCartProductSchema = z.object({
  cartItemId: z.uuid(),
});
export type RemoveCartProductSchema = z.infer<typeof addCartProductSchema>;
