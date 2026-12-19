'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useAuthStore } from '@/stores/ui/authStore';
import { useSocket } from '@/hooks/socket/useSocket';
import { useLogin } from '@/hooks/mutations/auth.mutations';
import { GoogleLoginButton } from '@/components/auth/google-login-button';
import { FloatingInput } from '@/components/ui/floating-input';

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const { socket } = useSocket();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated());
  const user = useAuthStore((state) => state.user);
  const loginMutation = useLogin();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      console.warn('[auth-debug] LoginPage: already authenticated → redirect');
      const destination =
        user?.role === 'admin'
          ? '/admin/dashboard'
          : user?.role === 'hr'
            ? '/hr/dashboard'
            : user?.role === 'user'
              ? '/dashboard'
              : '/login';
      router.replace(destination);
    }
  }, [isAuthenticated, router, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await loginMutation.mutateAsync({ email, password });

      if (response.user) {
        setAuth(response.token || '', response.user);
        socket?.connect();

        if (response.user.role === 'admin') {
          router.push('/admin/dashboard');
        } else if (response.user.role === 'hr') {
          router.push('/hr/dashboard');
        } else {
          router.push('/dashboard');
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-bg min-h-[100dvh] flex items-center justify-center px-4 lg:justify-start lg:px-0">
      <div className="w-full max-w-md rounded-2xl bg-white flex items-center px-8 py-10 lg:min-h-[100dvh] lg:rounded-none">
        <div className="w-full">
          <Image
            src="/logo/l-p.png"
            alt="Candiq"
            width={3903}
            height={3903}
            priority
            className="mx-auto mb-6 size-16 object-contain lg:hidden"
          />
          <h1 className="font-teko text-4xl font-semibold text-center mb-2 text-foreground">
            SIGN IN
          </h1>
          <p className="text-center text-paragraph mb-8">
            Welcome back! Sign in to continue
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <FloatingInput
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div>
              <FloatingInput
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <div className="mt-1 flex justify-end">
                <a href="/password" className="text-xs text-primary hover:underline">
                  Forgot password?
                </a>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loginMutation.isPending}
              className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary-dim transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-primary"
            >
              {loginMutation.isPending ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-paragraph">
            <span className="h-px flex-1 bg-border" />
            <span>or</span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <GoogleLoginButton />

          <p className="text-center mt-6 text-sm text-paragraph">
            Don&apos;t have an account?{' '}
            <a href="/register" className="font-medium text-primary hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>

      <div className="hidden flex-1 items-center justify-center px-12 lg:flex">
        <div className="w-full max-w-xl text-center">
          <Image
            src="/logo/l-t-bg-br.png"
            alt="Candiq"
            width={1440}
            height={752}
            priority
            className="mx-auto h-auto w-full max-w-[320px]"
          />
          <p className="mt-6 text-lg font-semibold text-foreground">
            AI-Powered ERP Recruitment System
          </p>
          <p className="mt-2 text-sm leading-6 text-paragraph">
            A smarter way to connect talent with opportunity.
            <br />
            Manage candidates, interviews, and hiring teams in one place.
          </p>
        </div>
      </div>
    </div>
  );
}
