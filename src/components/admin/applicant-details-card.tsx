"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  ArrowUpCircle,
  BadgeCheck,
  ChevronDown,
  Clock3,
  Code2,
  Download,
  Mail,
  Phone,
  Sparkles,
  Target,
  UserRound,
} from "lucide-react";
import type { Applicant, ApplicantStatus } from "@/types/applicant.types";
import { Avatar } from "@/components/shared/avatar";
import Pill, { type PillTheme } from "@/components/pills/pill";
import { Button } from "@/components/ui/button";
import { DonutIndicator } from "@/components/ui/donut-indicator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
export const applicantStatuses: ApplicantStatus[] = [
  "pending",
  "under_review",
  "shortlisted",
  "interviewed",
  "selected",
  "rejected",
  "withdrawn",
];

export const applicantStatusLabels: Record<ApplicantStatus, string> = {
  pending: "Pending",
  under_review: "Under Review",
  shortlisted: "Shortlisted",
  interview_scheduled: "Interview Scheduled",
  interviewed: "Interviewed",
  selected: "Selected",
  rejected: "Rejected",
  withdrawn: "Withdrawn",
};

export const applicantStatusThemes: Record<ApplicantStatus, PillTheme> = {
  pending: "orange",
  under_review: "blue",
  shortlisted: "purple",
  interview_scheduled: "cyan",
  interviewed: "indigo",
  selected: "green",
  rejected: "red",
  withdrawn: "gray",
};

const detailTabs = [
  { key: "user-info", label: "User Info" },
  { key: "job-match", label: "Job Match" },
  { key: "skills", label: "Skills" },
  { key: "ai-summary", label: "AI Summary" },
] as const;

type DetailTab = (typeof detailTabs)[number]["key"];

const terminalStatuses: ApplicantStatus[] = [
  "rejected",
  "selected",
  "withdrawn",
];

export function canChangeStatus(
  current: ApplicantStatus,
  next: ApplicantStatus,
) {
  if (
    current === next ||
    terminalStatuses.includes(current) ||
    next === "pending"
  ) {
    return false;
  }

  if (
    current === "interviewed" &&
    ["shortlisted", "under_review"].includes(next)
  ) {
    return false;
  }

  if (
    current === "interview_scheduled" &&
    ["under_review", "shortlisted"].includes(next)
  ) {
    return false;
  }

  return true;
}

function SectionTitle({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <h4 className="flex items-center gap-2.5 text-base font-semibold text-text-primary">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-muted text-text-primary">
        {icon}
      </span>
      {children}
    </h4>
  );
}

function SkillChips({ skills, theme = "gray" }: { skills: string[]; theme?: PillTheme }) {
  if (!skills.length) {
    return <p className="text-sm text-text-muted">None provided.</p>;
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {skills.map((skill) => (
        <Pill
          key={skill}
          text={skill}
          type="onlytext"
          theme={theme}
        />
      ))}
    </div>
  );
}

export function ApplicantDetailsCard({
  applicant,
  onStatusChange,
  statusPending,
  onClose,
  scheduleBasePath,
}: {
  applicant: Applicant;
  onStatusChange: (status: ApplicantStatus) => void;
  statusPending: boolean;
  onClose?: () => void;
  scheduleBasePath?: string;
}) {
  const [activeTab, setActiveTab] = useState<DetailTab>("user-info");
  const profile =
    typeof applicant.applicant === "object"
      ? applicant.applicant?.profile
      : undefined;
  const fullName =
    applicant.applicantName ??
    applicant.ApplicantName ??
    profile?.fullName ??
    "—";
  const score = applicant.score ?? applicant.matching?.score;
  const cv = profile?.cv;
  const cvUrl = typeof cv === "string" ? cv : cv?.url;
  const profilePicture = profile?.profilePicture ?? undefined;
  const email = applicant.email ?? (typeof applicant.applicant === 'object' ? applicant.applicant?.email : undefined);
  const phone = applicant.phone;
  const skills = applicant.aiAnalysis?.skills ?? [];
  const experience =
    applicant.experience ?? applicant.aiAnalysis?.experience ?? "—";
  const summary = profile?.summary || applicant.aiAnalysis?.summary;

  return (
    <section className="flex min-h-[70vh] flex-col bg-white text-left">
      <div className="sticky top-0 z-10 -mx-2 bg-white px-2 pb-4 pt-1">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <div className="flex min-w-0 flex-1 items-center gap-4 max-[768px]:flex-col max-[768px]:items-start min-[769px]:max-[1024px]:grid min-[769px]:max-[1024px]:grid-cols-[auto_minmax(0,1fr)] min-[769px]:max-[1024px]:items-start min-[769px]:max-[1024px]:gap-x-4 min-[769px]:max-[1024px]:gap-y-1.5">
            <Avatar
              name={fullName}
              imageUrl={profilePicture}
              size={56}
              themeColor="gray"
            />
            <div className="min-w-0 max-[1024px]:contents">
              <h3 className="truncate text-lg font-semibold text-text-primary max-[1024px]:col-start-1 max-[1024px]:row-start-2">
                {fullName}
              </h3>
              <div className="flex items-center gap-3 min-[1025px]:hidden max-[1024px]:col-start-1 max-[1024px]:row-start-3">
                <DonutIndicator
                  value={score ?? null}
                  strokeWidth={5}
                  size={40}
                  ariaLabel={score == null ? "No match score" : `Match score ${score} out of 100`}
                />
                <div>
                  <p className="text-sm font-semibold text-text-primary">
                    {score == null ? "—" : `${score}/100`}
                  </p>
                  <p className="text-xs text-text-muted">AI Match Score</p>
                </div>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-text-secondary max-[1024px]:col-start-2 max-[1024px]:row-start-1 max-[1024px]:row-span-2 max-[1024px]:mt-0 max-[1024px]:flex-col max-[1024px]:items-start max-[1024px]:gap-1">
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <Mail aria-hidden="true" size={14} className="shrink-0" />
                  <span className="truncate">{email || "Email not provided"}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone aria-hidden="true" size={14} className="shrink-0" />
                  <span>{phone || "Phone not provided"}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 aria-hidden="true" size={14} className="shrink-0" />
                  <span>Experience: {experience}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 max-[1024px]:ml-auto max-[1024px]:flex-col max-[1024px]:items-end max-[1024px]:self-start">
            <div className="hidden items-center gap-3 min-[1025px]:flex">
              <DonutIndicator
                value={score ?? null}
                strokeWidth={5}
                size={52}
                ariaLabel={score == null ? "No match score" : `Match score ${score} out of 100`}
              />
              <div>
                <p className="text-base font-semibold text-text-primary">
                  {score == null ? "—" : `${score}/100`}
                </p>
                <p className="text-xs text-text-muted">AI Match Score</p>
              </div>
            </div>

            <div className="max-[1024px]:flex max-[1024px]:flex-col max-[1024px]:items-end">
              {applicant.status === "shortlisted" && scheduleBasePath && (
                <Button
                  type="button"
                  size="xs"
                  className="mb-2"
                  nativeButton={false}
                  render={
                    <Link
                      href={`${scheduleBasePath}/interviews/schedule/${applicant._id}/${applicant.job._id}`}
                    />
                  }
                >
                  Schedule Interview
                </Button>
              )}
              {!(applicant.status === "shortlisted" && scheduleBasePath) && (
                <p className="text-xs text-text-muted">Application status</p>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="mt-1 min-w-36 justify-between border-border-default bg-white text-text-primary"
                    >
                      <Pill
                        text={applicantStatusLabels[applicant.status]}
                        type="doted"
                        theme={applicantStatusThemes[applicant.status]}
                      />
                      <ChevronDown aria-hidden="true" />
                    </Button>
                  }
                />
                <DropdownMenuContent align="end" className="w-56">
                  {applicantStatuses.map((status) => (
                    <DropdownMenuItem
                      key={status}
                      disabled={
                        statusPending ||
                        !canChangeStatus(applicant.status, status)
                      }
                      variant={status === "rejected" ? "destructive" : "default"}
                      onClick={() => onStatusChange(status)}
                    >
                      {applicantStatusLabels[status]}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Applicant details"
        className="flex gap-6 border-b border-border-default"
      >
        {detailTabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              "-mb-px border-b-2 px-1 pb-2.5 text-sm transition-colors",
              activeTab === tab.key
                ? "border-primary font-semibold text-primary"
                : "border-transparent text-text-secondary hover:text-text-primary",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="pt-5">
        {activeTab === "user-info" && (
          <div className="space-y-6">
            <section>
              <SectionTitle icon={<UserRound aria-hidden="true" size={16} />}>
                About Candidate
              </SectionTitle>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                {summary || "No candidate summary provided."}
              </p>
            </section>

            <section>
              <SectionTitle icon={<Code2 aria-hidden="true" size={16} />}>
                Technical Skills{" "}
                <span className="text-sm font-normal text-text-muted">
                  {skills.length} {skills.length === 1 ? "skill" : "skills"}
                </span>
              </SectionTitle>
              <div className="mt-3">
                <SkillChips skills={skills} />
              </div>
            </section>
          </div>
        )}

        {activeTab === "job-match" && (
          <div className="space-y-6">
            <section>
              <SectionTitle icon={<Target aria-hidden="true" size={16} />}>
                Job Match Details
              </SectionTitle>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                {applicant.matching?.explanation ||
                  "No match explanation provided."}
              </p>
            </section>
            <section>
              <SectionTitle icon={<ArrowUpCircle aria-hidden="true" size={16} />}>
                Skills to Develop
              </SectionTitle>
              <div className="mt-3">
                <SkillChips skills={applicant.matching?.missingSkills ?? []} />
              </div>
            </section>
          </div>
        )}

        {activeTab === "skills" && (
          <section>
            <SectionTitle icon={<BadgeCheck aria-hidden="true" size={16} />}>
              Matching Skills
            </SectionTitle>
            <div className="mt-3">
              <SkillChips
                skills={applicant.matching?.matchingSkills ?? []}
                theme="green"
              />
            </div>
          </section>
        )}

        {activeTab === "ai-summary" && (
          <section>
            <SectionTitle icon={<Sparkles aria-hidden="true" size={16} />}>
              AI Summary
            </SectionTitle>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              {applicant.aiAnalysis?.summary ||
                summary ||
                "No AI summary provided."}
            </p>
          </section>
        )}
      </div>

      <div className="sticky bottom-0 z-10 -mx-2 mt-auto flex items-center justify-end gap-3 border-t border-border-default bg-white px-2 py-1">
        {cvUrl && (
          <Button
            type="button"
            variant="outline"
            size="xs"
            nativeButton={false}
            render={<a href={cvUrl} target="_blank" rel="noreferrer" />}
          >
            <Download aria-hidden="true" />
            Download CV
          </Button>
        )}
        {onClose && (
          <Button type="button" size="xs" onClick={onClose}>
            Close
          </Button>
        )}
      </div>
    </section>
  );
}
