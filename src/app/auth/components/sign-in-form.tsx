'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { authClient } from '@/lib/client';

const formSchema = z.object({
  email: z.email('Invalid email address'),
  password: z
    .string('Password required')
    .min(8, 'Password must be at least 6 characters long'),
});

type FormValues = z.infer<typeof formSchema>;

const SignInForm = () => {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { push } = useRouter();

  const [isLoading, _setIsLoading] = useState(false);

  async function onSubmit(values: FormValues) {
    await authClient.signIn.email({
      email: values.email,
      password: values.password,
      fetchOptions: {
        onSuccess: () => {
          push('/');
          toast.success('Conta criada com sucesso!');
        },
        onError: (ctx) => {
          if (ctx.error.code === 'USER_NOT_FOUND') {
            toast.error('Usuário não encontrado.');
            return form.setError('email', {
              message: 'Usuário não encontrado.',
            });
          }
          if (ctx.error.code === 'INVALID_EMAIL_OR_PASSWORD') {
            toast.error('E-mail ou senha inválidos.');
            form.setError('password', {
              message: 'E-mail ou senha inválidos.',
            });
            return form.setError('email', {
              message: 'E-mail ou senha inválidos.',
            });
          }
        },
        // onFinally: () => setIsLoading(false),
      },
    });
    // biome-ignore lint/suspicious/noConsole: <explanation>
    console.log(values);
  }
  return (
    <Form {...form}>
      <form className='space-y-8' onSubmit={form.handleSubmit(onSubmit)}>
        <fieldset className='space-y-8' disabled={isLoading}>
          <FormField
            control={form.control}
            name='email'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder='you@example.com' {...field} />
                </FormControl>
                <FormDescription>Digite seu email</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name='password'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Senha</FormLabel>
                <FormControl>
                  <Input placeholder='••••••••' type='password' {...field} />
                </FormControl>
                <FormDescription>Informe sua senha</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type='submit'>{isLoading ? 'Entrando...' : 'Entrar'}</Button>
        </fieldset>
      </form>
    </Form>
  );
};

export default SignInForm;
