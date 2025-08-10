import { eq } from 'drizzle-orm';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ProductsList } from '@/components/layout/products-list';
import { db } from '@/db';
import { productVariantTable } from '@/db/schema/product-variant';
import { productTable } from '@/db/schema/products';
import { centsToBRL } from '@/utils/currencies';
import { ProductActions } from './components/product-actions';
import VariantsSelector from './components/variants-selector';

interface ProductVariantPageProps {
  params: Promise<{ slug: string }>;
}

const ProductVariantPage = async ({ params }: ProductVariantPageProps) => {
  const { slug } = await params;
  const productVariant = await db.query.productVariantTable.findFirst({
    where: eq(productVariantTable.slug, slug),
    with: {
      product: {
        with: {
          variants: true,
        },
      },
    },
  });
  if (!productVariant) {
    return notFound();
  }
  const likelyProducts = await db.query.productTable.findMany({
    where: eq(productTable.categoryId, productVariant.product.categoryId),
    with: {
      variants: true,
    },
  });

  return (
    <div className='flex flex-col space-y-6'>
      <Image
        alt={productVariant.name}
        className='h-auto w-full object-cover'
        height={0}
        sizes='100vw'
        src={productVariant.imageUrl.split('"')[1]}
        width={0}
      />

      <div className='px-5'>
        <VariantsSelector
          selectedVariantSlug={productVariant.slug}
          variants={productVariant.product.variants}
        />
      </div>

      <div className='px-5'>
        {/* DESCRIÇÃO */}
        <h2 className='font-semibold text-lg'>{productVariant.product.name}</h2>
        <h3 className='text-muted-foreground text-sm'>{productVariant.name}</h3>
        <h3 className='font-semibold text-lg'>
          {centsToBRL(productVariant.priceInCents)}
        </h3>
      </div>

      <ProductActions productVariantId={productVariant.id} />

      <div className='px-5'>
        <p className='text-shadow-amber-600'>
          {productVariant.product.description}
        </p>
      </div>

      <ProductsList products={likelyProducts} title='Talvez você goste' />
    </div>
  );
};

export default ProductVariantPage;
