'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ReusableDialog } from '@/components/shared/reusable-dialog';
import { usePublishJobGoogleForm } from '@/hooks/mutations/google.mutations';
import { useGoogleStatus } from '@/hooks/queries/google.queries';
import type { GoogleFormDetails } from '@/types/google.types';

export default function GoogleFormPublisher({
  jobId,
  initialGoogleForm,
  open,
  onOpenChange,
  backHref,
}: {
  jobId: string;
  initialGoogleForm?: GoogleFormDetails | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  backHref: string;
}) {
  const router = useRouter();
  const googleStatus = useGoogleStatus();
  const publishGoogleForm = usePublishJobGoogleForm();
  const [confirmed, setConfirmed] = useState(false);
  const [publishedForm, setPublishedForm] = useState<GoogleFormDetails | null>(
    initialGoogleForm?.isPublished ? initialGoogleForm : null,
  );
  const [statusError, setStatusError] = useState('');

  const handlePublish = async () => {
    setStatusError('');
    const status = await googleStatus.refetch();

    if (!status.data) {
      setStatusError('Could not check your Google account. Please try again.');
      return;
    }

    if (!status.data.google.isConnected) {
      router.push('/settings');
      return;
    }

    publishGoogleForm.mutate(jobId, {
      onSuccess: (response) => setPublishedForm(response.googleForm),
    });
  };

  return (
    <ReusableDialog
      title="Publish to Google Forms"
      description="Create and publish an application form for this job."
      open={open}
      onOpenChange={onOpenChange}
      footer={
        <div className="flex w-full justify-between gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push(backHref)}
          >
            Back to jobs
          </Button>
          {!publishedForm?.isPublished && (
            <Button
              type="button"
              disabled={!confirmed || googleStatus.isFetching || publishGoogleForm.isPending}
              onClick={() => void handlePublish()}
            >
              {(googleStatus.isFetching || publishGoogleForm.isPending) && (
                <LoaderCircle aria-hidden="true" className="animate-spin" />
              )}
              {publishGoogleForm.isPending ? 'Publishing...' : 'Publish to Google Forms'}
            </Button>
          )}
        </div>
      }
    >
      {publishedForm?.isPublished ? (
        <div className="flex items-start gap-3">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 text-pill-green-dark" />
          <div>
            <h2 className="font-semibold text-text-primary">Google Form published</h2>
            <p className="mt-1 text-sm text-text-muted">Your application form is ready to share.</p>
            {publishedForm.formUrl && (
              <a
                href={publishedForm.formUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-sm font-medium text-primary hover:underline"
              >
                Open Google Form
              </a>
            )}
          </div>
        </div>
      ) : (
        <>
        <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <strong>Important:</strong> Find this form in your Google Forms account and add a CV field.
        </div>

        <label className="mt-4 flex items-start gap-3 text-sm text-text-primary">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(event) => setConfirmed(event.target.checked)}
            className="mt-0.5 size-4"
          />
          <span>I have read and understood the note above.</span>
        </label>

        {(statusError || publishGoogleForm.isError) && (
          <p className="mt-4 text-sm text-destructive" role="alert">
            {statusError || 'Could not publish the Google Form. Please try again.'}
          </p>
        )}

        </>
      )}
    </ReusableDialog>
  );
}
