import { useMutation, useQueryClient } from '@tanstack/react-query';
import { MinusIcon, PlusIcon, TrashIcon } from 'lucide-react';
import Image from 'next/image';
import { removeCartProduct } from '@/actions/remove-cart-product';
import { centsToBRL } from '@/utils/currencies';
import { Button } from '../ui/button';

interface CartItemProps {
  id: string;
  productName: string;
  productVariantName: string;
  productVariantImageUrl: string;
  productVariantPriceInCents: number;
  quantity: number;
}

const CartItem = ({
  id,
  productName,
  productVariantName,
  productVariantImageUrl,
  productVariantPriceInCents,
  quantity,
}: CartItemProps) => {
  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationKey: ['removeCartProduct', id],
    mutationFn: () => removeCartProduct({ cartItemId: id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
  return (
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-4'>
        <Image
          alt={productVariantName}
          className='rounded-lg'
          height={78}
          src={productVariantImageUrl.split('"')[1]}
          width={78}
        />
        <div className='flex flex-col gap-1'>
          <p className='font-semibold text-sm'>{productName}</p>
          <p className='font-medium text-muted-foreground text-xs'>
            {productVariantName}
          </p>
          <div className='flex w-[100px] items-center justify-between rounded-lg border p-1'>
            <Button className='h-4 w-4' variant='ghost'>
              <MinusIcon />
            </Button>
            <p className='font-medium text-xs'>{quantity}</p>
            <Button className='h-4 w-4' variant='ghost'>
              <PlusIcon />
            </Button>
          </div>
        </div>
      </div>
      <div className='flex flex-col items-end justify-center gap-2'>
        <Button onClick={() => mutate()} size='icon' variant='outline'>
          <TrashIcon />
        </Button>
        <p className='font-bold text-sm'>
          {centsToBRL(productVariantPriceInCents)}
        </p>
      </div>
    </div>
  );
};

export default CartItem;
