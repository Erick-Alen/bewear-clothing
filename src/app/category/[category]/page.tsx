import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import { ProductItem } from '@/components/layout/product-item';
import { db } from '@/db';
import { categoryTable } from '@/db/schema/categories';
import { productTable } from '@/db/schema/products';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

const CategoryPage = async ({ params }: CategoryPageProps) => {
  const { category } = await params;
  const selectedCategory = await db.query.categoryTable.findFirst({
    where: eq(categoryTable.slug, category),
  });
  if (!selectedCategory) {
    return notFound();
  }
  const products = await db.query.productTable.findMany({
    where: eq(productTable.categoryId, selectedCategory.id),
    with: {
      variants: true,
    },
  });
  return (
    <div className='space-y-6 px-5'>
      <h2 className='font-semibold text-xl'>{selectedCategory.name}</h2>
      <div className='grid grid-cols-2 gap-4'>
        {products.map((product) => (
          <ProductItem
            key={product.id}
            product={product}
            textContainerClassName='max-w-full'
          />
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
