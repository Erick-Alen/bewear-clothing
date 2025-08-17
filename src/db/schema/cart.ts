import { relations } from 'drizzle-orm';
import { integer, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { productVariantTable } from './product-variant';
import { shippingAddressTable } from './shipping';
import { userTable } from './users';

// Define all tables first
export const cartTable = pgTable('cart', {
  id: uuid().primaryKey().defaultRandom(),
  userId: text('user_id')
    .notNull()
    .references(() => userTable.id, { onDelete: 'cascade' }),
  shippingAddressId: uuid('shipping_address_id').references(
    () => shippingAddressTable.id,
    { onDelete: 'set null' }
  ),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const cartItemTable = pgTable('cart_item', {
  id: uuid().primaryKey().defaultRandom(),
  cartId: uuid('cart_id')
    .notNull()
    .references(() => cartTable.id, { onDelete: 'cascade' }),
  productVariantId: uuid('product_variant_id')
    .notNull()
    .references(() => productVariantTable.id, { onDelete: 'cascade' }),
  quantity: integer('quantity').notNull().default(1),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// Define all relations after tables
export const cartRelations = relations(cartTable, ({ one, many }) => ({
  user: one(userTable, {
    fields: [cartTable.userId],
    references: [userTable.id],
  }),
  shippingAddress: one(shippingAddressTable, {
    fields: [cartTable.shippingAddressId],
    references: [shippingAddressTable.id],
  }),
  items: many(cartItemTable),
}));

export const cartItemRelations = relations(cartItemTable, ({ one }) => ({
  cart: one(cartTable, {
    fields: [cartItemTable.cartId],
    references: [cartTable.id],
  }),
  productVariant: one(productVariantTable, {
    fields: [cartItemTable.productVariantId],
    references: [productVariantTable.id],
  }),
}));
