'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { LoaderCircle, Upload } from 'lucide-react';
import { Avatar } from '@/components/shared/avatar';
import { Button } from '@/components/ui/button';
import { useProfilePicture } from '@/hooks/queries/users.queries';
import { useUpdateProfilePicture } from '@/hooks/mutations/users.mutations';
import { useAuthStore } from '@/stores/ui/authStore';
import PageBreadcrumb from '@/components/common/page-breadcrumb';

export default function EditProfilePicturePage() {
  const user = useAuthStore((state) => state.user);
  const dashboardHref =
    user?.role === 'admin'
      ? '/admin/dashboard'
      : user?.role === 'hr'
        ? '/hr/dashboard'
        : '/dashboard';
  const pictureQuery = useProfilePicture();
  const updatePicture = useUpdateProfilePicture();
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (file) updatePicture.mutate(file);
  };

  const displayName = user?.profile?.fullName || 'User';
  const pictureUrl = previewUrl ?? pictureQuery.data?.profilePicture ?? user?.profile?.profilePicture;

  return (
    <main className="min-h-[100dvh] bg-surface-muted p-5 sm:p-8">
      <div className="mx-auto w-full lg:w-3/5">
        <div className="mb-5">
          <PageBreadcrumb
            items={[
              { label: 'Dashboard', href: dashboardHref },
              { label: 'Settings', href: '/settings' },
              { label: 'Profile Picture' },
            ]}
          />
        </div>
        <h1 className="mb-6 text-3xl font-bold text-text-primary">Edit Profile Picture</h1>

        <form onSubmit={handleSubmit} className="rounded-xl bg-surface-card p-6">
          <div className="flex flex-col items-center gap-5">
            <Avatar name={displayName} imageUrl={pictureUrl} size={128} themeColor="gray" />
            <label className="w-full max-w-sm text-sm font-medium text-text-primary">
              Choose a profile picture
              <input
                type="file"
                accept="image/*"
                onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                className="mt-2 block w-full rounded-lg border border-border-default bg-transparent p-2 text-sm text-text-secondary file:mr-3 file:rounded-md file:border-0 file:bg-surface-muted file:px-3 file:py-2 file:text-sm file:font-medium file:text-text-primary"
              />
            </label>
            {(pictureQuery.isError || updatePicture.isError) && (
              <p className="w-full text-sm text-destructive" role="alert">
                Could not load or update your profile picture. Please try again.
              </p>
            )}
            {updatePicture.isSuccess && (
              <p className="w-full text-sm text-pill-green-dark" role="status">Profile picture updated.</p>
            )}
            <div className="flex w-full max-w-sm justify-end">
              <Button type="submit" disabled={!file || updatePicture.isPending}>
                {updatePicture.isPending ? <LoaderCircle aria-hidden="true" className="animate-spin" /> : <Upload aria-hidden="true" />}
                {updatePicture.isPending ? 'Uploading...' : 'Save picture'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
