import { desc } from 'drizzle-orm';
import Image from 'next/image';
import CategorySelector from '@/components/layout/category-selector';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { ProductsList } from '@/components/layout/products-list';
import { db } from '@/db';
import { productTable } from '@/db/schema/products';

export default async function Home() {
  const products = await db.query.productTable.findMany({
    with: {
      variants: true,
    },
  });
  const categories = await db.query.categoryTable.findMany({});
  const lastCreatedProducts = await db.query.productTable.findMany({
    orderBy: [desc(productTable.createdAt)],
    with: {
      variants: true,
    },
  });
  return (
    <>
      <Header />
      <div className='space-y-6'>
        <div className='px-5'>
          <Image
            alt='Leve uma vida com estilo'
            className='h-auto w-full'
            height={0}
            sizes='100vw'
            src='/banner-01.png'
            width={0}
          />
        </div>
        <ProductsList products={products} title='Mais vendidos' />
        <CategorySelector categories={categories} />
        <div className='px-5'>
          <Image
            alt='Seja autêntico'
            className='h-auto w-full'
            height={0}
            sizes='100vw'
            src='/banner-02.png'
            width={0}
          />
        </div>
        <ProductsList products={lastCreatedProducts} title='Novidades' />
        <Footer />
      </div>
    </>
  );
}
