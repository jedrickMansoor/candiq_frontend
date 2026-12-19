'use client';

import { Suspense } from 'react';
import { useParams } from 'next/navigation';
import { LoaderCircle, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Pill, { type PillTheme } from '@/components/pills/pill';
import PageBreadcrumb from '@/components/common/page-breadcrumb';
import { useInterviewById, useInterviewStartUrl } from '@/hooks/queries/interviews.queries';
import type { Interview, InterviewStatus } from '@/types/interview.types';

const statusLabels: Record<InterviewStatus, string> = {
  scheduled: 'Scheduled',
  completed: 'Completed',
  cancelled: 'Cancelled',
  no_show: 'No Show',
};

const statusThemes: Record<InterviewStatus, PillTheme> = {
  scheduled: 'blue',
  completed: 'green',
  cancelled: 'red',
  no_show: 'gray',
};

function getApplicant(interview: Interview) {
  return typeof interview.applicantId === 'object' && interview.applicantId
    ? interview.applicantId
    : null;
}

function getJobTitle(interview: Interview) {
  return typeof interview.jobId === 'object' && interview.jobId
    ? interview.jobId.title ?? 'Not provided'
    : typeof interview.jobId === 'string'
      ? interview.jobId
      : 'Not provided';
}

function formatScheduledAt(interview: Interview) {
  const value = interview.interview?.scheduledAt ?? interview.scheduledAt;
  if (!value) return 'Not provided';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Not provided';

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: interview.zoomMeeting?.timezone ?? interview.timezone ?? 'Asia/Karachi',
  }).format(date);
}

function InterviewDetailsContent() {
  const { id } = useParams<{ id: string }>();
  const interviewQuery = useInterviewById(id);
  const startUrlQuery = useInterviewStartUrl(id);
  const interview = interviewQuery.data?.interview;
  const applicant = interview ? getApplicant(interview) : null;

  const startMeeting = async () => {
    const result = await startUrlQuery.refetch();
    if (result.data?.startUrl) window.location.assign(result.data.startUrl);
  };

  if (interviewQuery.isLoading) {
    return (
      <main className="min-h-[100dvh] bg-surface-muted p-5 sm:p-8">
        <div className="mx-auto w-full text-sm text-text-muted lg:w-3/5">Loading interview...</div>
      </main>
    );
  }

  if (interviewQuery.isError || !interview) {
    return (
      <main className="min-h-[100dvh] p-8">
        <div className="mx-auto w-full lg:w-3/5">
          <PageBreadcrumb
            items={[
              { label: 'Interviews', href: '/admin/interviews' },
              { label: 'Interview details' },
            ]}
          />
          <p className="text-sm text-destructive" role="alert">Could not load interview details.</p>
        </div>
      </main>
    );
  }

  const detailRows = [
    { label: 'Applicant', value: applicant?.applicantName ?? applicant?.fullName ?? applicant?.name ?? 'Not provided' },
    { label: 'Email', value: applicant?.email ?? 'Not provided' },
    { label: 'Job', value: getJobTitle(interview) },
    { label: 'Date and time', value: formatScheduledAt(interview) },
    { label: 'Duration', value: interview.duration ? `${interview.duration} minutes` : 'Not provided' },
    { label: 'Timezone', value: interview.zoomMeeting?.timezone ?? interview.timezone ?? 'Not provided' },
    { label: 'Location', value: interview.interview?.location ?? 'Not provided' },
    { label: 'Meeting link', value: interview.zoomMeeting?.joinUrl ?? interview.interview?.meetingLink ?? 'Not provided' },
    { label: 'Notes', value: interview.interview?.notes ?? 'Not provided' },
  ];

  return (
    <main className="min-h-[100dvh] bg-surface-muted p-5 sm:p-8">
      <div className="mx-auto w-full lg:w-3/5">
        <PageBreadcrumb
          items={[
            { label: 'Interviews', href: '/admin/interviews' },
            { label: 'Interview details' },
          ]}
        />

        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Interview details</h1>
        </div>
        <Pill text={statusLabels[interview.status]} type="doted" theme={statusThemes[interview.status]} />
        </header>

      <section className="w-full rounded-xl bg-surface-card p-5 sm:p-6">
        <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {detailRows.map(({ label, value }) => (
            <div key={label} className={label === 'Notes' ? 'sm:col-span-2' : ''}>
              <dt className="text-xs font-medium uppercase tracking-wide text-text-muted">{label}</dt>
              <dd className="mt-1 break-words text-sm text-text-primary">
                {label === 'Meeting link' && value !== 'Not provided' ? (
                  <a href={value} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-2">
                    {value}
                  </a>
                ) : value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex justify-end">
          <Button
            type="button"
            onClick={() => void startMeeting()}
            disabled={interview.status !== 'scheduled' || startUrlQuery.isFetching}
            className="bg-primary text-primary-foreground hover:bg-primary/80"
          >
            {startUrlQuery.isFetching ? (
              <LoaderCircle aria-hidden="true" className="animate-spin" />
            ) : (
              <Video aria-hidden="true" />
            )}
            {startUrlQuery.isFetching ? 'Starting...' : 'Start meeting'}
          </Button>
        </div>

        {startUrlQuery.isError && (
          <p className="mt-3 text-right text-sm text-destructive" role="alert">
            Could not retrieve the Zoom start URL. Please try again.
          </p>
        )}
      </section>
      </div>
    </main>
  );
}

export default function InterviewDetailsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-[100dvh] bg-surface-muted p-5 sm:p-8">
          <div className="mx-auto w-full text-sm text-text-muted lg:w-3/5">
            Loading interview...
          </div>
        </main>
      }
    >
      <InterviewDetailsContent />
    </Suspense>
  );
}
