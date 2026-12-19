'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { LoaderCircle, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DatePicker } from '@/components/ui/date-picker';
import { useCreateHrEmployee } from '@/hooks/mutations/hr-employees.mutations';
import PageBreadcrumb from '@/components/common/page-breadcrumb';
import { useRouter } from 'next/navigation';
import type { EmploymentType } from '@/types/job.types';
import type {
  HrDepartment,
  HrDesignation,
} from '@/types/user.types';

const designationsByDepartment: Record<HrDepartment, HrDesignation[]> = {
  'Human Resources': ['HR Manager', 'HR Executive'],
  Recruitment: ['Recruitment Officer', 'Talent Acquisition Specialist'],
};

const employmentTypes: EmploymentType[] = [
  'full-time',
  'part-time',
  'contract',
  'internship',
  'remote',
];

const inputClassName =
  'mt-1 w-full rounded-md border border-border-default bg-surface-card px-3 py-2 text-text-primary placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

export default function AddEmployeePage() {
  const router = useRouter();
  const createEmployee = useCreateHrEmployee();
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [department, setDepartment] = useState<HrDepartment | ''>('');
  const [designation, setDesignation] = useState<HrDesignation | ''>('');
  const [employmentType, setEmploymentType] = useState<EmploymentType | ''>('');
  const [joiningDate, setJoiningDate] = useState('');
  const [salary, setSalary] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationError('');

    const trimmedEmail = email.trim();
    const trimmedFullName = fullName.trim();
    const parsedSalary = Number(salary);
    if (
      !trimmedEmail ||
      !trimmedFullName ||
      !department ||
      !designation ||
      !employmentType ||
      !joiningDate ||
      !salary ||
      !Number.isFinite(parsedSalary) ||
      parsedSalary < 0
    ) {
      setValidationError('Complete all fields and enter a valid salary.');
      return;
    }

    createEmployee.mutate(
      {
        email: trimmedEmail,
        fullName: trimmedFullName,
        department,
        designation,
        employmentType,
        joiningDate,
        salary: parsedSalary,
      },
      { onSuccess: () => router.push('/admin/hrEmployees') },
    );
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-8">
      <PageBreadcrumb
        items={[
          { label: 'HR Employees', href: '/admin/hrEmployees' },
          { label: 'Add Employee' },
        ]}
      />

      <header>
        <h1 className="text-3xl font-bold text-foreground">Add Employee</h1>
      </header>

      <form
        onSubmit={handleSubmit}
        className="grid gap-5 rounded-lg border border-border-default bg-surface-card p-6 shadow-gray sm:grid-cols-2"
      >
        <div className="sm:col-span-2">
          <label
            htmlFor="employeeFullName"
            className="text-sm font-medium text-text-primary"
          >
            Employee full name
          </label>
          <input
            id="employeeFullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            className={inputClassName}
          />
        </div>

        <div>
          <label
            htmlFor="employeeEmail"
            className="text-sm font-medium text-text-primary"
          >
            Email
          </label>
          <input
            id="employeeEmail"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="employeeDepartment" className="text-sm font-medium text-text-primary">
            Department
          </label>
          <select
            id="employeeDepartment"
            name="department"
            required
            value={department}
            onChange={(event) => {
              const nextDepartment = event.target.value as HrDepartment | '';
              setDepartment(nextDepartment);
              setDesignation('');
            }}
            className={inputClassName}
          >
            <option value="">Select department</option>
            <option value="Human Resources">Human Resources</option>
            <option value="Recruitment">Recruitment</option>
          </select>
        </div>

        <div>
          <label htmlFor="employeeDesignation" className="text-sm font-medium text-text-primary">
            Designation
          </label>
          <select
            id="employeeDesignation"
            name="designation"
            required
            disabled={!department}
            value={designation}
            onChange={(event) => setDesignation(event.target.value as HrDesignation | '')}
            className={inputClassName}
          >
            <option value="">Select designation</option>
            {department &&
              designationsByDepartment[department].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
          </select>
        </div>

        <div>
          <label htmlFor="employeeEmploymentType" className="text-sm font-medium text-text-primary">
            Employment type
          </label>
          <select
            id="employeeEmploymentType"
            name="employmentType"
            required
            value={employmentType}
            onChange={(event) => setEmploymentType(event.target.value as EmploymentType | '')}
            className={inputClassName}
          >
            <option value="">Select employment type</option>
            {employmentTypes.map((type) => (
              <option key={type} value={type}>
                {type.replace('-', ' ').replace(/^./, (letter) => letter.toUpperCase())}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="employeeJoiningDate" className="text-sm font-medium text-text-primary">
            Joining date
          </label>
          <DatePicker
            id="employeeJoiningDate"
            required
            value={joiningDate}
            onChange={setJoiningDate}
            className="mt-1"
          />
        </div>

        <div>
          <label htmlFor="employeeSalary" className="text-sm font-medium text-text-primary">
            Salary
          </label>
          <input
            id="employeeSalary"
            name="salary"
            type="number"
            min="0"
            step="1"
            required
            value={salary}
            onChange={(event) => setSalary(event.target.value)}
            className={inputClassName}
          />
        </div>

        {(validationError || createEmployee.isError) && (
          <p className="text-sm text-destructive" role="alert">
            {validationError ||
              'Could not add the employee. Please check the details and try again.'}
          </p>
        )}

        <div className="flex justify-end gap-3 sm:col-span-2">
          <Button
            type="button"
            variant="outline"
            nativeButton={false}
            render={<Link href="/admin/hrEmployees" />}
            disabled={createEmployee.isPending}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={createEmployee.isPending}>
            {createEmployee.isPending ? (
              <LoaderCircle aria-hidden="true" className="animate-spin" />
            ) : (
              <UserPlus aria-hidden="true" />
            )}
            {createEmployee.isPending ? 'Adding employee...' : 'Add Employee'}
          </Button>
        </div>
      </form>
    </div>
  );
}
