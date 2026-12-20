'use client';

import Link from 'next/link';
import {
  Cake,
  CalendarDays,
  CircleCheck,
  FileText,
  MapPin,
  Pencil,
  BriefcaseBusiness,
  StickyNote,
  UserRoundPen,
  VenusAndMars,
} from 'lucide-react';
import { Avatar } from '@/components/shared/avatar';
import PageBreadcrumb from '@/components/common/page-breadcrumb';
import Pill from '@/components/pills/pill';
import { useUserProfile } from '@/hooks/queries/users.queries';
import { useAuthStore } from '@/stores/ui/authStore';
import { formatDate } from '@/utils/date-utils';

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const dashboardHref =
    user?.role === 'admin'
      ? '/admin/dashboard'
      : user?.role === 'hr'
        ? '/hr/dashboard'
        : '/dashboard';
  const profileQuery = useUserProfile();
  const profile = profileQuery.data?.profile ?? user?.profile;
  const name = profile?.fullName || 'User';
  const cv = profile?.cv;
  const cvUrl = typeof cv === 'string' ? cv : cv?.url;
  const cvName = typeof cv === 'object' && cv ? cv.originalName : null;
  const gender = profile?.gender?.trim();
  const birthday = profile?.birthday;
  const address = profile?.address?.trim();
  const employment = user?.employment;
  const designation = employment?.designation?.trim();
  const employmentStatus = employment?.employmentStatus;
  const memberAt = employment?.createdAt || employment?.joiningDate || user?.createdAt;
  const statusLabel = employmentStatus
    ? employmentStatus
        .split('-')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ')
    : null;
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
            { label: 'Dashboard', href: dashboardHref },
            { label: 'Profile' },
          ]}
        />

        <section className="mt-6 rounded-xl bg-surface-card p-6 sm:p-8">
          <div className="flex flex-col items-center gap-4 text-center md:grid md:grid-cols-[auto_1fr] md:items-center md:gap-6 md:text-left">
            <div className="relative">
              <span className="inline-flex rounded-full ring-2 ring-primary ring-offset-2 ring-offset-surface-card">
                <Avatar
                  name={name}
                  imageUrl={profile?.profilePicture}
                  size={96}
                  themeColor="gray"
                />
              </span>
              <Link
                href="/settings/profile-picture"
                aria-label="Edit profile picture"
                className="absolute -right-1 -bottom-1 inline-flex size-8 items-center justify-center rounded-full border-2 border-primary bg-surface-card text-primary shadow-sm transition-transform hover:scale-105"
              >
                <Pencil aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="flex min-w-0 flex-col items-center md:items-start">
              <div className="order-1 flex flex-col items-center gap-2 md:flex-row md:flex-wrap md:justify-start">
                <h1 className="truncate text-2xl font-semibold text-text-primary">
                  {name}
                </h1>
                {designation && (
                  <Pill
                    text={designation}
                    type="icon"
                    theme="purple"
                    icon={
                      <BriefcaseBusiness
                        aria-hidden="true"
                        size={14}
                        className="shrink-0"
                      />
                    }
                  />
                )}
              </div>
              <div className="order-2 mt-3 flex flex-wrap items-center justify-center gap-2 text-sm md:order-3 md:justify-start">
                {statusLabel && (
                  <span className="inline-flex items-center gap-1.5 font-medium text-text-primary">
                    <CircleCheck aria-hidden="true" className="size-4 text-primary" />
                    {statusLabel}
                  </span>
                )}
                {statusLabel && memberAt && (
                  <span aria-hidden="true" className="text-text-muted">
                    |
                  </span>
                )}
                {memberAt && (
                  <span className="inline-flex items-center gap-1.5 text-text-muted">
                    <CalendarDays aria-hidden="true" className="size-4" />
                    Member at {formatDate(memberAt)}
                  </span>
                )}
              </div>
              <p className="order-3 mt-2 truncate text-sm text-text-secondary md:order-2">
                {user?.email ?? 'Email not provided'}
              </p>
            </div>
          </div>

        </section>

        <section className="mt-6 overflow-hidden rounded-xl bg-surface-card">
          <div className="flex items-center justify-between gap-4 border-b border-border-default px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <UserRoundPen aria-hidden="true" className="size-5" />
              </span>
              <h2 className="text-lg font-semibold text-text-primary">
                Personal Information
              </h2>
            </div>
            <Link
              href="/settings/basic-details"
              className="inline-flex items-center gap-2 rounded-lg border border-border-default px-3 py-2 text-sm font-medium text-text-primary transition-colors hover:border-primary hover:text-primary"
            >
              <Pencil aria-hidden="true" className="size-4" />
              Edit
            </Link>
          </div>

          <dl className="divide-y divide-border-default px-6">
            <div className="grid grid-cols-[auto_1fr] gap-4 py-5">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-surface-muted text-primary">
                <StickyNote aria-hidden="true" className="size-5" />
              </span>
              <div>
                <dt className="text-sm font-medium text-text-secondary">Summary</dt>
                <dd className="mt-1 whitespace-pre-wrap text-sm leading-6 text-text-primary">
                  {profile?.summary?.trim() || 'Not provided'}
                </dd>
              </div>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-4 py-5">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-surface-muted text-primary">
                <VenusAndMars aria-hidden="true" className="size-5" />
              </span>
              <div>
                <dt className="text-sm font-medium text-text-secondary">Gender</dt>
                <dd className="mt-1 text-sm text-text-primary">{displayGender}</dd>
              </div>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-4 py-5">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-surface-muted text-primary">
                <Cake aria-hidden="true" className="size-5" />
              </span>
              <div>
                <dt className="text-sm font-medium text-text-secondary">Birthday</dt>
                <dd className="mt-1 text-sm text-text-primary">{displayBirthday}</dd>
              </div>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-4 py-5">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-surface-muted text-primary">
                <MapPin aria-hidden="true" className="size-5" />
              </span>
              <div>
                <dt className="text-sm font-medium text-text-secondary">Address</dt>
                <dd className="mt-1 whitespace-pre-wrap text-sm leading-6 text-text-primary">
                  {address || 'Not provided'}
                </dd>
              </div>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-4 py-5">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-surface-muted text-primary">
                <FileText aria-hidden="true" className="size-5" />
              </span>
              <div>
                <dt className="text-sm font-medium text-text-secondary">CV</dt>
                <dd className="mt-1">
                  {cvUrl ? (
                    <a
                      href={cvUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                    >
                      {cvName || 'View CV'}
                    </a>
                  ) : (
                    <span className="text-sm text-text-muted">Not provided</span>
                  )}
                </dd>
              </div>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}
