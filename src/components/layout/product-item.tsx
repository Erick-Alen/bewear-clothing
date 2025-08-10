import Image from 'next/image';
import Link from 'next/link';
import type { productVariantTable } from '@/db/schema/product-variant';
import type { productTable } from '@/db/schema/products';
import { cn } from '@/lib/utils';
import { centsToBRL } from '@/utils/currencies';

export type ProductItemProps = {
  product: typeof productTable.$inferSelect & {
    variants: (typeof productVariantTable.$inferSelect)[];
  };
  textContainerClassName?: string;
};

export const ProductItem = ({
  product,
  textContainerClassName,
}: ProductItemProps) => {
  const firstVariant = product.variants?.[0];
  return (
    <Link
      className='flex flex-col gap-4'
      href={`/product-variant/${firstVariant.slug}`}
    >
      <Image
        alt={firstVariant.name}
        className='h-auto w-full rounded-3xl'
        height={0}
        sizes='100vw'
        src={firstVariant?.imageUrl.split('"')[1]}
        width={0}
      />
      <div
        className={cn(
          'flex max-w-[240px] flex-col gap-1',
          textContainerClassName
        )}
      >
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
