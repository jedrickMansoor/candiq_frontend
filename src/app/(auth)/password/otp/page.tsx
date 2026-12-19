'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import CustomOTPInput from '@/components/ui/CustomOTPInput';
import { useVerifyOtp } from '@/hooks/mutations/auth.mutations';
import { usePasswordResetStore } from '@/stores/ui/passwordResetStore';

export default function VerifyOtpPage() {
  const router = useRouter();
  const verifyOtp = useVerifyOtp();
  const email = usePasswordResetStore((state) => state.email);
  const verificationId = usePasswordResetStore((state) => state.verificationId);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!email || !verificationId) {
      router.replace('/password');
    }
  }, [email, verificationId, router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!verificationId) {
      setError('Verification session is missing. Please request a new code.');
      return;
    }
    if (otp.length !== 6) {
      setError('Please enter the 6-digit code.');
      return;
    }

    try {
      await verifyOtp.mutateAsync({ verificationId, otp });
      setOtp('');
      router.push('/password/new');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid or expired code. Please try again.');
    }
  }

  return (
    <main className="auth-bg flex min-h-screen items-center justify-center px-4 py-10">
      <section className="w-full max-w-md rounded-2xl bg-white p-8">
        <h1 className="text-center text-3xl font-semibold text-foreground">Verify code</h1>
        <p className="mt-2 text-center text-sm text-paragraph">
          Enter the 6-digit code sent to {email || 'your email'}.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="flex justify-center">
            <CustomOTPInput value={otp} onChange={setOtp} length={6} />
          </div>

          {error && (
            <p className="text-center text-sm text-destructive" role="alert">{error}</p>
          )}

          <Button type="submit" className="w-full" disabled={verifyOtp.isPending || otp.length !== 6}>
            {verifyOtp.isPending ? 'Verifying...' : 'Verify'}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-paragraph">
          Didn&apos;t get a code?{' '}
          <Link href="/password" className="font-medium text-primary hover:underline">Try again</Link>
        </p>
      </section>
    </main>
  );
}
