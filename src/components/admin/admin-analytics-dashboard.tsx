"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarClock, FileEdit } from "lucide-react";
import DashboardStatCard from "@/components/admin/DashboardStatCard";
import { SkeletonCard } from "@/components/common/skeleton-card";
import { SkeletonTable } from "@/components/common/skeleton-table";
import { NoDataIllustration } from "@/components/common/no-data-illustration";
import { Skeleton } from "@/components/ui/skeleton";
import { ReusableBarChart } from "@/components/ui/bar-chart";
import { ReusableDonutChart } from "@/components/charts/donut-chart";
import type { ChartConfig } from "@/components/ui/bar-chart";
import { transformChartData } from "@/lib/chart-utils";
import { useAdminAnalytics } from "@/hooks/queries/analytics.queries";
import { useJobs } from "@/hooks/queries/jobs.queries";
import { DashboardActivitiesCard } from "@/components/admin/dashboard-activities-card";
import Pill, { type PillTheme } from "@/components/pills/pill";
import { AttentionStatCard } from "@/components/ui/attention-stat-card";
import type { JobStatus, EmploymentType } from "@/types/job.types";
import type {
  AdminAnalyticsDateRange,
  ApplicantStatus,
} from "@/types/analytics.types";

const dateRanges: {
  value: AdminAnalyticsDateRange;
  label: string;
}[] = [
  { value: "last 4 years", label: "Last 4 years" },
  { value: "last 6 Months", label: "Last 6 months" },
  { value: "this Month", label: "This month" },
  { value: "this week", label: "This week" },
];

const statusDetails: {
  key: ApplicantStatus;
  label: string;
  color: string;
}[] = [
  {
    key: "pending",
    label: "Submitted",
    color: "var(--pill-orange-normal)",
  },
  {
    key: "under_review",
    label: "Under Review",
    color: "var(--pill-blue-normal)",
  },
  {
    key: "shortlisted",
    label: "Shortlisted",
    color: "var(--pill-purple-normal)",
  },
  {
    key: "interview_scheduled",
    label: "Interview Scheduled",
    color: "var(--pill-cyan-normal)",
  },
  {
    key: "interviewed",
    label: "Interviewed",
    color: "var(--pill-teal-normal)",
  },
  {
    key: "selected",
    label: "Hired",
    color: "var(--pill-green-normal)",
  },
  {
    key: "rejected",
    label: "Rejected",
    color: "var(--pill-red-normal)",
  },
  {
    key: "withdrawn",
    label: "Withdrawn",
    color: "var(--pill-gray-normal)",
  },
];

const applicantStatusConfig = Object.fromEntries(
  statusDetails.map(({ key, label, color }) => [key, { label, color }]),
) satisfies ChartConfig;

const jobStatusThemes: Record<JobStatus, PillTheme> = {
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

function RecentJobsSection() {
  const { data, isLoading, error } = useJobs(1, 4);
  const jobs = data?.jobs ?? [];

  return (
    <section className="h-full min-w-0 overflow-hidden rounded-2xl bg-surface-card">
      <div className="flex items-center justify-between px-5 py-4">
        <div>
          <h2 className="font-semibold text-text-primary">Recent Jobs</h2>
          <p className="mt-1 text-sm text-text-muted">Your latest job postings</p>
        </div>
        <Link href="/admin/jobs" className="text-sm font-medium text-primary hover:underline">View all</Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-y border-border-subtle bg-surface-card text-left text-text-primary">
              <th className="px-4 py-3 font-semibold">Title</th>
              <th className="px-4 py-3 font-semibold max-[425px]:hidden">Department</th>
              <th className="px-4 py-3 font-semibold max-[425px]:hidden">Type</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={4} className="px-4 py-8 text-center text-text-muted">Loading jobs...</td></tr>
            ) : error ? (
              <tr><td colSpan={4} className="px-4 py-8 text-center text-destructive">Unable to load jobs.</td></tr>
            ) : jobs.length === 0 ? (
              <tr><td colSpan={4}><NoDataIllustration subtitle="No jobs found." /></td></tr>
            ) : jobs.map((job) => (
              <tr key={job._id?.toString() ?? job.title} className="text-text-primary">
                <td className="max-w-48 truncate px-4 py-3">
                  {job._id ? <Link className="font-medium hover:text-primary" href={`/jobs/${job._id.toString()}`}>{job.title}</Link> : job.title}
                </td>
                <td className="px-4 py-3 max-[425px]:hidden">{job.department}</td>
                <td className="px-4 py-3 max-[425px]:hidden"><Pill text={job.employmentType} type="onlytext" theme={employmentTypeThemes[job.employmentType]} /></td>
                <td className="px-4 py-3"><Pill text={job.status} type="doted" theme={jobStatusThemes[job.status]} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function DateRangeSelect({
  value,
  onChange,
  label,
}: {
  value: AdminAnalyticsDateRange;
  onChange: (value: AdminAnalyticsDateRange) => void;
  label: string;
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(event) => {
        const selected = dateRanges.find(
          (range) => range.value === event.target.value,
        );
        if (selected) onChange(selected.value);
      }}
      className="rounded-lg border border-border-default bg-surface-card px-3 py-2 text-sm font-medium text-text-primary outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30"
    >
      {dateRanges.map((range) => (
        <option key={range.value} value={range.value}>
          {range.label}
        </option>
      ))}
    </select>
  );
}

export default function AdminAnalyticsDashboard() {
  const [dateRange, setDateRange] =
    useState<AdminAnalyticsDateRange>("this week");
  const { data, isLoading, error } = useAdminAnalytics(dateRange);
  const selectedDateRangeLabel =
    dateRanges.find((range) => range.value === dateRange)?.label ?? dateRange;

  return (
    <div className="min-h-full space-y-4 p-5 sm:p-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Welcome back</h1>
        </div>
        <DateRangeSelect
          value={dateRange}
          onChange={setDateRange}
          label="Dashboard date range"
        />
      </header>

      {isLoading ? (
        <div className="space-y-4" aria-busy="true" aria-label="Loading analytics">
          <section className="grid items-stretch gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <div className="grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <SkeletonCard
                  key={index}
                  className="rounded-2xl border-0 bg-surface-card p-5 shadow-none"
                  contentClassName="p-0 pt-0"
                >
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-3">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="size-10 rounded-full" />
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Skeleton className="h-10 w-14" />
                      <Skeleton className="h-6 w-12 rounded-full" />
                    </div>
                    <Skeleton className="h-3 w-36" />
                  </div>
                </SkeletonCard>
              ))}
            </div>
            <SkeletonCard
              className="rounded-xl border-0 bg-surface-card p-5 shadow-none"
              contentClassName="p-0 pt-0"
            >
              <div className="flex h-full flex-col">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-44" />
                    <Skeleton className="h-4 w-56" />
                  </div>
                  <Skeleton className="h-9 w-32 rounded-lg" />
                </div>
                <Skeleton className="min-h-56 flex-1 rounded-lg" />
              </div>
            </SkeletonCard>
          </section>

          <section className="grid items-stretch gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div className="grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 2 }).map((_, index) => (
                <SkeletonCard
                  key={index}
                  className="rounded-2xl border-0 bg-surface-card p-5 shadow-none"
                  contentClassName="p-0 pt-0"
                >
                  <div className="flex h-full flex-col justify-between gap-4">
                    <Skeleton className="size-10 rounded-full" />
                    <Skeleton className="h-32 w-full rounded-lg" />
                    <div className="flex items-end gap-3">
                      <Skeleton className="h-12 w-20" />
                      <Skeleton className="mb-1 h-4 w-24" />
                    </div>
                    <Skeleton className="h-3 w-40" />
                  </div>
                </SkeletonCard>
              ))}
            </div>
            <SkeletonCard
              className="rounded-xl border-0 bg-surface-card p-5 shadow-none"
              contentClassName="p-0 pt-0"
            >
              <div className="flex h-full flex-col">
                <Skeleton className="h-5 w-36" />
                <div className="flex flex-1 items-center justify-center py-6">
                  <Skeleton className="size-44 rounded-full" />
                </div>
              </div>
            </SkeletonCard>
          </section>

          <section className="grid items-stretch gap-4 xl:grid-cols-[7fr_3fr]">
            <SkeletonCard
              className="overflow-hidden rounded-2xl border-0 bg-surface-card shadow-none"
              contentClassName="p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-4 w-44" />
                </div>
                <Skeleton className="h-4 w-16" />
              </div>
              <SkeletonTable
                rows={4}
                columns={[
                  "flex-1",
                  "w-28",
                  "w-24",
                  "w-20",
                ]}
              />
            </SkeletonCard>
            <SkeletonCard
              className="rounded-2xl border-0 bg-surface-card shadow-none"
              contentClassName="p-5"
            >
              <Skeleton className="h-5 w-28" />
              <div className="mt-4 flex flex-col gap-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Skeleton className="size-8 shrink-0 rounded-full" />
                    <div className="flex-1 space-y-1.5">
                      <Skeleton className="h-3.5 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            </SkeletonCard>
          </section>
        </div>
      ) : error ? (
        <p className="rounded-lg border border-destructive/30 bg-surface-card p-6 text-destructive" role="alert">
          Unable to load analytics. Please try again.
        </p>
      ) : data ? (
        <>
          <section
            aria-label="Recruitment statistics and applications overview"
            className="grid items-stretch gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]"
          >
            <div
              aria-label="Recruitment statistics"
              className="grid gap-4 sm:grid-cols-2"
            >
              <DashboardStatCard
                label="Total Jobs"
                metric={data.totalJobs}
                dateRangeLabel={selectedDateRangeLabel}
                variant="primary"
                className="sm:rounded-br-none"
              />
              <DashboardStatCard
                label="Total Applicants"
                metric={data.totalApplicants}
                dateRangeLabel={selectedDateRangeLabel}
                className="sm:rounded-bl-none"
              />
              <DashboardStatCard
                label="Interviews"
                metric={data.totalInterviews}
                dateRangeLabel={selectedDateRangeLabel}
                className="sm:rounded-tr-none"
              />
              <DashboardStatCard
                label="HR Employees"
                metric={data.totalHrEmployees}
                dateRangeLabel={selectedDateRangeLabel}
                className="sm:rounded-tl-none"
              />
            </div>

            <div className="min-w-0">
              <ReusableBarChart
                title="Applications Overview"
                description="Daily applications received"
                headerAction={
                  <DateRangeSelect
                    value={dateRange}
                    onChange={setDateRange}
                    label="Applications overview date range"
                  />
                }
                data={transformChartData(data.applicantOverview, "date")}
                xAxisKey="date"
                config={{
                  value: { label: "Applicants", color: "var(--primary)" },
                }}
                series={[{ dataKey: "value" }]}
              />
            </div>
          </section>

          <section
            aria-label="Application status"
            className="grid items-stretch gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <AttentionStatCard
                value={data.draftJobCount}
                label="Draft Jobs"
                subtitle="Navigate to job to publish it"
                subtitleHref="/admin/jobs"
                image="public/images/illustrations/draft.png"
                icon={<FileEdit size={18} aria-hidden="true" />}
              />
              <AttentionStatCard
                value={data.todayInterviewsCount}
                label="Today's Interviews"
                subtitle={`There ${
                  (data.todayInterviewsCount ?? 0) === 1 ? "is" : "are"
                } ${data.todayInterviewsCount ?? 0} interview meeting${
                  (data.todayInterviewsCount ?? 0) === 1 ? "" : "s"
                } today`}
                image="public/images/illustrations/interview.png"
                icon={<CalendarClock size={18} aria-hidden="true" />}
              />
            </div>
            <ReusableDonutChart
              title="Application Status"
              data={statusDetails.map(({ key, color }) => ({
                status: key,
                count: data.applicantStatusReview[key],
                fill: color,
              }))}
              dataKey="count"
              nameKey="status"
              config={applicantStatusConfig}
              centerValue={data.totalApplicants.value}
              centerLabel="Applicants"
            />
          </section>
        </>
      ) : null}

      <section aria-label="Recent jobs and activities" className="grid items-stretch gap-4 xl:grid-cols-[7fr_3fr]">
        <RecentJobsSection />
        <DashboardActivitiesCard />
      </section>
    </div>
  );
}
