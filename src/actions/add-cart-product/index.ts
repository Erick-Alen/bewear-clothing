/** biome-ignore-all lint/nursery/noShadow: js references find the right variables */
'use server';

import { eq } from 'drizzle-orm';
import { headers } from 'next/headers';
import { db } from '@/db';
import { cartItemTable, cartTable } from '@/db/schema/cart';
import { auth } from '@/lib/auth';
import { type AddProductToCartSchema, addCartProductSchema } from './schema';

export const addProductToCart = async (data: AddProductToCartSchema) => {
  addCartProductSchema.parse(data);
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    throw new Error('Unauthorized');
  }
  const productVariant = await db.query.productVariantTable.findFirst({
    where: (variant, { eq }) => eq(variant.id, data.productVariantId),
  });
  if (!productVariant) {
    throw new Error('Product variant not found');
  }
  const userCart = await db.query.cartTable.findFirst({
    where: (cart, { eq }) => eq(cart.userId, session.user.id),
  });
  let cartId = userCart?.id;
  if (!cartId) {
    const [newCart] = await db
      .insert(cartTable)
      .values({
        userId: session.user.id,
      })
      .returning();
    cartId = newCart.id;
  }
  const userCartItem = await db.query.cartItemTable.findFirst({
    where: (cartItem, { eq }) =>
      eq(cartItem.cartId, cartId) &&
      eq(cartItem.productVariantId, data.productVariantId),
  });
  if (userCartItem) {
    await db
      .update(cartItemTable)
      .set({
        quantity: userCartItem.quantity + data.quantity,
      })
      .where(eq(cartItemTable.id, userCartItem.id));
    return;
  }
  await db.insert(cartItemTable).values({
    cartId,
    productVariantId: data.productVariantId,
    quantity: data.quantity,
  });
};
