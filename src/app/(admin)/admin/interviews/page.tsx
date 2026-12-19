'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, RotateCcw, Search } from 'lucide-react';
import { DataPagination } from '@/components/common/DataPagination';
import { SkeletonTable } from '@/components/common/skeleton-table';
import { NoDataIllustration } from '@/components/common/no-data-illustration';
import { Button } from '@/components/ui/button';
import Pill, { type PillTheme } from '@/components/pills/pill';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useUpdateInterviewStatus } from '@/hooks/mutations/interviews.mutations';
import { useInterviewCounts, useInterviews } from '@/hooks/queries/interviews.queries';
import { useJobs } from '@/hooks/queries/jobs.queries';
import type {
  Interview,
  InterviewStatus,
} from '@/types/interview.types';
import { formatDate } from '@/utils/date-utils';

const interviewStatuses: InterviewStatus[] = [
  'scheduled',
  'completed',
  'cancelled',
  'no_show',
];

const interviewStatusLabels: Record<InterviewStatus, string> = {
  scheduled: 'Scheduled',
  completed: 'Completed',
  cancelled: 'Cancelled',
  no_show: 'No Show',
};

const interviewStatusThemes: Record<InterviewStatus, PillTheme> = {
  scheduled: 'blue',
  completed: 'green',
  cancelled: 'red',
  no_show: 'gray',
};

function getApplicantName(interview: Interview) {
  const person =
    (typeof interview.applicantId === 'object' && interview.applicantId) ||
    (typeof interview.applicant === 'object' && interview.applicant) ||
    (typeof interview.candidate === 'object' && interview.candidate) ||
    null;

  return (
    interview.applicantName ??
    interview.candidateName ??
    person?.applicantName ??
    person?.profile?.fullName ??
    person?.fullName ??
    person?.name ??
    '—'
  );
}

function getJobTitle(interview: Interview) {
  const job =
    (typeof interview.jobId === 'object' && interview.jobId) ||
    (typeof interview.job === 'object' && interview.job) ||
    null;
  return job?.title ??
    (typeof interview.jobId === 'string' ? interview.jobId : null) ??
    (typeof interview.job === 'string' ? interview.job : null) ??
    '—';
}

function getInterviewDate(interview: Interview) {
  return (
    interview.interview?.scheduledAt ??
    interview.scheduledAt ??
    interview.scheduledDate ??
    interview.interviewDate ??
    interview.date ??
    interview.createdAt
  );
}

function getInterviewTime(interview: Interview) {
  const scheduledAt = getInterviewDate(interview);
  if (!scheduledAt) return interview.scheduledTime;

  const date = new Date(scheduledAt);
  if (Number.isNaN(date.getTime())) return interview.scheduledTime;

  return new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

export default function AdminInterviewsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [status, setStatus] = useState<InterviewStatus | ''>('');
  const [jobId, setJobId] = useState('');
  const limit = 8;
  const { data: jobsData, error: jobsQueryError } = useJobs(1, 100);
  const countsQuery = useInterviewCounts();

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setSearchQuery(search.trim());
      setPage(1);
    }, 600);
    return () => window.clearTimeout(timeout);
  }, [search]);

  const { data, isLoading, error } = useInterviews({
    page,
    limit,
    ...(jobId ? { jobId } : {}),
    ...(status ? { status } : {}),
    ...(searchQuery ? { search: searchQuery } : {}),
  });
  const updateStatus = useUpdateInterviewStatus();
  const interviews = data?.interviews ?? [];
  const pagination = data?.pagination;
  const filterControlClassName =
    'h-10 w-full rounded-lg border border-border-default bg-transparent px-3 text-sm text-text-primary outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30';

  const resetFilters = () => {
    setSearch('');
    setSearchQuery('');
    setStatus('');
    setJobId('');
    setPage(1);
  };

  return (
    <div className="min-h-full py-8">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-5 px-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Interviews</h1>
        </div>
        <div className="flex items-center gap-5">
          <div className="min-w-20 text-center">
            <p className="text-2xl font-semibold text-text-primary">
              {countsQuery.isLoading ? '—' : countsQuery.data?.today ?? 0}
            </p>
            <p className="text-sm text-text-muted">Today</p>
          </div>
          <span aria-hidden="true" className="h-10 w-px bg-border-default" />
          <div className="min-w-20 text-center">
            <p className="text-2xl font-semibold text-text-primary">
              {countsQuery.isLoading ? '—' : countsQuery.data?.tomorrow ?? 0}
            </p>
            <p className="text-sm text-text-muted">Tomorrow</p>
          </div>
        </div>
      </header>

      <div className="mb-4 grid gap-3 px-8 grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1.5fr)_repeat(2,minmax(0,1fr))_auto]">
        <label className="relative block min-w-0 max-md:col-start-1 max-md:row-start-1">
          <span className="sr-only">Search interviews by applicant name or email</span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-muted"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search applicant name or email"
            className={`${filterControlClassName} pl-9`}
          />
        </label>

        <label className="max-md:col-span-2 max-md:row-start-2">
          <span className="sr-only">Filter by interview status</span>
          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value as InterviewStatus | '');
              setPage(1);
            }}
            className={filterControlClassName}
          >
            <option value="">All statuses</option>
            {interviewStatuses.map((item) => (
              <option key={item} value={item}>
                {interviewStatusLabels[item]}
              </option>
            ))}
          </select>
        </label>

        <label className="max-md:col-span-2 max-md:row-start-3">
          <span className="sr-only">Filter by job</span>
          <select
            value={jobId}
            onChange={(event) => {
              setJobId(event.target.value);
              setPage(1);
            }}
            className={filterControlClassName}
          >
            <option value="">All jobs</option>
            {jobsData?.jobs.map((job) => (
              <option key={String(job._id)} value={String(job._id)}>
                {job.title}
              </option>
            ))}
          </select>
        </label>

        <Button
          type="button"
          className="h-10 bg-brand-secondary text-white hover:bg-brand-secondary/90 max-md:col-start-2 max-md:row-start-1"
          onClick={resetFilters}
        >
          <RotateCcw aria-hidden="true" className="text-white" />
          Reset
        </Button>
      </div>

      {jobsQueryError && (
        <p className="mx-8 mb-3 text-sm text-destructive" role="alert">
          Could not load job titles for filtering.
        </p>
      )}
      {updateStatus.isError && (
        <p className="mx-8 mb-3 text-sm text-destructive" role="alert">
          Could not update the interview status. Please try again.
        </p>
      )}

      <div className="px-8">
        <div className="w-full overflow-x-auto rounded-xl border border-border-default">
          {isLoading ? (
            <div className="p-4">
              <SkeletonTable
                rows={limit}
                columns={["flex-1", "flex-1", "w-28", "w-20", "w-32", "w-24"]}
              />
            </div>
          ) : error ? (
            <p className="p-6 text-center text-destructive" role="alert">
              Could not load interviews.
            </p>
          ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-surface-card">
                <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary">
                  Applicant
                </th>
                <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary max-[1024px]:hidden">
                  Job
                </th>
                <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary">
                  Interview date
                </th>
                <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary max-[1024px]:hidden">Time</th>
                <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary">Interview</th>
                <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary">Status</th>
              </tr>
            </thead>
            <tbody>
              {interviews.length === 0 ? (
                <tr>
                  <td colSpan={6} className="border-b border-border-default px-4 py-6 text-center text-text-muted">
                    <NoDataIllustration subtitle="No interviews found." />
                  </td>
                </tr>
              ) : (
                interviews.map((interview) => {
                  const isInactive =
                    interview.status === 'cancelled' || interview.status === 'no_show';
                  const rowTextClass = isInactive ? 'text-text-muted' : 'text-text-primary';

                  return (
                  <tr key={interview._id} className="bg-surface-card">
                    <td className={`border-b border-border-default px-4 py-3 ${rowTextClass} ${isInactive ? 'font-normal' : 'font-semibold'}`}>
                      {getApplicantName(interview)}
                    </td>
                    <td className={`border-b border-border-default px-4 py-3 max-[1024px]:hidden ${rowTextClass}`}>
                      {getJobTitle(interview)}
                    </td>
                    <td className={`border-b border-border-default px-4 py-3 ${rowTextClass}`}>
                      {formatDate(getInterviewDate(interview))}
                    </td>
                    <td className={`border-b border-border-default px-4 py-3 max-[1024px]:hidden ${rowTextClass}`}>
                      {getInterviewTime(interview) ?? '—'}
                    </td>
                    <td className="border-b border-border-default px-4 py-3">
                      {interview.status === 'cancelled' || interview.status === 'no_show' ? (
                        <Button type="button" variant="outline" disabled>
                          Details
                          <ArrowUpRight aria-hidden="true" />
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          nativeButton={false}
                          render={<Link href={`/interviews/${interview._id}`} />}
                          variant="outline"
                        >
                          Details
                          <ArrowUpRight aria-hidden="true" />
                        </Button>
                      )}
                    </td>
                    <td className="border-b border-border-default px-4 py-3">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              disabled={
                                updateStatus.isPending &&
                                updateStatus.variables?.id === interview._id
                              }
                              aria-label={`Change interview status for ${getApplicantName(interview)}`}
                            >
                              <Pill
                                text={interviewStatusLabels[interview.status]}
                                type="doted"
                                theme={interviewStatusThemes[interview.status]}
                              />
                            </Button>
                          }
                        />
                        <DropdownMenuContent align="start" className="w-56">
                          <DropdownMenuGroup>
                            <DropdownMenuLabel>Update status</DropdownMenuLabel>
                            {interviewStatuses.map((nextStatus) => (
                              <DropdownMenuItem
                                key={nextStatus}
                                disabled={
                                  interview.status === nextStatus ||
                                  updateStatus.isPending
                                }
                                variant={nextStatus === 'cancelled' ? 'destructive' : 'default'}
                                onClick={() =>
                                  updateStatus.mutate({
                                    id: interview._id,
                                    status: nextStatus,
                                  })
                                }
                              >
                                {interviewStatusLabels[nextStatus]}
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuGroup>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                  );
                })
              )}
            </tbody>
          </table>
          )}
        </div>
      </div>

      {pagination && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-8">
          <p className="text-sm text-text-secondary">
            Showing {(pagination.page - 1) * pagination.limit + 1}-
            {Math.min(pagination.page * pagination.limit, pagination.total)}
            {' '}interviews of {pagination.total} interviews
          </p>
          <DataPagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
