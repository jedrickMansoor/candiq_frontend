'use client';

import { useState } from 'react';
import { useZoomAuthorizationUrl, useZoomStatus } from '@/hooks/queries/zoom.queries';
import { useGoogleAuthorizationUrl, useGoogleStatus } from '@/hooks/queries/google.queries';
import { useDisconnectGoogle } from '@/hooks/mutations/google.mutations';
import { useDisconnectZoom } from '@/hooks/mutations/zoom.mutations';
import { Button } from '@/components/ui/button';
import { IntegrationCard } from '@/components/ui/integration-card';
import Link from 'next/link';
import { ChevronRight, ImagePlus, KeyRound, LoaderCircle, ShieldCheck, SlidersHorizontal, UserCog, UserRoundPen } from 'lucide-react';
import { useAuthStore } from '@/stores/ui/authStore';
import PageBreadcrumb from '@/components/common/page-breadcrumb';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function AdminSettingsPage() {
  const role = useAuthStore((state) => state.user?.role);
  const zoomStatus = useZoomStatus();
  const authorizationQuery = useZoomAuthorizationUrl();
  const authorizationUrl = authorizationQuery.data?.authorizationUrl;
  const googleStatus = useGoogleStatus();
  const googleAuthorizationQuery = useGoogleAuthorizationUrl();
  const googleAuthorizationUrl = googleAuthorizationQuery.data?.authorizationUrl;
  const isGoogleConnected = googleStatus.data?.google.isConnected ?? false;
  const disconnectGoogle = useDisconnectGoogle();
  const disconnectZoom = useDisconnectZoom();
  const [zoomDialogOpen, setZoomDialogOpen] = useState(false);
  const [zoomDialogLoading, setZoomDialogLoading] = useState(false);

  const dashboardHref =
    role === 'admin'
      ? '/admin/dashboard'
      : role === 'hr'
        ? '/hr/dashboard'
        : '/dashboard';

  const handleZoomAction = async () => {
    setZoomDialogOpen(true);
    setZoomDialogLoading(true);
    try {
      await authorizationQuery.refetch();
    } finally {
      setZoomDialogLoading(false);
    }
  };

  const handleGoogleAction = async () => {
    if (googleAuthorizationUrl) {
      window.location.assign(googleAuthorizationUrl);
      return;
    }

    await googleAuthorizationQuery.refetch();
  };

  return (
    <main className="min-h-[100dvh] bg-surface-muted p-5 sm:p-8">
      <div className="mx-auto w-full lg:w-3/5">
        <div className="mb-5">
          <PageBreadcrumb
            items={[
              { label: 'Dashboard', href: dashboardHref },
              { label: 'Settings' },
            ]}
          />
        </div>
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
        </header>

        <section className="mt-8">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-text-muted">Profile</h2>
          <div className="overflow-hidden rounded-xl bg-surface-card">
            <Link href="/settings/profile-picture" className="group flex items-center gap-3 border-b border-border-default px-5 py-4 text-text-primary hover:text-primary">
              <ImagePlus aria-hidden="true" className="size-5 text-text-secondary group-hover:text-primary" />
              <span className="flex-1 font-medium">Edit Profile Picture</span>
              <ChevronRight aria-hidden="true" className="size-4 text-text-muted group-hover:text-primary" />
            </Link>
            <Link href="/settings/basic-details" className="group flex items-center gap-3 border-b border-border-default px-5 py-4 text-text-primary hover:text-primary">
              <UserRoundPen aria-hidden="true" className="size-5 text-text-secondary group-hover:text-primary" />
              <span className="flex-1 font-medium">Basic Details</span>
              <ChevronRight aria-hidden="true" className="size-4 text-text-muted group-hover:text-primary" />
            </Link>
            <Link href="/settings/change-password" className="group flex items-center gap-3 px-5 py-4 text-text-primary hover:text-primary">
              <KeyRound aria-hidden="true" className="size-5 text-text-secondary group-hover:text-primary" />
              <span className="flex-1 font-medium">Change Password</span>
              <ChevronRight aria-hidden="true" className="size-4 text-text-muted group-hover:text-primary" />
            </Link>
          </div>
        </section>

        {role === 'admin' && (
        <section className="mt-8">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-text-muted">Role &amp; Permissions</h2>
          <div className="overflow-hidden rounded-xl bg-surface-card">
            <Link href="/not-available?feature=Define%20roles" className="group flex items-center gap-3 border-b border-border-default px-5 py-4 text-text-primary hover:text-primary">
              <ShieldCheck aria-hidden="true" className="size-5 text-text-secondary group-hover:text-primary" />
              <span className="flex-1 font-medium">Define roles</span>
              <ChevronRight aria-hidden="true" className="size-4 text-text-muted group-hover:text-primary" />
            </Link>
            <Link href="/not-available?feature=User%20permissions" className="group flex items-center gap-3 border-b border-border-default px-5 py-4 text-text-primary hover:text-primary">
              <UserCog aria-hidden="true" className="size-5 text-text-secondary group-hover:text-primary" />
              <span className="flex-1 font-medium">User permissions</span>
              <ChevronRight aria-hidden="true" className="size-4 text-text-muted group-hover:text-primary" />
            </Link>
            <Link href="/not-available?feature=Permission%20management" className="group flex items-center gap-3 px-5 py-4 text-text-primary hover:text-primary">
              <SlidersHorizontal aria-hidden="true" className="size-5 text-text-secondary group-hover:text-primary" />
              <span className="flex-1 font-medium">Permission management</span>
              <ChevronRight aria-hidden="true" className="size-4 text-text-muted group-hover:text-primary" />
            </Link>
          </div>
        </section>
        )}

        <section className="mt-8">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-text-muted">Integrations</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <IntegrationCard
              icon="/images/icons/zoom.png"
              title="Zoom"
              loading={zoomStatus.isLoading}
              action={
                zoomStatus.data?.isConnected ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => disconnectZoom.mutate()}
                    disabled={disconnectZoom.isPending}
                  >
                    {disconnectZoom.isPending ? 'Disconnecting...' : 'Disconnect'}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={() => void handleZoomAction()}
                    disabled={authorizationQuery.isFetching || zoomStatus.isLoading}
                  >
                    {authorizationQuery.isFetching ? 'Connecting...' : 'Connect'}
                  </Button>
                )
              }
            />

            <IntegrationCard
              icon="/images/icons/drive.png"
              title="Google Drive"
              loading={googleStatus.isLoading}
              action={
                isGoogleConnected ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => disconnectGoogle.mutate()}
                    disabled={disconnectGoogle.isPending}
                  >
                    {disconnectGoogle.isPending ? 'Disconnecting...' : 'Disconnect'}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={() => void handleGoogleAction()}
                    disabled={googleAuthorizationQuery.isFetching || googleStatus.isLoading}
                  >
                    {googleAuthorizationQuery.isFetching ? 'Connecting...' : 'Connect'}
                  </Button>
                )
              }
            />

            <IntegrationCard
              icon="/images/icons/forms.png"
              title="Google Forms"
              loading={googleStatus.isLoading}
              action={
                isGoogleConnected ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => disconnectGoogle.mutate()}
                    disabled={disconnectGoogle.isPending}
                  >
                    {disconnectGoogle.isPending ? 'Disconnecting...' : 'Disconnect'}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={() => void handleGoogleAction()}
                    disabled={googleAuthorizationQuery.isFetching || googleStatus.isLoading}
                  >
                    {googleAuthorizationQuery.isFetching ? 'Connecting...' : 'Connect'}
                  </Button>
                )
              }
            />
          </div>
        </section>
      </div>

      <Dialog open={zoomDialogOpen} onOpenChange={setZoomDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Connect Zoom</DialogTitle>
            {zoomDialogLoading ? (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                <span>Preparing your Zoom authorization...</span>
              </div>
            ) : (
              <DialogDescription>
                {authorizationQuery.isError
                  ? 'Could not prepare Zoom authorization. Please try again.'
                  : 'Zoom authorization is ready. Continue to Zoom to connect your account.'}
              </DialogDescription>
            )}
          </DialogHeader>
          {!zoomDialogLoading && authorizationUrl && !authorizationQuery.isError && (
            <DialogFooter>
              <Button
                type="button"
                onClick={() => window.location.assign(authorizationUrl)}
              >
                Visit Zoom
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
