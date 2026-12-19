'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FloatingInput } from '@/components/ui/floating-input';
import { Button } from '@/components/ui/button';
import { useOtpPasswordChange } from '@/hooks/mutations/auth.mutations';
import { usePasswordResetStore } from '@/stores/ui/passwordResetStore';

export default function NewPasswordPage() {
  const router = useRouter();
  const otpPasswordChange = useOtpPasswordChange();
  const email = usePasswordResetStore((state) => state.email);
  const verificationId = usePasswordResetStore((state) => state.verificationId);
  const clearResetRequest = usePasswordResetStore((state) => state.clearResetRequest);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!email || !verificationId) {
      router.replace('/password');
    }
  }, [email, verificationId, router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      await otpPasswordChange.mutateAsync({ email, newPassword });
      setNewPassword('');
      setConfirmPassword('');
      clearResetRequest();
      router.push('/login');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not change password. Please try again.');
    }
  }

  return (
    <main className="auth-bg flex min-h-screen items-center justify-center px-4 py-10">
      <section className="w-full max-w-md rounded-2xl bg-white p-8">
        <h1 className="text-center text-3xl font-semibold text-foreground">Create new password</h1>
        <p className="mt-2 text-center text-sm text-paragraph">
          Set a new password for your account.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <FloatingInput
            id="reset-email"
            label="Email"
            type="email"
            value={email}
            disabled
            readOnly
            className="disabled:cursor-not-allowed disabled:opacity-60"
          />

          <FloatingInput
            id="new-password"
            label="New password"
            type="password"
            autoComplete="new-password"
            required
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
          />

          <FloatingInput
            id="confirm-password"
            label="Confirm new password"
            type="password"
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />

          {error && <p className="text-sm text-destructive" role="alert">{error}</p>}

          <Button type="submit" className="w-full" disabled={otpPasswordChange.isPending}>
            {otpPasswordChange.isPending ? 'Saving...' : 'Change password'}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-paragraph">
          Back to{' '}
          <Link href="/login" className="font-medium text-primary hover:underline">Sign in</Link>
        </p>
      </section>
    </main>
  );
}
