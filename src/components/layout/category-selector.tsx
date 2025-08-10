import Link from 'next/link';
import type { categoryTable } from '@/db/schema/categories';
import { Button } from '../ui/button';

interface CategorySelectorProps {
  categories: (typeof categoryTable.$inferSelect)[];
}

const CategorySelector = ({ categories }: CategorySelectorProps) => {
  return (
    <div className='rounded-3xl bg-[#F4EFFF] p-6 shadow-md'>
      <div className='grid grid-cols-2 gap-3'>
        {categories.map((category) => (
          <Button
            className='rounded-full bg-white font-semibold text-xs'
            key={category.id}
            variant='ghost'
          >
            <Link className='w-full' href={`/category/${category.slug}`}>
              {category.name}
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default CategorySelector;
