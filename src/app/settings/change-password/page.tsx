'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useChangePassword, useForgotPassword } from '@/hooks/mutations/auth.mutations';
import { useAuthStore } from '@/stores/ui/authStore';
import PageBreadcrumb from '@/components/common/page-breadcrumb';

export default function ChangePasswordPage() {
  const router = useRouter();
  const userEmail = useAuthStore((state) => state.user?.email ?? '');
  const role = useAuthStore((state) => state.user?.role);
  const clearAuth = useAuthStore((state) => state.logout);
  const dashboardHref =
    role === 'admin'
      ? '/admin/dashboard'
      : role === 'hr'
        ? '/hr/dashboard'
        : '/dashboard';
  const changePassword = useChangePassword();
  const forgotPassword = useForgotPassword();
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationError, setValidationError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotError, setForgotError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationError('');

    if (newPassword !== confirmPassword) {
      setValidationError('New password and confirmation do not match.');
      return;
    }

    changePassword.mutate(
      { oldPassword, newPassword },
      {
        onSuccess: () => {
          setOldPassword('');
          setNewPassword('');
          setConfirmPassword('');
          clearAuth();
          router.replace('/login');
        },
      },
    );
  };

  const handleForgotPassword = async () => {
    if (!userEmail) {
      setForgotError('Could not find your account email. Please sign in again.');
      setForgotOpen(true);
      return;
    }

    setForgotError('');
    setForgotOpen(true);
    try {
      await forgotPassword.mutateAsync({ email: userEmail, authenticatedAndForgot: true });
    } catch (err: any) {
      setForgotError(err?.response?.data?.message || 'Could not send the reset email. Please try again.');
    }
  };

  const handleGoToSettings = () => {
    setForgotOpen(false);
    router.push('/settings');
  };

  const handleChangePasswordAction = () => {
    setForgotOpen(false);
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setValidationError('');
    forgotPassword.reset();
    router.push('/settings/change-password');
  };

  return (
    <main className="min-h-[100dvh] bg-surface-muted p-5 sm:p-8">
      <div className="mx-auto w-full lg:w-3/5">
        <div className="mb-5">
          <PageBreadcrumb
            items={[
              { label: 'Dashboard', href: dashboardHref },
              { label: 'Settings', href: '/settings' },
              { label: 'Change Password' },
            ]}
          />
        </div>
        <h1 className="mb-6 text-3xl font-bold text-text-primary">Change Password</h1>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-xl bg-surface-card p-6">
          <div>
            <label className="block text-sm font-medium text-text-primary">
              Current password
              <input
                type="password"
                autoComplete="current-password"
                required
                value={oldPassword}
                onChange={(event) => setOldPassword(event.target.value)}
                className="mt-2 w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
              />
            </label>
            <div className="mt-1 flex justify-end">
              <button
                type="button"
                onClick={() => void handleForgotPassword()}
                className="text-xs text-primary hover:underline"
              >
                Forgot the password?
              </button>
            </div>
          </div>
          <label className="block text-sm font-medium text-text-primary">
            New password
            <input
              type="password"
              autoComplete="new-password"
              required
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              className="mt-2 w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
            />
          </label>
          <label className="block text-sm font-medium text-text-primary">
            Confirm new password
            <input
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="mt-2 w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
            />
          </label>

          {(validationError || changePassword.isError) && (
            <p className="text-sm text-destructive" role="alert">
              {validationError || 'Could not change your password. Check your current password and try again.'}
            </p>
          )}
          {changePassword.isSuccess && (
            <p className="text-sm text-pill-green-dark" role="status">Password changed successfully.</p>
          )}

          <div className="flex justify-end">
            <Button type="submit" disabled={changePassword.isPending}>
              {changePassword.isPending && <LoaderCircle aria-hidden="true" className="animate-spin" />}
              {changePassword.isPending ? 'Saving...' : 'Save password'}
            </Button>
          </div>
        </form>
      </div>

      <Dialog
        open={forgotOpen}
        onOpenChange={(open) => {
          if (!forgotPassword.isPending) {
            setForgotOpen(open);
            if (!open) {
              setForgotError('');
              forgotPassword.reset();
            }
          }
        }}
      >
        <DialogContent showCloseButton={!forgotPassword.isPending}>
          <DialogHeader>
            <DialogTitle>Forgot the password?</DialogTitle>
            <DialogDescription>
              {forgotPassword.isPending
                ? 'Sending a new password to your email...'
                : forgotPassword.isSuccess
                  ? 'Check your inbox for the new password.'
                  : 'We could not send a new password right now.'}
            </DialogDescription>
          </DialogHeader>

          <div className="py-2">
            {forgotPassword.isPending ? (
              <div className="flex items-center justify-center gap-2 text-sm text-text-secondary" role="status">
                <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
                Loading...
              </div>
            ) : forgotPassword.isSuccess ? (
              <p className="text-sm text-text-secondary" role="status">
                New password was sent to your email
              </p>
            ) : (
              <p className="text-sm text-destructive" role="alert">
                {forgotError || 'Could not send the reset email. Please try again.'}
              </p>
            )}
          </div>

          {!forgotPassword.isPending && (
            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleGoToSettings}>
                Go to settings
              </Button>
              <Button type="button" onClick={handleChangePasswordAction}>
                Change password
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
