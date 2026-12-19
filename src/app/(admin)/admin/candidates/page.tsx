'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ChevronDown, ChevronUp, RotateCcw, Search } from 'lucide-react';
import { DataPagination } from '@/components/common/DataPagination';
import { SkeletonTable } from '@/components/common/skeleton-table';
import { Avatar } from '@/components/shared/avatar';
import Pill from '@/components/pills/pill';
import {
  ApplicantDetailsCard,
  applicantStatuses,
  applicantStatusLabels,
  applicantStatusThemes,
  canChangeStatus,
} from '@/components/admin/applicant-details-card';
import { Button } from '@/components/ui/button';
import { DonutIndicator } from '@/components/ui/donut-indicator';
import { ReusableDialog } from '@/components/shared/reusable-dialog';
import { NoDataIllustration } from '@/components/common/no-data-illustration';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useUpdateApplicantStatus } from '@/hooks/mutations/applicants.mutations';
import { useApplicantById, useApplicants } from '@/hooks/queries/applicants.queries';
import { useJobs } from '@/hooks/queries/jobs.queries';
import type { Applicant, ApplicantSort, ApplicantStatus } from '@/types/applicant.types';
import { formatDate, formatDateAndTime } from '@/utils/date-utils';

function getCandidateName(candidate: Applicant) {
  const profile =
    typeof candidate.applicant === 'object' && candidate.applicant?.profile
      ? candidate.applicant.profile
      : undefined;

  return candidate.applicantName ?? candidate.ApplicantName ?? profile?.fullName ?? '—';
}

function AdminCandidatesContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const applicantIdParam = searchParams.get('applicantId');
  const [page, setPage] = useState(1);
  const [selectedApplicantId, setSelectedApplicantId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [status, setStatus] = useState<ApplicantStatus | ''>('');
  const [jobId, setJobId] = useState('');
  const [sort, setSort] = useState<ApplicantSort | ''>('');
  const limit = 6;
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setSearchQuery(search.trim());
      setPage(1);
    }, 600);
    return () => window.clearTimeout(timeout);
  }, [search]);
  const { data, isLoading, error } = useApplicants({
    page,
    limit,
    ...(searchQuery ? { search: searchQuery } : {}),
    ...(status ? { status } : {}),
    ...(jobId ? { jobId } : {}),
    ...(sort ? { sort } : {}),
  });
  const { data: jobsData } = useJobs(1, 100);
  const updateStatus = useUpdateApplicantStatus();
  const applicants = data?.applicants ?? [];
  const activeApplicantId = selectedApplicantId ?? applicantIdParam;
  const applicantInList =
    applicants.find((applicant) => applicant._id === activeApplicantId) ?? null;
  const { data: queriedApplicant } = useApplicantById(
    applicantIdParam && !applicantInList ? applicantIdParam : null,
  );
  const selectedApplicant = applicantInList ?? queriedApplicant ?? null;
  const selectApplicant = (id: string | null) => {
    setSelectedApplicantId(id);
    if (applicantIdParam) {
      router.replace(pathname, { scroll: false });
    }
  };
  const pagination = data?.pagination;
  const handlePageChange = (newPage: number) => setPage(newPage);
  const resetFilters = () => {
    setSearch('');
    setSearchQuery('');
    setStatus('');
    setJobId('');
    setSort('');
    setPage(1);
    setSelectedApplicantId(null);
  };
  const filterControlClassName =
    'h-10 w-full rounded-lg border border-border-default bg-transparent px-3 text-sm text-text-primary outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30';

  return (
    <div className="min-h-full py-8">
      <header className="mb-6 px-8">
        <h1 className="text-3xl font-bold text-foreground">Candidates</h1>
      </header>

      <>
          <div className="mb-4 grid gap-3 px-8 sm:grid-cols-2 xl:grid-cols-[minmax(240px,1.6fr)_repeat(3,minmax(150px,1fr))_auto]">
            <label className="relative block">
              <span className="sr-only">Search candidates</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-muted"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setSelectedApplicantId(null);
                }}
                placeholder="Search candidates"
                className={`${filterControlClassName} pl-9`}
              />
            </label>

            <label>
              <span className="sr-only">Filter by status</span>
              <select
                value={status}
                onChange={(event) => {
                  setStatus(event.target.value as ApplicantStatus | '');
                  setPage(1);
                  setSelectedApplicantId(null);
                }}
                className={filterControlClassName}
              >
                <option value="">All statuses</option>
                {applicantStatuses.map((item) => (
                  <option key={item} value={item}>
                    {applicantStatusLabels[item]}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span className="sr-only">Filter by job</span>
              <select
                value={jobId}
                onChange={(event) => {
                  setJobId(event.target.value);
                  setPage(1);
                  setSelectedApplicantId(null);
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

            <label>
              <span className="sr-only">Sort candidates</span>
              <select
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value as ApplicantSort | '');
                  setPage(1);
                  setSelectedApplicantId(null);
                }}
                className={filterControlClassName}
              >
                <option value="">Sort by</option>
                <option value="createdAt">Applied date</option>
                <option value="score">Score</option>
              </select>
            </label>

            <Button
              type="button"
              variant="outline"
              className="h-10 border-transparent bg-brand-secondary text-white hover:bg-brand-secondary/90"
              onClick={resetFilters}
            >
              <RotateCcw aria-hidden="true" />
              Reset
            </Button>
          </div>
          <div className="px-8">
            <div className="w-full overflow-x-auto rounded-xl border border-border-default">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-surface-card">
                    <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary">
                      Applicant
                    </th>
                    <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary max-[1024px]:hidden">
                      Job
                    </th>
                    <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary max-[768px]:hidden">
                      Status
                    </th>
                    <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary max-[768px]:hidden">
                      Score
                    </th>
                    <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary max-[1440px]:hidden">
                      Applied
                    </th>
                    <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary max-[1440px]:hidden">
                      Interview
                    </th>
                    <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary">
                      View
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-4">
                        <SkeletonTable
                          rows={limit}
                          columns={[
                            {
                              width: 'flex-1',
                              avatar: true,
                              avatarClassName: 'size-10',
                              nameClassName: 'h-3.5 w-32',
                              subClassName: 'h-3 w-24',
                            },
                            'flex-1',
                            'w-28',
                            'w-20',
                            'w-28',
                            'w-32',
                            'w-12',
                          ]}
                        />
                      </td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan={7} className="px-3 py-6 text-center text-destructive" role="alert">
                        Error loading candidates
                      </td>
                    </tr>
                  ) : applicants.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="border-b border-border-default px-3 py-6 text-center text-text-muted"
                      >
                        <NoDataIllustration subtitle="No candidates found" />
                      </td>
                    </tr>
                  ) : (
                    applicants.map((candidate) => (
                        <tr
                          key={candidate._id}
                          tabIndex={0}
                          aria-selected={selectedApplicant?._id === candidate._id}
                          onClick={() => selectApplicant(candidate._id)}
                          onKeyDown={(event) => {
                            if (
                              event.target === event.currentTarget &&
                              (event.key === 'Enter' || event.key === ' ')
                            ) {
                              event.preventDefault();
                              selectApplicant(candidate._id);
                            }
                          }}
                          className={`cursor-pointer text-text-primary transition-colors duration-200 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-primary ${selectedApplicant?._id === candidate._id ? 'bg-surface-subtle' : 'bg-surface-card'}`}
                        >
                          <td className="border-b border-border-default px-4 py-3">
                            <div className="flex items-center gap-3">
                              <Avatar
                                name={getCandidateName(candidate)}
                                imageUrl={
                                  typeof candidate.applicant === 'object' && candidate.applicant?.profile
                                    ? candidate.applicant.profile.profilePicture
                                    : undefined
                                }
                                size={40}
                                themeColor="gray"
                              />
                              <div className="min-w-0">
                                <p className="truncate font-medium">
                                  {getCandidateName(candidate)}
                                </p>
                                <p className="mt-0.5 truncate text-xs text-text-muted">
                                  {candidate.email ?? (typeof candidate.applicant === 'object' ? candidate.applicant?.email : undefined) ?? '—'}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="border-b border-border-default px-4 py-3 max-[1024px]:hidden">
                            {candidate.job.title}
                          </td>
                          <td
                            className="border-b border-border-default px-4 py-3 max-[768px]:hidden"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <DropdownMenu>
                              <DropdownMenuTrigger
                                render={
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    disabled={
                                      updateStatus.isPending &&
                                      updateStatus.variables?.id === candidate._id
                                    }
                                    aria-label={`Change status for ${getCandidateName(candidate)}`}
                                  >
                                    <Pill
                                      text={applicantStatusLabels[candidate.status]}
                                      type="doted"
                                      theme={applicantStatusThemes[candidate.status]}
                                    />
                                  </Button>
                                }
                              />
                              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Change status</DropdownMenuLabel>
                  {applicantStatuses.map((status) => (
                    <DropdownMenuItem
                      key={status}
                      disabled={
                        updateStatus.isPending ||
                        !canChangeStatus(candidate.status, status)
                      }
                      variant={status === 'rejected' ? 'destructive' : 'default'}
                      onClick={() =>
                        updateStatus.mutate({
                          id: candidate._id,
                          status,
                        })
                      }
                    >
                      {applicantStatusLabels[status]}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                          <td className="border-b border-border-default px-4 py-3 max-[768px]:hidden">
                            {(() => {
                              const score = candidate.score ?? candidate.matching?.score;

                              return (
                                <div className="flex items-center gap-3 max-[425px]:flex-col max-[425px]:items-start max-[425px]:gap-1">
                                  <span>{score ?? '—'}</span>
                                  <DonutIndicator
                                    value={score ?? null}
                                    strokeWidth={3}
                                    size={24}
                                    ariaLabel={score == null ? 'No score' : `Score ${score} out of 100`}
                                  />
                                </div>
                              );
                            })()}
                          </td>
                          <td className="border-b border-border-default px-4 py-3 max-[1440px]:hidden">
                            {formatDateAndTime(candidate.createdAt)}
                          </td>
                          <td
                            className="border-b border-border-default px-4 py-3 max-[1440px]:hidden"
                            onClick={(event) => event.stopPropagation()}
                          >
                            {candidate.status === 'shortlisted' ? (
                              <Link
                                href={`/admin/interviews/schedule/${candidate._id}/${candidate.job._id}`}
                                onClick={(event) => event.stopPropagation()}
                                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                              >
                                Schedule interview
                              </Link>
                            ) : (
                              <Button type="button" variant="outline" size="sm" disabled>
                                Schedule interview
                              </Button>
                            )}
                          </td>
                        <td className="border-b border-border-default px-4 py-3">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label={
                              selectedApplicant?._id === candidate._id
                                ? `Hide ${getCandidateName(candidate)} details`
                                : `View ${getCandidateName(candidate)} details`
                            }
                            aria-expanded={selectedApplicant?._id === candidate._id}
                            onClick={(event) => {
                              event.stopPropagation();
                              selectApplicant(
                                selectedApplicant?._id === candidate._id ? null : candidate._id,
                              );
                            }}
                          >
                            {selectedApplicant?._id === candidate._id ? (
                              <ChevronUp aria-hidden="true" />
                            ) : (
                              <ChevronDown aria-hidden="true" />
                            )}
                          </Button>
                        </td>
                        </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {selectedApplicant && (
            <ReusableDialog
              open
              onOpenChange={(open) => {
                if (!open) selectApplicant(null);
              }}
              title={`Application for ${selectedApplicant.job.title} - ${formatDate(selectedApplicant.createdAt)}`}
              className="h-[85vh] w-full max-w-6xl overflow-y-auto bg-white"
              showCloseButton={false}
              footer={null}
            >
              <ApplicantDetailsCard
                applicant={selectedApplicant}
                scheduleBasePath="/admin"
                statusPending={updateStatus.isPending}
                onClose={() => selectApplicant(null)}
                onStatusChange={(status) =>
                  updateStatus.mutate({
                    id: selectedApplicant._id,
                    status,
                  })
                }
              />
            </ReusableDialog>
          )}

          {updateStatus.isError && (
            <p className="mx-8 mt-4 text-sm text-destructive" role="alert">
              Could not update the applicant status. Please try again.
            </p>
          )}

          {pagination && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-8">
              <p className="text-sm text-text-secondary">
                Showing {(pagination.page - 1) * pagination.limit + 1}-
                {Math.min(pagination.page * pagination.limit, pagination.total)} candidates of {pagination.total} candidates
              </p>
              <DataPagination
                currentPage={pagination.page}
                totalPages={pagination.totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
      </>
    </div>
  );
}

export default function AdminCandidatesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-full py-8 px-8 text-sm text-text-muted">
          Loading candidates...
        </div>
      }
    >
      <AdminCandidatesContent />
    </Suspense>
  );
}
