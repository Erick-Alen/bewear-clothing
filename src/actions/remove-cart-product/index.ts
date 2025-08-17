/** biome-ignore-all lint/nursery/noShadow: <explanation> */
'use server';

import { eq } from 'drizzle-orm';
import { headers } from 'next/headers';
import { db } from '@/db';
import { cartItemTable } from '@/db/schema/cart';
import { auth } from '@/lib/auth';
import { addCartProductSchema, type RemoveCartProductSchema } from './schema';

export const removeCartProduct = async (data: RemoveCartProductSchema) => {
  addCartProductSchema.parse(data);
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    throw new Error('Unauthorized');
  }
  const cartItem = await db.query.cartItemTable.findFirst({
    where: (item, { eq }) => eq(item.id, data.cartItemId),
    with: {
      cart: true,
    },
  });

  if (cartItem?.cart.userId !== session.user.id) {
    throw new Error('Cart item not found');
  }

  if (!cartItem) {
    throw new Error('Cart item not found');
  }

  await db.delete(cartItemTable).where(eq(cartItemTable.id, cartItem.id));
};
