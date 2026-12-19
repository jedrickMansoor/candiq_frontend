'use client';

import { FileText } from 'lucide-react';
import { Avatar } from '@/components/shared/avatar';
import PageBreadcrumb from '@/components/common/page-breadcrumb';
import { useUserProfile } from '@/hooks/queries/users.queries';
import { useAuthStore } from '@/stores/ui/authStore';

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const profileQuery = useUserProfile();
  const profile = profileQuery.data?.profile ?? user?.profile;
  const name = profile?.fullName || 'User';
  const cv = profile?.cv;
  const cvUrl = typeof cv === 'string' ? cv : cv?.url;
  const cvName = typeof cv === 'object' && cv ? cv.originalName : null;
  const gender = profile?.gender?.trim();
  const birthday = profile?.birthday;
  const address = profile?.address?.trim();
  const displayGender = gender
    ? gender
        .split('-')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ')
    : 'Not provided';
  const displayBirthday = birthday
    ? new Intl.DateTimeFormat('en', { dateStyle: 'long' }).format(
        new Date(`${birthday.slice(0, 10)}T00:00:00`),
      )
    : 'Not provided';

  return (
    <main className="min-h-[100dvh] bg-surface-muted p-5 sm:p-8">
      <div className="mx-auto w-full lg:w-3/5">
        <PageBreadcrumb
          items={[
            { label: 'Dashboard', href: '/admin/dashboard' },
            { label: 'Profile' },
          ]}
        />

        <section className="flex flex-col items-center rounded-xl bg-surface-card p-8 text-center">
          <Avatar
            name={name}
            imageUrl={profile?.profilePicture}
            size={112}
            themeColor="gray"
          />
          <h1 className="mt-5 text-2xl font-semibold text-text-primary">{name}</h1>
          <p className="mt-2 text-sm text-text-secondary">{user?.email ?? 'Email not provided'}</p>

          <dl className="mt-8 grid w-full gap-5 border-t border-border-default pt-6 text-left">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-text-muted">Summary</dt>
              <dd className="mt-1 whitespace-pre-wrap text-sm leading-6 text-text-primary">
                {profile?.summary?.trim() || 'Not provided'}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-text-muted">Gender</dt>
              <dd className="mt-1 text-sm text-text-primary">{displayGender}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-text-muted">Birthday</dt>
              <dd className="mt-1 text-sm text-text-primary">{displayBirthday}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-text-muted">Address</dt>
              <dd className="mt-1 whitespace-pre-wrap text-sm leading-6 text-text-primary">
                {address || 'Not provided'}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-text-muted">CV</dt>
              <dd className="mt-1">
                {cvUrl ? (
                  <a href={cvUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                    <FileText aria-hidden="true" className="size-4" />
                    {cvName || 'View CV'}
                  </a>
                ) : (
                  <span className="text-sm text-text-muted">Not provided</span>
                )}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}
