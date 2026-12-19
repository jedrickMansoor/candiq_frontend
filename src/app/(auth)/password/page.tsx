'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { FloatingInput } from '@/components/ui/floating-input';
import { useForgotPassword } from '@/hooks/mutations/auth.mutations';
import { usePasswordResetStore } from '@/stores/ui/passwordResetStore';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const forgotPassword = useForgotPassword();
  const setResetRequest = usePasswordResetStore((state) => state.setResetRequest);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    try {
      const data = await forgotPassword.mutateAsync({ email });
      if (!data?.verificationId) {
        setError('Could not start password reset. Please try again.');
        return;
      }
      setResetRequest(email, data.verificationId);
      router.push('/password/otp');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not send verification code. Please try again.');
    }
  }

  return (
    <main className="auth-bg flex min-h-screen items-center justify-center px-4 py-10">
      <section className="w-full max-w-md rounded-2xl bg-white p-8">
        <h1 className="text-center text-3xl font-semibold text-foreground">Forgot password?</h1>
        <p className="mt-2 text-center text-sm text-paragraph">
          Enter your email and we&apos;ll send you a verification code.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <FloatingInput
            id="reset-email"
            label="Email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          {error && (
            <p className="text-sm text-destructive" role="alert">{error}</p>
          )}

          <Button type="submit" className="w-full" disabled={forgotPassword.isPending}>
            {forgotPassword.isPending ? 'Sending...' : 'Continue'}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-paragraph">
          Remembered your password?{' '}
          <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link>
        </p>
      </section>
    </main>
  );
}
