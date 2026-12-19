'use client';

import { Suspense, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { LoaderCircle } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import PageBreadcrumb from '@/components/common/page-breadcrumb';
import { useCreateInterview } from '@/hooks/mutations/create-interview.mutation';
import { useZoomStatus } from '@/hooks/queries/zoom.queries';

const fieldClassName =
  'mt-1 w-full rounded-lg border border-border-default bg-surface-card px-3 py-2 text-text-primary placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

function ScheduleInterviewContent() {
  const { applicantId, jobId } = useParams<{
    applicantId: string;
    jobId: string;
  }>();
  const router = useRouter();
  const createInterview = useCreateInterview();
  const zoomStatus = useZoomStatus();
  const [scheduledAt, setScheduledAt] = useState('');
  const [duration, setDuration] = useState(30);
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationError('');

    // Interpret datetime-local as Asia/Karachi time, independent of the browser timezone.
    const scheduledDate = new Date(`${scheduledAt}:00+05:00`);
    if (!scheduledAt || Number.isNaN(scheduledDate.getTime())) {
      setValidationError('Choose a valid interview date and time.');
      return;
    }
    if (!Number.isFinite(duration) || duration < 1) {
      setValidationError('Duration must be at least 1 minute.');
      return;
    }

    createInterview.mutate(
      {
        applicantId,
        jobId,
        scheduledAt: scheduledDate.toISOString(),
        duration,
        timezone: 'Asia/Karachi',
        interview: {
          location: 'Google Meet',
          meetingLink: '',
          notes: notes.trim(),
        },
      },
      { onSuccess: () => router.push('/admin/interviews') },
    );
  };

  return (
    <div className="min-h-full px-8 py-8">
      <PageBreadcrumb
        items={[
          { label: 'Candidates', href: '/admin/candidates' },
          { label: 'Schedule interview' },
        ]}
      />

      <header className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">Schedule interview</h1>
      </header>

      <form
        onSubmit={handleSubmit}
        className="max-w-3xl space-y-5 rounded-xl border border-border-default bg-surface-card p-6"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium text-text-primary">
            Interview date and time
            <input
              type="datetime-local"
              required
              value={scheduledAt}
              onChange={(event) => setScheduledAt(event.target.value)}
              className={fieldClassName}
            />
          </label>
          <label className="text-sm font-medium text-text-primary">
            Duration (minutes)
            <input
              type="number"
              min={1}
              required
              value={duration}
              onChange={(event) => setDuration(Number(event.target.value))}
              placeholder="30"
              className={fieldClassName}
            />
          </label>
        </div>

        <label className="block text-sm font-medium text-text-primary">
          Notes
          <textarea
            rows={5}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Add interview notes"
            className={fieldClassName}
          />
        </label>

        {zoomStatus.isLoading ? (
          <p className="text-sm text-text-muted">Checking Zoom connection...</p>
        ) : !zoomStatus.data?.isConnected ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-surface-muted p-4">
            <p className="text-sm text-text-secondary">
              Connect your Zoom account before scheduling an interview.
            </p>
            <Link
              href="/settings"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-border-default bg-transparent px-3 text-sm font-medium text-text-primary hover:bg-surface-card"
            >
              <Image src="/images/icons/zoom.png" alt="" aria-hidden="true" width={18} height={18} />
              Connect your Zoom Account
            </Link>
          </div>
        ) : null}

        {(validationError || createInterview.isError) && (
          <p className="text-sm text-destructive" role="alert">
            {validationError || 'Could not schedule the interview. Please try again.'}
          </p>
        )}

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={
              createInterview.isPending ||
              zoomStatus.isLoading ||
              zoomStatus.data?.isConnected !== true
            }
          >
            {createInterview.isPending && (
              <LoaderCircle aria-hidden="true" className="animate-spin" />
            )}
            {createInterview.isPending ? 'Scheduling...' : 'Schedule interview'}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default function ScheduleInterviewPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-text-muted">Loading...</div>}>
      <ScheduleInterviewContent />
    </Suspense>
  );
}
