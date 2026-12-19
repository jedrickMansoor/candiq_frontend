"use client";

import { useState } from "react";
import DashboardStatCard from "@/components/admin/DashboardStatCard";
import { SkeletonCard } from "@/components/common/skeleton-card";
import { Skeleton } from "@/components/ui/skeleton";
import { ReusableLineChart } from "@/components/charts/line-chart";
import { ReusableDonutChart } from "@/components/charts/donut-chart";
import type { ChartConfig } from "@/components/ui/bar-chart";
import { transformChartData } from "@/lib/chart-utils";
import { useHrAnalytics } from "@/hooks/queries/analytics.queries";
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
  { key: "pending", label: "Submitted", color: "var(--pill-orange-normal)" },
  { key: "under_review", label: "Under Review", color: "var(--pill-blue-normal)" },
  { key: "shortlisted", label: "Shortlisted", color: "var(--pill-purple-normal)" },
  { key: "interview_scheduled", label: "Interview Scheduled", color: "var(--pill-cyan-normal)" },
  { key: "interviewed", label: "Interviewed", color: "var(--pill-teal-normal)" },
  { key: "selected", label: "Hired", color: "var(--pill-green-normal)" },
  { key: "rejected", label: "Rejected", color: "var(--pill-red-normal)" },
  { key: "withdrawn", label: "Withdrawn", color: "var(--pill-gray-normal)" },
];

const applicantStatusConfig = Object.fromEntries(
  statusDetails.map(({ key, label, color }) => [key, { label, color }]),
) satisfies ChartConfig;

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

export default function HrAnalyticsDashboard() {
  const [dateRange, setDateRange] =
    useState<AdminAnalyticsDateRange>("this week");
  const { data, isLoading, error } = useHrAnalytics(dateRange);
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
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
          </section>

          <section className="grid items-stretch gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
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
        </div>
      ) : error ? (
        <p className="rounded-lg border border-destructive/30 bg-surface-card p-6 text-destructive" role="alert">
          Unable to load analytics. Please try again.
        </p>
      ) : data ? (
        <>
          <section
            aria-label="Recruitment statistics"
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            <DashboardStatCard
              label="Total Jobs"
              metric={data.totalJobs}
              dateRangeLabel={selectedDateRangeLabel}
              variant="primary"
            />
            <DashboardStatCard
              label="Total Applicants"
              metric={data.totalApplicants}
              dateRangeLabel={selectedDateRangeLabel}
            />
            <DashboardStatCard
              label="Interviews"
              metric={data.totalInterviews}
              dateRangeLabel={selectedDateRangeLabel}
            />
            <DashboardStatCard
              label="Today's Interviews"
              metric={{
                value: data.todayInterviewsCount ?? 0,
                increase: 0,
              }}
              dateRangeLabel={selectedDateRangeLabel}
            />
          </section>

          <section
            aria-label="Applications overview and status"
            className="grid items-stretch gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
          >
            <ReusableLineChart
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
    </div>
  );
}
