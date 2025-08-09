import type { productVariantTable } from '@/db/schema/product-variant';
import type { productTable } from '@/db/schema/products';
import { ProductItem } from './product-item';

type ProductsListProps = {
  title: string;
  products: (typeof productTable.$inferSelect & {
    variants: (typeof productVariantTable.$inferSelect)[];
  })[];
};

export const ProductsList: React.FC<ProductsListProps> = ({
  title,
  products,
}: ProductsListProps) => {
  return (
    <div className='space-y-6'>
      <h3 className='px-5 font-semibold'>{title}</h3>
      <div className='flex w-full gap-4 overflow-x-auto px-5 [&::-webkit-scrollbar]:hidden'>
        {products.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
