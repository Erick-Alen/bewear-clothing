'use client';
import Image from 'next/image';
import Link from 'next/link';
import type { productVariantTable } from '@/db/schema/product-variant';

interface VariantsSelectorProps {
  selectedVariantSlug: string;
  variants: (typeof productVariantTable.$inferSelect)[];
}

const VariantsSelector = ({
  variants,
  selectedVariantSlug,
}: VariantsSelectorProps) => {
  return (
    <div className='flex items-center gap-4'>
      {variants.map((variant) => (
        <Link
          className={`${selectedVariantSlug === variant.slug ? 'rounded-xl border-2 border-primary' : ''}`}
          href={`/product-variant/${variant.slug}`}
          key={variant.id}
        >
          <Image
            alt={variant.name}
            className='rounded-xl'
            height={68}
            src={variant.imageUrl.split('"')[1]}
            width={68}
          />
        </Link>
      ))}
    </div>
  );
};

export default VariantsSelector;
