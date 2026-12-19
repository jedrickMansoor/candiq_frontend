'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import EmployeeCard from '@/components/cards/employee-card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useUsers } from '@/hooks/queries/users.queries';
import type { EmploymentType } from '@/types/job.types';

const employmentTypes: EmploymentType[] = [
  'full-time',
  'part-time',
  'contract',
  'internship',
  'remote',
];

export default function AdminHrEmployeesPage() {
  const [search, setSearch] = useState('');
  const [role, setRole] = useState<'hr' | 'user'>('hr');
  const [employmentType, setEmploymentType] = useState<EmploymentType | ''>('');
  const router = useRouter();
  const { data, isLoading, error } = useUsers({
    role,
    search: search.trim() || undefined,
    employmentType: employmentType || undefined,
  });
  const employees = data?.users ?? [];

  return (
    <div className="p-8">
      <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold text-foreground">{role === 'hr' ? 'HR Employees' : 'Users'}</h1>
          <div className="flex gap-2">
            <Button type="button" variant={role === 'hr' ? 'default' : 'outline'} size="sm" onClick={() => setRole('hr')}>
              HR Employees
            </Button>
            <Button type="button" variant={role === 'user' ? 'default' : 'outline'} size="sm" onClick={() => setRole('user')}>
              Users
            </Button>
          </div>
        </div>
        {role === 'hr' && (
            <Button
              type="button"
              className="bg-black text-white hover:bg-neutral-800"
              onClick={() => router.push('/admin/hrEmployees/addEmployee')}
            >
              <Plus aria-hidden="true" />
              Add Employee
            </Button>
        )}
      </header>

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={`Search ${role === 'hr' ? 'employees' : 'users'} by name`}
          aria-label={`Search ${role === 'hr' ? 'employees' : 'users'} by name`}
          className="min-w-0 rounded-lg border border-border px-4 py-2 text-foreground outline-none focus:border-primary lg:w-80"
        />
        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
          <Button
            type="button"
            size="sm"
            variant={employmentType === '' ? 'default' : 'outline'}
            onClick={() => setEmploymentType('')}
          >
            All
          </Button>
          {employmentTypes.map((type) => (
            <Button
              key={type}
              type="button"
              size="sm"
              variant={employmentType === type ? 'default' : 'outline'}
              onClick={() => setEmploymentType(type)}
            >
              {type.replace('-', ' ')}
            </Button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          aria-busy="true"
          aria-label={`Loading ${role === 'hr' ? 'HR employees' : 'users'}`}
        >
          {Array.from({ length: 8 }).map((_, index) => (
            <article
              key={index}
              className="flex flex-col items-center rounded-xl border border-border-default bg-surface-card p-4"
            >
              <div className="mb-4 flex w-full items-center justify-between">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="size-8 rounded-md" />
              </div>
              <Skeleton className="size-20 rounded-full" />
              <Skeleton className="mt-3 h-5 w-32" />
              <Skeleton className="mt-2 h-4 w-40" />
            </article>
          ))}
        </div>
      ) : error ? (
        <p className="text-red-500">Error loading {role === 'hr' ? 'HR employees' : 'users'}</p>
      ) : employees.length === 0 ? (
        <p className="py-8 text-center text-paragraph">No {role === 'hr' ? 'HR employees' : 'users'} found</p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {employees.map((employee) => (
            <EmployeeCard
              key={employee._id ?? employee.id ?? employee.email}
              employee={employee}
              onEditDetails={role === 'hr' ? () => router.push(
                `/admin/hrEmployees/${employee._id ?? employee.id}/edit`,
              ) : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
