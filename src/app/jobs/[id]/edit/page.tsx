import { Suspense } from "react";
import GlobalEditJobPage from "@/components/common/global-edit-job-page";

async function EditJobPageContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GlobalEditJobPage jobId={id} />;
}

export default function GlobalEditJobPageRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="p-8" role="status">
          <p className="text-paragraph">Loading job...</p>
        </div>
      }
    >
      <EditJobPageContent params={params} />
    </Suspense>
  );
}
