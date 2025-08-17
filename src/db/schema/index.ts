/** biome-ignore-all lint/performance/noNamespaceImport: error into typescript inferring types from drizzle */

export * from './cart';
// Also export all relations
export * from './cart';
export * from './categories';
export * from './product-variant';
export * from './product-variant';
export * from './products';
export * from './products';
export * from './shipping';
export * from './users';

// ... other relation exports

// Create a combined schema object
import * as cart from './cart';
import * as categories from './categories';
import * as productVariant from './product-variant';
import * as products from './products';
import * as shipping from './shipping';
import * as users from './users';

export const schema = {
  ...cart,
  ...productVariant,
  ...products,
  ...users,
  ...shipping,
  ...categories,
};
