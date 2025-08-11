import { cartItemTable, cartTable } from './cart';
import { categoryRelations, categoryTable } from './categories';
import {
  productVariantRelations,
  productVariantTable,
} from './product-variant';
import { productRelations, productTable } from './products';
import {
  accountTable,
  sessionTable,
  userTable,
  verificationTable,
} from './users';

export const schema = {
  userTable,
  sessionTable,
  accountTable,
  productTable,
  productRelations,
  categoryTable,
  categoryRelations,
  productVariantTable,
  productVariantRelations,
  verificationTable,
  cartTable,
  cartItemTable,
};
