"use client";

import {
  createElement,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import {
  Banknote,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  LoaderCircle,
  Plus,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { FloatingInput } from "@/components/ui/floating-input";
import PageBreadcrumb from "@/components/common/page-breadcrumb";
import type { CreateJobPayload, EmploymentType } from "@/types/job.types";

interface JobFormValues {
  title: string;
  description: string;
  requirements: string;
  responsibilities: string;
  department: string;
  employmentType: string;
  location: string;
  salaryMin: string;
  salaryMax: string;
  currency: string;
  experienceMin: string;
  experienceMax: string;
  skills: string;
  vacancies: string;
  deadline: string;
}

interface JobFormProps {
  initialValues?: Partial<CreateJobPayload>;
  onSubmit: (payload: CreateJobPayload) => void;
  isSubmitting: boolean;
  errorMessage?: string;
  cancelHref?: string;
  pageTitle?: string;
  pageDescription?: string;
  submitLabel?: string;
  submittingLabel?: string;
  isMultiStep?: boolean;
}

const inputClassName =
  "mt-1 w-full rounded-md border border-border-default bg-surface-card px-3 py-2 text-text-primary placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

function getDateInputValue(value?: Date) {
  if (!value) return "";

  const date = new Date(value instanceof Date ? value.getTime() : String(value));
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

function getFormValues(initialValues?: Partial<CreateJobPayload>): JobFormValues {
  return {
    title: initialValues?.title ?? "",
    description: initialValues?.description ?? "",
    requirements: initialValues?.requirements?.join("\n") ?? "",
    responsibilities: initialValues?.responsibilities?.join("\n") ?? "",
    department: initialValues?.department ?? "",
    employmentType: initialValues?.employmentType ?? "",
    location: initialValues?.location ?? "",
    salaryMin: initialValues?.salary?.min?.toString() ?? "",
    salaryMax: initialValues?.salary?.max?.toString() ?? "",
    currency: initialValues?.salary?.currency ?? "PKR",
    experienceMin: initialValues?.experience?.min?.toString() ?? "",
    experienceMax: initialValues?.experience?.max?.toString() ?? "",
    skills: initialValues?.skills?.join("\n") ?? "",
    vacancies: initialValues?.vacancies?.toString() ?? "",
    deadline: getDateInputValue(initialValues?.deadline),
  };
}

function FormField({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-text-primary">
        {label}
      </label>
      {children}
    </div>
  );
}

function parseLines(value: string) {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function isEmploymentType(value: string): value is EmploymentType {
  return [
    "full-time",
    "part-time",
    "contract",
    "internship",
    "remote",
  ].includes(value);
}

export default function JobForm({
  initialValues,
  onSubmit,
  isSubmitting,
  errorMessage,
  cancelHref = "/admin/jobs",
  pageTitle = "Add Job",
  pageDescription = "Enter the details for the new job listing.",
  submitLabel = "Create Job",
  submittingLabel = "Creating...",
  isMultiStep = false,
}: JobFormProps) {
  const [values, setValues] = useState(() => getFormValues(initialValues));
  const [validationError, setValidationError] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const steps = [
    "Job details",
    "Compensation and experience",
    "Requirements, responsibilities, and skills",
  ];
  const stepIcons = [BriefcaseBusiness, Banknote, CircleHelp];

  const updateValue = <K extends keyof JobFormValues>(
    key: K,
    value: JobFormValues[K],
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const validateStep = () => {
    setValidationError("");

    if (currentStep === 0) {
      const requiredText = [
        values.title,
        values.description,
        values.department,
        values.location,
        values.vacancies,
        values.deadline,
      ];
      if (requiredText.some((value) => !value.trim())) {
        setValidationError("Complete all required job details.");
        return false;
      }
      if (!isEmploymentType(values.employmentType)) {
        setValidationError("Select an employment type.");
        return false;
      }
    }

    if (currentStep === 1) {
      const requiredText = [
        values.salaryMin,
        values.salaryMax,
        values.currency,
        values.experienceMin,
        values.experienceMax,
      ];
      if (requiredText.some((value) => !value.trim())) {
        setValidationError("Complete all compensation and experience fields.");
        return false;
      }
    }

    if (currentStep === 2) {
      if (
        !parseLines(values.requirements).length ||
        !parseLines(values.responsibilities).length ||
        !parseLines(values.skills).length
      ) {
        setValidationError(
          "Add at least one requirement, responsibility, and skill.",
        );
        return false;
      }
    }

    return true;
  };

  const goToNextStep = () => {
    if (validateStep()) {
      setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationError("");

    const requiredText = [
      values.title,
      values.description,
      values.department,
      values.location,
      values.currency,
    ];
    if (requiredText.some((value) => !value.trim())) {
      setValidationError("Complete all required job details.");
      return;
    }

    if (!isEmploymentType(values.employmentType)) {
      setValidationError("Select an employment type.");
      return;
    }
    const employmentType = values.employmentType;

    const currency = values.currency.trim().toUpperCase();
    if (!/^[A-Z]{3}$/.test(currency)) {
      setValidationError("Enter a valid three-letter currency code.");
      return;
    }

    const requirements = parseLines(values.requirements);
    const responsibilities = parseLines(values.responsibilities);
    const skills = parseLines(values.skills);
    if (!requirements.length || !responsibilities.length || !skills.length) {
      setValidationError(
        "Add at least one requirement, responsibility, and skill.",
      );
      return;
    }

    const salaryMin = Number(values.salaryMin);
    const salaryMax = Number(values.salaryMax);
    const experienceMin = Number(values.experienceMin);
    const experienceMax = Number(values.experienceMax);
    const vacancies = Number(values.vacancies);

    if (
      !Number.isFinite(salaryMin) ||
      !Number.isFinite(salaryMax) ||
      salaryMin < 0 ||
      salaryMax < salaryMin
    ) {
      setValidationError("Enter a valid salary range.");
      return;
    }

    if (
      !Number.isFinite(experienceMin) ||
      !Number.isFinite(experienceMax) ||
      experienceMin < 0 ||
      experienceMax < experienceMin
    ) {
      setValidationError("Enter a valid experience range.");
      return;
    }

    if (!Number.isInteger(vacancies) || vacancies < 1) {
      setValidationError("Vacancies must be a whole number greater than zero.");
      return;
    }

    const deadline = new Date(`${values.deadline}T00:00:00.000Z`);
    if (!values.deadline || Number.isNaN(deadline.getTime())) {
      setValidationError("Select a valid application deadline.");
      return;
    }

    const payload: CreateJobPayload = {
      title: values.title.trim(),
      description: values.description.trim(),
      requirements,
      responsibilities,
      department: values.department.trim(),
      employmentType,
      location: values.location.trim(),
      salary: {
        min: salaryMin,
        max: salaryMax,
        currency,
      },
      experience: {
        min: experienceMin,
        max: experienceMax,
      },
      skills,
      vacancies,
      deadline,
    };

    onSubmit(payload);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-8">
      <PageBreadcrumb
        items={[
          { label: "Jobs", href: cancelHref },
          { label: pageTitle },
        ]}
      />

      <header>
        <h1 className="text-3xl font-bold text-foreground">{pageTitle}</h1>
        <p className="mt-2 text-paragraph">{pageDescription}</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        {isMultiStep && (
          <div>
            <ol className="flex flex-wrap items-center justify-center gap-2 text-sm">
              {steps.map((step, index) => (
                <li
                  key={step}
                  className={`flex items-center gap-2 ${
                    index === currentStep
                      ? "font-medium text-black"
                      : "text-gray-400"
                  }`}
                >
                  {createElement(stepIcons[index], {
                    "aria-hidden": true,
                    size: 16,
                  })}
                  {step}
                  {index < steps.length - 1 && (
                    <span aria-hidden="true">-</span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )}

        {(!isMultiStep || currentStep === 0) && (
        <section className="space-y-4 rounded-lg border border-border-default bg-surface-card p-6">
          <h2 className="text-lg font-semibold text-text-primary">
            Job details
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <FloatingInput
              id="title"
              label="Job title"
              required
              value={values.title}
              onChange={(event) => updateValue("title", event.target.value)}
            />
            <FloatingInput
              id="department"
              label="Department"
              required
              value={values.department}
              onChange={(event) =>
                updateValue("department", event.target.value)
              }
            />
            <FloatingInput
              id="location"
              label="Location"
              required
              value={values.location}
              onChange={(event) =>
                updateValue("location", event.target.value)
              }
            />
            <FloatingInput
              id="vacancies"
              label="Vacancies"
              type="number"
              min="1"
              step="1"
              required
              value={values.vacancies}
              onChange={(event) =>
                updateValue("vacancies", event.target.value)
              }
            />
            <FormField id="employmentType" label="Employment type">
              <select
                id="employmentType"
                required
                value={values.employmentType}
                onChange={(event) =>
                  updateValue("employmentType", event.target.value)
                }
                className={inputClassName}
              >
                <option value="">Select employment type</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
                <option value="remote">Remote</option>
              </select>
            </FormField>
            <FormField id="deadline" label="Application deadline">
              <DatePicker
                id="deadline"
                required
                value={values.deadline}
                onChange={(value) => updateValue("deadline", value)}
                className="mt-1 px-3 py-2 has-data-[icon=inline-end]:pr-3"
              />
            </FormField>
          </div>
          <FormField id="description" label="Description">
            <textarea
              id="description"
              required
              rows={5}
              value={values.description}
              onChange={(event) =>
                updateValue("description", event.target.value)
              }
              className={inputClassName}
            />
          </FormField>
        </section>
        )}

        {(!isMultiStep || currentStep === 1) && (
        <section className="space-y-4 rounded-lg border border-border-default bg-surface-card p-6">
          <h2 className="text-lg font-semibold text-text-primary">
            Compensation and experience
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <FloatingInput
              id="salaryMin"
              label="Minimum salary"
              type="number"
              min="0"
              step="1"
              required
              value={values.salaryMin}
              onChange={(event) =>
                updateValue("salaryMin", event.target.value)
              }
            />
            <FloatingInput
              id="salaryMax"
              label="Maximum salary"
              type="number"
              min="0"
              step="1"
              required
              value={values.salaryMax}
              onChange={(event) =>
                updateValue("salaryMax", event.target.value)
              }
            />
            <FloatingInput
              id="currency"
              label="Currency"
              required
              maxLength={3}
              value={values.currency}
              onChange={(event) =>
                updateValue("currency", event.target.value)
              }
            />
            <FloatingInput
              id="experienceMin"
              label="Minimum experience (years)"
              type="number"
              min="0"
              step="1"
              required
              value={values.experienceMin}
              onChange={(event) =>
                updateValue("experienceMin", event.target.value)
              }
            />
            <FloatingInput
              id="experienceMax"
              label="Maximum experience (years)"
              type="number"
              min="0"
              step="1"
              required
              value={values.experienceMax}
              onChange={(event) =>
                updateValue("experienceMax", event.target.value)
              }
            />
          </div>
        </section>
        )}

        {(!isMultiStep || currentStep === 2) && (
        <section className="space-y-4 rounded-lg border border-border-default bg-surface-card p-6">
          <h2 className="text-lg font-semibold text-text-primary">
            Requirements, responsibilities, and skills
          </h2>
          <p className="text-sm text-paragraph">
            Enter one item per line.
          </p>
          <FormField id="requirements" label="Requirements">
            <textarea
              id="requirements"
              required
              rows={5}
              value={values.requirements}
              onChange={(event) =>
                updateValue("requirements", event.target.value)
              }
              className={inputClassName}
            />
          </FormField>
          <FormField id="responsibilities" label="Responsibilities">
            <textarea
              id="responsibilities"
              required
              rows={5}
              value={values.responsibilities}
              onChange={(event) =>
                updateValue("responsibilities", event.target.value)
              }
              className={inputClassName}
            />
          </FormField>
          <FormField id="skills" label="Skills">
            <textarea
              id="skills"
              required
              rows={4}
              value={values.skills}
              onChange={(event) => updateValue("skills", event.target.value)}
              className={inputClassName}
            />
          </FormField>
        </section>
        )}

        {(validationError || errorMessage) && (
          <p className="text-sm text-destructive" role="alert">
            {validationError ||
              errorMessage}
          </p>
        )}

        <div className="flex flex-wrap justify-end gap-3">
          {isMultiStep && currentStep > 0 && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setValidationError("");
                setCurrentStep((step) => Math.max(step - 1, 0));
              }}
              disabled={isSubmitting}
            >
              <ChevronLeft aria-hidden="true" />
              Previous
            </Button>
          )}
          <Button
            type="button"
            variant="outline"
            nativeButton={false}
            render={<Link href={cancelHref} />}
            disabled={isSubmitting}
          >
            <X aria-hidden="true" />
            Cancel
          </Button>
          {isMultiStep && currentStep < steps.length - 1 ? (
            <Button type="button" onClick={goToNextStep}>
              Next
              <ChevronRight aria-hidden="true" />
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <LoaderCircle aria-hidden="true" className="animate-spin" />
              ) : (
                <Plus aria-hidden="true" />
              )}
              {isSubmitting ? submittingLabel : submitLabel}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
