import Image from 'next/image';
import Link from 'next/link';
import type { productVariantTable } from '@/db/schema/product-variant';
import type { productTable } from '@/db/schema/products';
import { centsToBRL } from '@/utils/currencies';

export type ProductItemProps = {
  product: typeof productTable.$inferSelect & {
    variants: (typeof productVariantTable.$inferSelect)[];
  };
};

export const ProductItem = ({ product }: ProductItemProps) => {
  const firstVariant = product.variants?.[0];
  return (
    <Link className='flex flex-col gap-4' href={`/product/${product.id}`}>
      <Image
        alt={product.name}
        className='rounded-3xl'
        height={240}
        src={firstVariant?.imageUrl.split('"')[1]}
        width={240}
      />
      <div className='flex max-w-[240px] flex-col gap-1'>
        <p className='truncate font-medium text-sm'>{product.name}</p>
        <p className='truncate font-medium text-muted-foreground text-xs'>
          {product.description}
        </p>
        <p className='truncate font-semibold text-sm'>
          {centsToBRL(firstVariant?.priceInCents)}
        </p>
      </div>
    </Link>
  );
};
