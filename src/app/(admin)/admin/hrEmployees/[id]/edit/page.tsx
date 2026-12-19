"use client";

import { Suspense, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { LoaderCircle, Save, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { useUpdateHrEmployment } from "@/hooks/mutations/hr-employees.mutations";
import { useUserById } from "@/hooks/queries/users.queries";
import PageBreadcrumb from "@/components/common/page-breadcrumb";
import type { User } from "@/types/auth.types";
import type { EmploymentType } from "@/types/job.types";
import type { UpdateHrEmploymentPayload } from "@/types/user.types";

const employmentTypes: EmploymentType[] = [
  "full-time",
  "part-time",
  "contract",
  "internship",
  "remote",
];

const designationsByDepartment: Record<string, string[]> = {
  "Human Resources": ["HR Manager", "HR Executive"],
  "Human Resource": ["HR Manager", "HR Executive"],
  Recruitment: ["Recruitment Officer", "Talent Acquisition Specialist"],
};

const fieldClassName =
  "mt-1 w-full rounded-md border border-border-default bg-surface-card px-3 py-2 text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

function displayValue(value: string | null | undefined) {
  return value?.trim() || "Not provided";
}

function toDateInputValue(value: string | null | undefined) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

function ProfileSection({ employee }: { employee: User }) {
  const profile = employee.profile;
  const cv = profile.cv;
  const cvUrl = typeof cv === "string" ? cv : cv?.url;
  const cvName = typeof cv === "string" ? "View CV" : cv?.originalName || "View CV";

  return (
    <section className="flex flex-col items-center rounded-xl border border-border-default bg-surface-card p-6 text-center">
      <div className="flex size-24 items-center justify-center overflow-hidden rounded-full bg-gray-500">
        {profile.profilePicture ? (
          <Image
            src={profile.profilePicture}
            alt={`${profile.fullName || "Employee"} profile picture`}
            width={96}
            height={96}
            unoptimized
            className="h-full w-full object-cover"
          />
        ) : (
          <UserRound aria-hidden="true" size={42} className="text-white" />
        )}
      </div>
      <h2 className="mt-4 text-lg font-semibold text-text-primary">
        {displayValue(profile.fullName)}
      </h2>
      {profile.summary?.trim() && (
        <p className="mt-3 w-full whitespace-pre-wrap text-left text-sm leading-6 text-text-secondary">
          {profile.summary}
        </p>
      )}
      {cvUrl?.trim() && (
        <a
          href={cvUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 text-sm font-medium text-primary underline underline-offset-2"
        >
          {cvName}
        </a>
      )}
    </section>
  );
}

function EmploymentForm({ employee }: { employee: User }) {
  const router = useRouter();
  const updateEmployment = useUpdateHrEmployment();
  const employment = employee.employment;
  const userId = employee._id ?? employee.id;
  const [department, setDepartment] = useState(employment?.department ?? "");
  const [designation, setDesignation] = useState(employment?.designation ?? "");
  const [employmentType, setEmploymentType] = useState(
    employment?.employmentType ?? "",
  );
  const [joiningDate, setJoiningDate] = useState(
    toDateInputValue(employment?.joiningDate),
  );
  const [salary, setSalary] = useState(
    employment?.salary == null ? "" : String(employment.salary),
  );
  const [validationError, setValidationError] = useState("");

  const departments = Array.from(
    new Set(
      [employment?.department, "Human Resources", "Human Resource", "Recruitment"].filter(
        (value): value is string => Boolean(value),
      ),
    ),
  );
  const designations = Array.from(
    new Set([
      ...(designationsByDepartment[department] ?? []),
      employment?.designation,
    ].filter((value): value is string => Boolean(value))),
  );
  const hasChanges =
    department !== (employment?.department ?? "") ||
    designation !== (employment?.designation ?? "") ||
    employmentType !== (employment?.employmentType ?? "") ||
    joiningDate !== toDateInputValue(employment?.joiningDate) ||
    salary !== (employment?.salary == null ? "" : String(employment.salary));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationError("");

    if (!userId) {
      setValidationError("Could not identify this employee.");
      return;
    }
    if (salary && (!Number.isFinite(Number(salary)) || Number(salary) < 0)) {
      setValidationError("Enter a valid salary.");
      return;
    }

    const payload: UpdateHrEmploymentPayload = { userId };
    if (department !== (employment?.department ?? "")) {
      payload.department = department;
    }
    if (designation !== (employment?.designation ?? "")) {
      payload.designation = designation;
    }
    if (employmentType !== (employment?.employmentType ?? "")) {
      payload.employmentType = employmentType as EmploymentType;
    }
    if (joiningDate !== toDateInputValue(employment?.joiningDate)) {
      payload.joiningDate = joiningDate;
    }
    if (salary !== (employment?.salary == null ? "" : String(employment.salary))) {
      payload.salary = salary === "" ? 0 : Number(salary);
    }

    if (Object.keys(payload).length === 1) {
      setValidationError("Change at least one employment field before saving.");
      return;
    }

    updateEmployment.mutate(payload, {
      onSuccess: () => router.push("/admin/hrEmployees"),
    });
  };

  return (
    <section className="rounded-xl border border-border-default bg-surface-card p-6">
      <h2 className="text-xl font-semibold text-text-primary">Employment details</h2>
      <p className="mt-1 text-sm text-text-muted">
        Update one or more fields. Only changed values will be sent.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="department" className="text-sm font-medium text-text-primary">
              Department
            </label>
            <select
              id="department"
              value={department}
              onChange={(event) => {
                const nextDepartment = event.target.value;
                setDepartment(nextDepartment);
                const options = designationsByDepartment[nextDepartment] ?? [];
                if (!options.includes(designation)) setDesignation(options[0] ?? "");
              }}
              className={fieldClassName}
            >
              <option value="">Not provided</option>
              {departments.map((value) => (
                <option key={value} value={value}>{value}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="designation" className="text-sm font-medium text-text-primary">
              Designation
            </label>
            <select
              id="designation"
              value={designation}
              onChange={(event) => setDesignation(event.target.value)}
              className={fieldClassName}
            >
              <option value="">Not provided</option>
              {designations.map((value) => (
                <option key={value} value={value}>{value}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="employmentType" className="text-sm font-medium text-text-primary">
              Employment type
            </label>
            <select
              id="employmentType"
              value={employmentType}
              onChange={(event) => setEmploymentType(event.target.value)}
              className={fieldClassName}
            >
              <option value="">Not provided</option>
              {employmentTypes.map((value) => (
                <option key={value} value={value}>{value}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="joiningDate" className="text-sm font-medium text-text-primary">
              Joining date
            </label>
            <DatePicker
              id="joiningDate"
              value={joiningDate}
              onChange={setJoiningDate}
              className="mt-1"
            />
          </div>

          <div>
            <label htmlFor="salary" className="text-sm font-medium text-text-primary">
              Salary
            </label>
            <input
              id="salary"
              type="number"
              min="0"
              step="1"
              value={salary}
              onChange={(event) => setSalary(event.target.value)}
              className={fieldClassName}
            />
          </div>
        </div>

        {(validationError || updateEmployment.isError) && (
          <p className="text-sm text-destructive" role="alert">
            {validationError || "Could not update employment details. Please try again."}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            nativeButton={false}
            render={<Link href="/admin/hrEmployees" />}
            disabled={updateEmployment.isPending}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={updateEmployment.isPending || !hasChanges}
          >
            {updateEmployment.isPending ? (
              <LoaderCircle aria-hidden="true" className="animate-spin" />
            ) : (
              <Save aria-hidden="true" />
            )}
            {updateEmployment.isPending ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </form>
    </section>
  );
}

function EditHrEmployeeContent() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const { data: employee, isLoading, error } = useUserById(id);

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-8">
      <PageBreadcrumb
        items={[
          { label: "HR Employees", href: "/admin/hrEmployees" },
          { label: "Edit HR employee" },
        ]}
      />

      <header>
        <h1 className="text-3xl font-bold text-foreground">Edit HR employee</h1>
      </header>

      {isLoading ? (
        <p className="text-paragraph">Loading employee...</p>
      ) : error || !employee ? (
        <p className="text-destructive" role="alert">Unable to load this employee.</p>
      ) : (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
          <ProfileSection employee={employee} />
          <EmploymentForm key={employee._id ?? employee.id} employee={employee} />
        </div>
      )}
    </div>
  );
}

export default function EditHrEmployeePage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-sm text-text-muted">Loading employee...</div>
      }
    >
      <EditHrEmployeeContent />
    </Suspense>
  );
}
