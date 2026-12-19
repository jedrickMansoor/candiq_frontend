import { Suspense } from 'react';
import GlobalJobDetailsPage from '@/components/common/global-job-details-page';

async function JobDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GlobalJobDetailsPage jobId={id} />;
}

export default function GlobalJobPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="p-8" role="status">
          <p className="text-paragraph">Loading job details...</p>
        </div>
      }
    >
      <JobDetailsPage params={params} />
    </Suspense>
  );
}
