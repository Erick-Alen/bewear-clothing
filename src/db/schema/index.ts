import { categoryTable } from './categories';
import { productVariantTable } from './product-variant';
import { productTable } from './products';
import { accountTable, sessionTable, userTable } from './users';

export const schema = {
  userTable,
  sessionTable,
  accountTable,
  productTable,
  categoryTable,
  productVariantTable,
};
