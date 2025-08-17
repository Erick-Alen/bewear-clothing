'use client';

import { useQuery } from '@tanstack/react-query';
import { Loader, ShoppingBasketIcon } from 'lucide-react';

import { getCart } from '@/actions/get-cart';
import { Button } from '@/components/ui/button';
import { centsToBRL } from '@/utils/currencies';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../ui/sheet';
import CartItem from './cart-item';

export const Cart = () => {
  const { data: cart, isPending } = useQuery({
    queryKey: ['cart'],
    queryFn: getCart,
    staleTime: 0,
  });
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size='icon' variant='outline'>
          <ShoppingBasketIcon />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Carrinho</SheetTitle>
        </SheetHeader>

        <div className='flex h-full flex-col px-5 pb-5'>
          {isPending && (
            <div className='flex h-full items-center justify-center'>
              <Loader className='animate-spin' />
            </div>
          )}
          <div className='flex h-full max-h-full flex-col overflow-hidden'>
            <ScrollArea className='h-full'>
              <div className='flex h-full flex-col gap-8'>
                {cart?.items.map((item) => (
                  <CartItem
                    id={item.id}
                    key={item.id}
                    productName={item.productVariant.product.name}
                    productVariantImageUrl={item.productVariant.imageUrl}
                    productVariantName={item.productVariant.name}
                    productVariantPriceInCents={
                      item.productVariant.priceInCents
                    }
                    quantity={item.quantity}
                  />
                ))}
              </div>
            </ScrollArea>
          </div>

          {cart?.items && cart?.items.length > 0 && (
            <div className='flex flex-col gap-4'>
              <Separator />

              <div className='flex items-center justify-between font-medium text-xs'>
                <p>Subtotal</p>
                <p>{centsToBRL(cart?.totalPriceInCents ?? 0)}</p>
              </div>

              <Separator />

              <div className='flex items-center justify-between font-medium text-xs'>
                <p>Entrega</p>
                <p>GRÁTIS</p>
              </div>

              <Separator />

              <div className='flex items-center justify-between font-medium text-xs'>
                <p>Total</p>
                <p>{centsToBRL(cart?.totalPriceInCents ?? 0)}</p>
              </div>

              <Button className='mt-5 rounded-full'>Finalizar compra</Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

// SERVER ACTION
