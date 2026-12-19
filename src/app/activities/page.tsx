"use client";

import { useState } from "react";
import { ActivityItem } from "@/components/activities/activity-item";
import { DataPagination } from "@/components/common/DataPagination";
import PageBreadcrumb from "@/components/common/page-breadcrumb";
import { useActivities } from "@/hooks/queries/activities.queries";
import type { ActivityType } from "@/types/activity.types";

const PAGE_SIZE = 10;

const typeOptions: { value: ActivityType; label: string }[] = [
  { value: "created", label: "Created" },
  { value: "modified", label: "Modified" },
  { value: "expired", label: "Expired" },
  { value: "near-to-expire", label: "Near to expire" },
  { value: "deleted", label: "Deleted" },
  { value: "sync", label: "Sync" },
  { value: "new", label: "New" },
  { value: "job", label: "Job" },
  { value: "applicant", label: "Applicant" },
  { value: "interview", label: "Interview" },
];

export default function ActivitiesPage() {
  const [page, setPage] = useState(1);
  const [type, setType] = useState<ActivityType | "">("");
  const { data, isLoading, error } = useActivities({
    page,
    limit: PAGE_SIZE,
    ...(type ? { type } : {}),
  });
  const activities = data?.activities ?? [];
  const pagination = data?.pagination;

  return (
    <main className="min-h-[100dvh] bg-surface-muted p-5 sm:p-8">
      <div className="mx-auto w-full lg:w-3/5">
        <PageBreadcrumb
          items={[
            { label: "Dashboard", href: "/admin/dashboard" },
            { label: "Activities" },
          ]}
        />

        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Activities</h1>
            <p className="mt-1 text-sm text-text-muted">All recent activity</p>
          </div>
          <select
            aria-label="Filter activities by type"
            value={type}
            onChange={(event) => {
              setType(event.target.value as ActivityType | "");
              setPage(1);
            }}
            className="rounded-lg border border-border-default bg-surface-card px-3 py-2 text-sm font-medium text-text-primary outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            <option value="">All types</option>
            {typeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </header>

        <section className="rounded-2xl bg-surface-card p-3">
          {isLoading ? (
            <p className="px-2 py-8 text-center text-sm text-text-muted">Loading activities...</p>
          ) : error ? (
            <p className="px-2 py-8 text-center text-sm text-destructive" role="alert">Unable to load activities.</p>
          ) : activities.length === 0 ? (
            <p className="px-2 py-8 text-center text-sm text-text-muted">No activities found.</p>
          ) : (
            <ul>
              {activities.map((activity) => (
                <ActivityItem
                  key={activity._id}
                  activity={activity}
                  className="border-b border-border-subtle first:pt-2 last:border-b-0 last:pb-2"
                />
              ))}
            </ul>
          )}
        </section>

        {pagination && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-text-secondary">
              Showing {(pagination.page - 1) * pagination.limit + 1}-
              {Math.min(pagination.page * pagination.limit, pagination.total)}{" "}
              activities of {pagination.total} activities
            </div>
            <DataPagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={setPage}
            />
          </div>
        )}
      </div>
    </main>
  );
}
