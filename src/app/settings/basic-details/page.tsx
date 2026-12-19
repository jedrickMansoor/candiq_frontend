'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Download, LoaderCircle, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUserCv, useUserProfile } from '@/hooks/queries/users.queries';
import { useUpdateUserCv, useUpdateUserProfile } from '@/hooks/mutations/users.mutations';
import { useAuthStore } from '@/stores/ui/authStore';
import PageBreadcrumb from '@/components/common/page-breadcrumb';
import { DatePicker } from '@/components/ui/date-picker';

export default function BasicDetailsPage() {
  const profileQuery = useUserProfile();
  const cvQuery = useUserCv();
  const updateProfile = useUpdateUserProfile();
  const updateCv = useUpdateUserCv();
  const role = useAuthStore((state) => state.user?.role);
  const dashboardHref =
    role === 'admin'
      ? '/admin/dashboard'
      : role === 'hr'
        ? '/hr/dashboard'
        : '/dashboard';
  const profile = profileQuery.data?.profile;
  const [fullName, setFullName] = useState('');
  const [summary, setSummary] = useState('');
  const [gender, setGender] = useState('');
  const [birthday, setBirthday] = useState('');
  const [address, setAddress] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName ?? '');
      setSummary(profile.summary ?? '');
      setGender(profile.gender ?? '');
      setBirthday(profile.birthday ? profile.birthday.slice(0, 10) : '');
      setAddress(profile.address ?? '');
    }
  }, [profile]);

  const handleProfileSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProfileSaved(false);
    updateProfile.mutate(
      {
        fullName: fullName.trim(),
        summary: summary.trim(),
        gender,
        birthday,
        address: address.trim(),
      },
      { onSuccess: () => setProfileSaved(true) },
    );
  };

  const handleCvSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (cvFile) updateCv.mutate(cvFile);
  };

  const cv = cvQuery.data?.cv ?? (
    typeof profile?.cv === 'object' && profile.cv ? profile.cv : null
  );

  return (
    <main className="min-h-[100dvh] bg-surface-muted p-5 sm:p-8">
      <div className="mx-auto w-full space-y-6 lg:w-3/5">
        <div>
          <div className="mb-5">
            <PageBreadcrumb
              items={[
                { label: 'Dashboard', href: dashboardHref },
                { label: 'Settings', href: '/settings' },
                { label: 'Basic Details' },
              ]}
            />
          </div>
          <h1 className="text-3xl font-bold text-text-primary">Basic Details</h1>
        </div>

        {(profileQuery.isLoading || cvQuery.isLoading) ? (
          <p className="text-sm text-text-muted">Loading your details...</p>
        ) : profileQuery.isError ? (
          <p className="text-sm text-destructive" role="alert">Could not load your profile details.</p>
        ) : (
          <>
            <form onSubmit={handleProfileSubmit} className="space-y-5 rounded-xl bg-surface-card p-6">
              <label className="block text-sm font-medium text-text-primary">
                Full Name
                <input
                  required
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
                />
              </label>
              <label className="block text-sm font-medium text-text-primary">
                Summary
                <textarea
                  rows={5}
                  value={summary}
                  onChange={(event) => setSummary(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
                />
              </label>
              <label className="block text-sm font-medium text-text-primary">
                Gender
                <select
                  value={gender}
                  onChange={(event) => setGender(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
                >
                  <option value="">Not provided</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
              </label>
              <label className="block text-sm font-medium text-text-primary">
                Birthday
                <DatePicker
                  id="birthday"
                  value={birthday}
                  onChange={setBirthday}
                  className="mt-2"
                  captionLayout="dropdown"
                />
              </label>
              <label className="block text-sm font-medium text-text-primary">
                Address
                <textarea
                  rows={3}
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-border-default bg-transparent px-3 py-2 text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
                />
              </label>
              {updateProfile.isError && <p className="text-sm text-destructive" role="alert">Could not save profile details.</p>}
              {profileSaved && <p className="text-sm text-pill-green-dark" role="status">Profile details saved.</p>}
              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={
                    updateProfile.isPending ||
                    (
                      fullName === (profile?.fullName ?? '') &&
                      summary === (profile?.summary ?? '') &&
                      gender === (profile?.gender ?? '') &&
                      birthday === (profile?.birthday?.slice(0, 10) ?? '') &&
                      address === (profile?.address ?? '')
                    )
                  }
                >
                  {updateProfile.isPending && <LoaderCircle aria-hidden="true" className="animate-spin" />}
                  Save details
                </Button>
              </div>
            </form>

            <form onSubmit={handleCvSubmit} className="space-y-4 rounded-xl bg-surface-card p-6">
              <h2 className="text-lg font-semibold text-text-primary">CV</h2>
              {cv?.url ? (
                <a href={cv.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                  <Download aria-hidden="true" className="size-4" />
                  {cv.originalName || 'View current CV'}
                </a>
              ) : (
                <p className="text-sm text-text-muted">No CV uploaded.</p>
              )}
              <label className="block text-sm font-medium text-text-primary">
                Upload a new CV
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(event) => setCvFile(event.target.files?.[0] ?? null)}
                  className="mt-2 block w-full rounded-lg border border-border-default bg-transparent p-2 text-sm text-text-secondary file:mr-3 file:rounded-md file:border-0 file:bg-surface-muted file:px-3 file:py-2 file:text-sm file:font-medium file:text-text-primary"
                />
              </label>
              {(cvQuery.isError || updateCv.isError) && <p className="text-sm text-destructive" role="alert">Could not load or update your CV.</p>}
              {updateCv.isSuccess && <p className="text-sm text-pill-green-dark" role="status">CV updated.</p>}
              <div className="flex justify-end">
                <Button type="submit" disabled={!cvFile || updateCv.isPending}>
                  {updateCv.isPending ? <LoaderCircle aria-hidden="true" className="animate-spin" /> : <Upload aria-hidden="true" />}
                  {updateCv.isPending ? 'Uploading...' : 'Update CV'}
                </Button>
              </div>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
