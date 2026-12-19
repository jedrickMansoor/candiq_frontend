"use client";

import { useRouter } from "next/navigation";
import JobForm from "@/components/common/JobForm";
import { useUpdateJob } from "@/hooks/mutations/jobs.mutations";
import { useJobById } from "@/hooks/queries/jobs.queries";
import PageBreadcrumb from "@/components/common/page-breadcrumb";

export default function EditJobContent({ jobId }: { jobId: string }) {
  const router = useRouter();
  const { data, isLoading, error } = useJobById(jobId);
  const updateJob = useUpdateJob();
  const job = data?.job;

  if (isLoading) {
    return (
      <div className="p-8" role="status">
        <p className="text-paragraph">Loading job...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="space-y-4 p-8">
        <PageBreadcrumb
          items={[
            { label: "Job", href: `/jobs/${jobId}` },
            { label: "Edit Job" },
          ]}
        />
        <p className="text-destructive" role="alert">
          {error ? "Unable to load this job. Please try again." : "Job not found."}
        </p>
      </div>
    );
  }

  return (
    <JobForm
      initialValues={job}
      cancelHref={`/jobs/${jobId}`}
      pageTitle="Edit Job"
      pageDescription="Update the details for this job listing."
      submitLabel="Save Changes"
      submittingLabel="Saving..."
      onSubmit={(payload) =>
        updateJob.mutate(
          { id: jobId, payload },
          { onSuccess: () => router.push(`/jobs/${jobId}`) },
        )
      }
      isSubmitting={updateJob.isPending}
      errorMessage={
        updateJob.isError
          ? "Could not update the job. Please try again."
          : undefined
      }
    />
  );
}
