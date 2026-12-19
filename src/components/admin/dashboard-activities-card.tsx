"use client";

import Link from "next/link";
import { useActivities } from "@/hooks/queries/activities.queries";
import { ActivityItem } from "@/components/activities/activity-item";

export function DashboardActivitiesCard() {
  const { data, isLoading, error } = useActivities({ page: 1, limit: 4 });
  const activities = data?.activities ?? [];

  return (
    <section className="h-full min-w-0 rounded-2xl bg-surface-card">
      <div className="flex items-center justify-between px-5 py-4">
        <div>
          <h2 className="font-semibold text-text-primary">Activities</h2>
          <p className="mt-1 text-sm text-text-muted">The latest activity</p>
        </div>
        <Link href="/activities" className="text-sm font-medium text-primary hover:underline">View all</Link>
      </div>
      <div className="p-3">
        {isLoading ? (
          <p className="px-2 py-8 text-center text-sm text-text-muted">Loading activities...</p>
        ) : error ? (
          <p className="px-2 py-8 text-center text-sm text-destructive">Unable to load activities.</p>
        ) : activities.length === 0 ? (
          <p className="px-2 py-8 text-center text-sm text-text-muted">No activities yet.</p>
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
      </div>
    </section>
  );
}
