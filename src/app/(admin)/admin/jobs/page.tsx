"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  CircleX,
  Eye,
  Plus,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import IconOptionDropdown, {
  type DropdownAction,
} from "@/components/ui/IconOptionDropdown";
import { DataPagination } from "@/components/common/DataPagination";
import { SkeletonTable } from "@/components/common/skeleton-table";
import { SkeletonText } from "@/components/common/skeleton-text";
import { NoDataIllustration } from "@/components/common/no-data-illustration";
import { Button } from "@/components/ui/button";
import Pill, { type PillTheme } from "@/components/pills/pill";
import { useUpdateJobStatus } from "@/hooks/mutations/jobs.mutations";
import {
  useJobs,
  useJobStatusCounts,
} from "@/hooks/queries/jobs.queries";
import type { EmploymentType, Job, JobStatus } from "@/types/job.types";

const statusThemes: Record<JobStatus, PillTheme> = {
  draft: "gray",
  published: "green",
  closed: "red",
};

const employmentTypeThemes: Record<EmploymentType, PillTheme> = {
  "full-time": "blue",
  "part-time": "teal",
  contract: "purple",
  internship: "orange",
  remote: "pink",
};

function JobsPageHeader({ onAddJob }: { onAddJob: () => void }) {
  return (
    <div className="bg-muted flex flex-wrap items-start justify-between gap-4 px-8 pt-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Jobs Management</h1>
      </div>
      <Button type="button" onClick={onAddJob}>
        <Plus aria-hidden="true" />
        Add Job
      </Button>
    </div>
  );
}

function JobsPageContent({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-full">
      <div className="pb-8">
        <div>{children}</div>
      </div>
    </div>
  );
}

const statusFilters: { value: JobStatus | ""; label: string }[] = [
  { value: "", label: "All" },
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
  { value: "closed", label: "Closed" },
];

export default function AdminJobsPage() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<JobStatus | "">("");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const router = useRouter();
  const updateJobStatus = useUpdateJobStatus();
  const handleAddJob = () => router.push("/jobs/addJob");
  const limit = 5;

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const { data: jobData, isLoading, error } = useJobs(page, limit, {
    ...(search ? { search } : {}),
    ...(status ? { status } : {}),
  });
  const { data: statusCounts, isLoading: isCountsLoading } =
    useJobStatusCounts();

  const jobs = jobData?.jobs || [];
  const pagination = jobData?.pagination;

  const getJobActions = (job: Job): DropdownAction[] => [
    {
      label: "View Job",
      icon: <Eye size={16} />,
      onClick: () => router.push(`/jobs/${job._id}`),
    },
    {
      label: "Publish",
      icon: <BadgeCheck size={16} />,
      separatorBefore: true,
      headingBefore: "Status",
      onClick: () =>
        updateJobStatus.mutate({
          id: String(job._id),
          status: "published",
        }),
      disabled: job.status === "published" || updateJobStatus.isPending,
    },
    {
      label: "Close",
      icon: <CircleX size={16} />,
      onClick: () =>
        updateJobStatus.mutate({
          id: String(job._id),
          status: "closed",
        }),
      variant: "destructive",
      disabled: job.status === "closed" || updateJobStatus.isPending,
    },
  ];

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  return (
    <JobsPageContent>
      <JobsPageHeader onAddJob={handleAddJob} />
      {updateJobStatus.isError && (
        <p className="mb-4 text-destructive" role="alert">
          Could not update the job status. Please try again.
        </p>
      )}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 bg-muted py-4 px-8">
        <div className="flex flex-wrap items-center gap-2">
          {isCountsLoading ? (
            <SkeletonText
              lines={1}
              barClassName="h-9 w-64 rounded-full"
              className="max-w-none"
            />
          ) : (
            statusFilters.map((filter) => {
            const isSelected = status === filter.value;
            const count =
              filter.value === ""
                ? undefined
                : statusCounts?.[filter.value as JobStatus];
            return (
              <button
                key={filter.value || "all"}
                type="button"
                onClick={() => {
                  setStatus(filter.value);
                  setPage(1);
                }}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  isSelected
                    ? "border-transparent bg-brand-secondary text-white"
                    : "border-border-default bg-surface-card text-text-primary hover:bg-surface-hover",
                )}
              >
                {filter.label}
                {count !== undefined && (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-xs font-semibold",
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-surface-muted text-text-secondary",
                    )}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
            })
          )}
        </div>
        <div className="relative min-w-48 flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-muted"
          />
          <input
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search jobs..."
            aria-label="Search jobs"
            className="w-full rounded-lg border border-border-default bg-surface-card py-2 pl-9 pr-3 text-sm text-text-primary outline-none placeholder:text-text-muted focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30"
          />
        </div>
      </div>

      {/* Table  */}
      <div className="flex items-center justify-between px-8">
        <div className="w-full overflow-x-auto rounded-xl border border-border-default">
          {isLoading ? (
            <div className="p-4">
              <SkeletonTable
                rows={limit}
                columns={[
                  "flex-1",
                  "flex-1",
                  "flex-1",
                  "w-28",
                  "w-24",
                  "w-14",
                  "w-10",
                ]}
              />
            </div>
          ) : error ? (
            <p className="p-6 text-center text-destructive" role="alert">
              Error loading jobs
            </p>
          ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-surface-card">
                <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary">
                  Title
                </th>
                <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary max-[1024px]:hidden">
                  Department
                </th>
                <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary max-[1024px]:hidden">
                  Location
                </th>
                <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary max-[768px]:hidden">
                  Type
                </th>
                <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary max-[425px]:hidden">
                  Status
                </th>
                <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary max-[768px]:hidden">
                  Vacancies
                </th>
                <th className="border-b border-border-default px-4 py-3 text-left font-semibold text-text-primary">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {jobs.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="border-b border-border-default px-3 py-6 text-center text-text-muted"
                  >
                    <NoDataIllustration subtitle="No jobs found" />
                  </td>
                </tr>
              ) : (
                jobs.map((job: Job) => (
                  <tr
                    key={job._id?.toString() ?? job.title}
                    className="bg-surface-card text-text-primary"
                  >
                    <td className="border-b border-border-default px-4 py-3">
                      {job.title.length > 11
                        ? `${job.title.slice(0, 11)}...`
                        : job.title}
                    </td>
                    <td className="border-b border-border-default px-4 py-3 max-[1024px]:hidden">
                      {job.department}
                    </td>
                    <td className="border-b border-border-default px-4 py-3 max-[1024px]:hidden">
                      {job.location}
                    </td>
                    <td className="border-b border-border-default px-4 py-3 max-[768px]:hidden">
                      <Pill
                        text={job.employmentType}
                        type="onlytext"
                        theme={employmentTypeThemes[job.employmentType]}
                      />
                    </td>
                    <td className="border-b border-border-default px-4 py-3 max-[425px]:hidden">
                      <Pill
                        text={job.status}
                        type="doted"
                        theme={statusThemes[job.status]}
                      />
                    </td>
                    <td className="border-b border-border-default px-4 py-3 max-[768px]:hidden">
                      {job.vacancies}
                    </td>
                    <td className="border-b border-border-default px-4 py-3">
                      <IconOptionDropdown
                        actions={getJobActions(job)}
                        ariaLabel={`Actions for ${job.title}`}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          )}
        </div>
      </div>

      {pagination && (
        <div className="mt-4 px-8 flex flex-wrap items-center justify-between gap-4 px-4">
          <div className="text-sm text-text-secondary">
            Showing {(pagination.page - 1) * pagination.limit + 1}-
            {Math.min(pagination.page * pagination.limit, pagination.total)}{" "}
            jobs of {pagination.total} jobs
          </div>
          <DataPagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </JobsPageContent>
  );
}
