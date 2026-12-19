'use client';

import { useState } from 'react';
import JobForm from '@/components/common/JobForm';
import GoogleFormPublisher from '@/components/common/GoogleFormPublisher';
import { useCreateJob } from '@/hooks/mutations/jobs.mutations';
import type { CreateJobPayload, Job } from '@/types/job.types';

export default function CreateJobPage({
  cancelHref,
}: {
  cancelHref: '/admin/jobs' | '/hr/jobs';
}) {
  const createJob = useCreateJob();
  const [createdJob, setCreatedJob] = useState<Job | null>(null);
  const [formKey, setFormKey] = useState(0);

  const handleSubmit = (payload: CreateJobPayload) => {
    createJob.mutate(payload, {
      onSuccess: (job) => {
        setCreatedJob(job);
        setFormKey((key) => key + 1);
      },
    });
  };

  return (
    <>
      <JobForm
        key={formKey}
        onSubmit={handleSubmit}
        isSubmitting={createJob.isPending}
        errorMessage={
          createJob.isError
            ? 'Could not create the job. Please try again.'
            : undefined
        }
        cancelHref={cancelHref}
        isMultiStep
      />
      {createdJob?._id && (
        <GoogleFormPublisher
          jobId={String(createdJob._id)}
          initialGoogleForm={createdJob.googleForm}
          open
          onOpenChange={(open) => {
            if (!open) setCreatedJob(null);
          }}
          backHref={cancelHref}
        />
      )}
    </>
  );
}
