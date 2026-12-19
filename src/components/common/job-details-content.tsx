'use client';

import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  Banknote,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  Clock3,
  MapPin,
  Pencil,
  Upload,
  Users,
  XCircle,
} from "lucide-react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Pill, { type PillTheme } from "@/components/pills/pill";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUpdateJobStatus } from "@/hooks/mutations/jobs.mutations";
import { useJobById } from "@/hooks/queries/jobs.queries";
import { ImportCvDialog } from "@/components/applicants/import-cv-dialog";
import { useAuthStore } from "@/stores/ui/authStore";
import PageBreadcrumb from "@/components/common/page-breadcrumb";
import type { Job, JobStatus } from "@/types/job.types";
import { formatDate, formatDateAndTime } from "@/utils/date-utils";

type JobTabId =
  | "overview"
  | "requirements"
  | "responsibilities"
  | "skills"
  | "applications";

const jobTabs: { id: JobTabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "requirements", label: "Requirements" },
  { id: "responsibilities", label: "Responsibilities" },
  { id: "skills", label: "Skills" },
  { id: "applications", label: "Applications" },
];

const statusThemes: Record<JobStatus, PillTheme> = {
  draft: "gray",
  published: "green",
  closed: "red",
};

function formatSalary(job: Job) {
  if (!job.salary) return "Not specified";

  const { min, max, currency } = job.salary;
  const formatAmount = (amount: number) =>
    new Intl.NumberFormat("en", { maximumFractionDigits: 0 }).format(amount);

  if (min !== undefined && max !== undefined) {
    return `${currency} ${formatAmount(min)} – ${formatAmount(max)}`;
  }
  if (min !== undefined) return `From ${currency} ${formatAmount(min)}`;
  if (max !== undefined) return `Up to ${currency} ${formatAmount(max)}`;
  return "Not specified";
}

function formatExperience(job: Job) {
  if (!job.experience) return "Not specified";

  const { min, max } = job.experience;
  if (max === undefined) return `${min}+ Years`;
  return `${min} – ${max} Years`;
}

function formatLabel(value: string) {
  return value
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function truncateWords(value: string, wordLimit: number) {
  const words = value.trim().split(/\s+/);
  return words.length > wordLimit
    ? `${words.slice(0, wordLimit).join(" ")}...`
    : value;
}

function JobMetadataPill({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border-default bg-surface-muted px-3 py-1.5 text-sm text-text-secondary">
      {icon}
      {children}
    </span>
  );
}

function StatItem({
  icon,
  value,
  label,
  className = "",
}: {
  icon: ReactNode;
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={`flex min-w-0 items-center gap-3 p-4 sm:p-5 ${className}`}>
      <div className="shrink-0 text-primary">{icon}</div>
      <div className="min-w-0">
        <p className="break-words font-bold text-text-primary">{value}</p>
        <p className="mt-0.5 text-sm text-text-muted">{label}</p>
      </div>
    </div>
  );
}

function InfoRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border-default py-3 last:border-b-0 last:pb-0">
      <dt className="text-sm text-text-muted">{label}</dt>
      <dd className="text-right text-sm font-medium text-text-primary">
        {children}
      </dd>
    </div>
  );
}

function DetailList({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <>
      <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
      {items.length > 0 ? (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-paragraph">
          {items.map((item, index) => (
            <li key={`${title}-${index}`}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-paragraph">No {title.toLowerCase()} provided.</p>
      )}
    </>
  );
}

function ScreeningQuestions({ job }: { job: Job }) {
  const questions = job.questions
    ?.slice()
    .sort((first, second) => first.order - second.order);

  return (
    <div className="mt-4 space-y-4">
      <p className="text-sm text-paragraph">
        Candidate applications come from a separate applications API. Screening
        questions attached to this job are listed here.
      </p>
      {questions?.length ? (
        <ol className="space-y-3">
          {questions.map((question, index) => (
            <li
              key={question._id}
              className="rounded-md border border-border-default p-4"
            >
              <p className="font-medium text-text-primary">
                {question.order || index + 1}. {question.question}
              </p>
              <p className="mt-2 text-sm capitalize text-paragraph">
                Type: {question.type} ·{" "}
                {question.required ? "Required" : "Optional"}
              </p>
              {question.options.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-paragraph">
                  {question.options.map((option, optionIndex) => (
                    <li key={`${question._id}-${optionIndex}`}>{option}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-paragraph">No screening questions for this job.</p>
      )}
    </div>
  );
}

function QuickInfoCard({ job, onEdit }: { job: Job; onEdit?: () => void }) {
  return (
    <section className="rounded-lg bg-surface-card p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-text-primary">Quick Info</h2>
        {onEdit && (
          <Button type="button" size="sm" variant="ghost" onClick={onEdit}>
            <Pencil aria-hidden="true" />
            Edit
          </Button>
        )}
      </div>
      <dl className="mt-2">
        <InfoRow label="Job Status">
          <Pill
            text={job.status}
            type="doted"
            theme={statusThemes[job.status]}
          />
        </InfoRow>
        <InfoRow label="Vacancies">{job.vacancies}</InfoRow>
        <InfoRow label="Deadline">{formatDate(job.deadline)}</InfoRow>
        <InfoRow label="Experience">{formatExperience(job)}</InfoRow>
        <InfoRow label="Salary Range">{formatSalary(job)}</InfoRow>
      </dl>
    </section>
  );
}

function SkillsCard({
  skills,
  onEdit,
}: {
  skills: string[];
  onEdit?: () => void;
}) {
  const visibleLimit = 6;

  return (
    <section className="rounded-lg bg-surface-card p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-text-primary">Skills</h2>
        {onEdit && (
          <Button type="button" size="sm" variant="ghost" onClick={onEdit}>
            <Pencil aria-hidden="true" />
            Edit
          </Button>
        )}
      </div>
      {skills.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.slice(0, visibleLimit).map((skill, index) => (
            <span
              key={`${skill}-${index}`}
              className="rounded-full bg-surface-muted px-3 py-1.5 text-sm text-text-secondary"
            >
              {skill}
            </span>
          ))}
          {skills.length > visibleLimit && (
            <span className="rounded-full bg-surface-muted px-3 py-1.5 text-sm text-text-secondary">
              +{skills.length - visibleLimit} more
            </span>
          )}
        </div>
      ) : (
        <p className="mt-4 text-paragraph">No skills provided.</p>
      )}
    </section>
  );
}

export default function JobDetailsContent({ jobId }: { jobId: string }) {
  const router = useRouter();
  const role = useAuthStore((state) => state.user?.role);
  const updateJobStatus = useUpdateJobStatus();
  const { data, isLoading, error } = useJobById(jobId);
  const [activeTab, setActiveTab] = useState<JobTabId>("overview");
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const job = data?.job;
  const jobsHref = role === "hr" ? "/hr/jobs" : "/admin/jobs";
  const canEdit = role === "admin" || role === "hr";

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight") nextIndex = (index + 1) % jobTabs.length;
    if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + jobTabs.length) % jobTabs.length;
    }
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = jobTabs.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    setActiveTab(jobTabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  if (isLoading) {
    return (
      <div className="p-8" role="status">
        <p className="text-paragraph">Loading job details...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="space-y-4 p-8">
        <PageBreadcrumb
          items={[
            { label: "Jobs", href: jobsHref },
            { label: "Job details" },
          ]}
        />
        <p className="text-destructive" role="alert">
          {error
            ? "Unable to load this job. Please try again."
            : "Job not found."}
        </p>
      </div>
    );
  }

  const editJob = () => router.push(`/jobs/${jobId}/edit`);

  return (
    <div className="space-y-4 p-8">
      <div className="flex items-center justify-between gap-4">
        <PageBreadcrumb
          items={[
            { label: "Jobs", href: jobsHref },
            { label: job.title },
          ]}
        />
        <div className="flex items-center gap-2">
          {canEdit && (
            <Button type="button" variant="outline" onClick={editJob}>
              <Pencil aria-hidden="true" />
              Edit Job
            </Button>
          )}
          <Button
            type="button"
            className="border-transparent bg-brand-secondary text-white hover:bg-brand-secondary/90"
            onClick={() => setIsImportDialogOpen(true)}
          >
            <Upload aria-hidden="true" />
            Import CV
          </Button>
        </div>
      </div>
      <header className="rounded-lg bg-surface-card p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex min-w-0 flex-1 items-start gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <BriefcaseBusiness size={26} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-text-primary sm:text-3xl">
                {job.title}
              </h1>
              <p className="mt-2 max-w-3xl whitespace-pre-line leading-6 text-paragraph">
                {truncateWords(job.description, 50)}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <JobMetadataPill
                  icon={<Building2 size={16} aria-hidden="true" />}
                >
                  {job.department}
                </JobMetadataPill>
                <JobMetadataPill
                  icon={<BriefcaseBusiness size={16} aria-hidden="true" />}
                >
                  {formatLabel(job.employmentType)}
                </JobMetadataPill>
                <JobMetadataPill icon={<MapPin size={16} aria-hidden="true" />}>
                  {job.location}
                </JobMetadataPill>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 lg:justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    aria-label={`Change job status, currently ${job.status}`}
                    className="inline-flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Pill
                      text={job.status}
                      type="doted"
                      theme={statusThemes[job.status]}
                    />
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className="text-text-secondary"
                    />
                  </button>
                }
              />
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Change status</DropdownMenuLabel>
                  <DropdownMenuItem
                    disabled={
                      job.status === "published" || updateJobStatus.isPending
                    }
                    onClick={() =>
                      updateJobStatus.mutate({
                        id: jobId,
                        status: "published",
                      })
                    }
                  >
                    <BadgeCheck size={16} />
                    Publish
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    variant="destructive"
                    disabled={
                      job.status === "closed" || updateJobStatus.isPending
                    }
                    onClick={() =>
                      updateJobStatus.mutate({
                        id: jobId,
                        status: "closed",
                      })
                    }
                  >
                    <XCircle size={16} />
                    Close
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {updateJobStatus.isError && (
        <p className="text-destructive" role="alert">
          Could not update the job status. Please try again.
        </p>
      )}

      <section
        aria-label="Job statistics"
        className="grid grid-cols-2 overflow-hidden rounded-lg bg-surface-card lg:grid-cols-4"
      >
        <StatItem
          icon={<Users size={20} aria-hidden="true" />}
          value={String(job.vacancies)}
          label="Vacancies"
          className="border-r border-b border-border-default lg:border-b-0"
        />
        <StatItem
          icon={<CalendarDays size={20} aria-hidden="true" />}
          value={formatDate(job.deadline)}
          label="Deadline"
          className="border-b border-border-default lg:border-r lg:border-b-0"
        />
        <StatItem
          icon={<Clock3 size={20} aria-hidden="true" />}
          value={formatExperience(job)}
          label="Experience"
          className="border-r border-border-default"
        />
        <StatItem
          icon={<Banknote size={20} aria-hidden="true" />}
          value={formatSalary(job)}
          label="Salary"
        />
      </section>

      <div
        aria-label="Job detail sections"
        className="flex overflow-x-auto border-b border-border-default"
        role="tablist"
      >
        {jobTabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            id={`job-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`job-panel-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
            className={`shrink-0 border-b-2 px-4 py-3 text-sm transition-colors ${
              activeTab === tab.id
                ? "border-primary font-semibold text-text-primary"
                : "border-transparent text-text-muted hover:text-text-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        id={`job-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`job-tab-${activeTab}`}
        tabIndex={0}
        className="grid items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(18rem,1fr)]"
      >
        <section className="rounded-lg bg-surface-card p-6">
          {activeTab === "overview" && (
            <div className="space-y-7">
              <section>
                <h2 className="text-lg font-semibold text-text-primary">
                  Job Description
                </h2>
                <p className="mt-3 whitespace-pre-line leading-7 text-paragraph">
                  {job.description}
                </p>
              </section>

              {job.summary?.trim() && (
                <section>
                  <h2 className="text-lg font-semibold text-text-primary">
                    Job Summary
                  </h2>
                  <p className="mt-3 whitespace-pre-line leading-7 text-paragraph">
                    {job.summary}
                  </p>
                </section>
              )}

              <section className="rounded-lg bg-surface-muted p-5">
                <h2 className="text-lg font-semibold text-text-primary">
                  Key Details
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-sm text-text-muted">Department</p>
                    <p className="mt-1 font-medium text-text-primary">
                      {job.department}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">Employment Type</p>
                    <p className="mt-1 font-medium text-text-primary">
                      {formatLabel(job.employmentType)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">Location</p>
                    <p className="mt-1 font-medium text-text-primary">
                      {job.location}
                    </p>
                  </div>
                </div>
              </section>
            </div>
          )}

          {activeTab === "requirements" && (
            <DetailList
              title="Requirements"
              items={job.requirements ?? []}
            />
          )}

          {activeTab === "responsibilities" && (
            <DetailList
              title="Responsibilities"
              items={job.responsibilities ?? []}
            />
          )}

          {activeTab === "skills" && (
            <DetailList title="Skills" items={job.skills ?? []} />
          )}

          {activeTab === "applications" && (
            <section>
              <div className="flex items-center gap-2">
                <CircleHelp
                  size={20}
                  aria-hidden="true"
                  className="text-primary"
                />
                <h2 className="text-lg font-semibold text-text-primary">
                  Applications
                </h2>
              </div>
              <ScreeningQuestions job={job} />
            </section>
          )}
        </section>

        <aside className="space-y-4">
          <QuickInfoCard job={job} onEdit={canEdit ? editJob : undefined} />
          <SkillsCard
            skills={job.skills ?? []}
            onEdit={canEdit ? editJob : undefined}
          />
          {job.createdAt && (
            <p className="px-1 text-sm text-text-muted">
              Posted on {formatDateAndTime(job.createdAt)}
            </p>
          )}
        </aside>
      </div>

      <ImportCvDialog
        jobId={jobId}
        jobTitle={job.title}
        open={isImportDialogOpen}
        onOpenChange={setIsImportDialogOpen}
      />
    </div>
  );
}
