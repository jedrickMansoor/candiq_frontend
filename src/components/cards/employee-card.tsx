'use client';

import { MoreVertical } from 'lucide-react';
import Pill from '@/components/pills/pill';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/shared/avatar';
import type { PillTheme } from '@/components/pills/pill';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useUpdateHrEmployment } from '@/hooks/mutations/hr-employees.mutations';
import { useUpdateUserRole } from '@/hooks/mutations/users.mutations';
import { useSendMessage } from '@/hooks/mutations/chat.mutations';
import type { EmploymentStatus, User } from '@/types/auth.types';

interface EmployeeCardProps {
  employee: User;
  onEditDetails?: () => void;
}

const employmentStatuses: EmploymentStatus[] = ['active', 'on-leave', 'terminated'];
const employmentStatusLabels: Record<EmploymentStatus, string> = {
  active: 'Active',
  'on-leave': 'On leave',
  terminated: 'Terminated',
};

export default function EmployeeCard({
  employee,
  onEditDetails,
}: EmployeeCardProps) {
  const updateEmploymentStatus = useUpdateHrEmployment();
  const updateUserRole = useUpdateUserRole();
  const sendMessage = useSendMessage();
  const name = employee.profile?.fullName?.trim() ?? '';
  const image = employee.profile?.profilePicture?.trim();
  const employment = employee.employment;
  const employmentStatus = employment?.employmentStatus;
  const userId = employee._id ?? employee.id;
  const employmentStatusThemes: Record<string, PillTheme> = {
    active: 'green',
    'on-leave': 'yellow',
    terminated: 'red',
  };

  return (
    <article className="flex flex-col items-center rounded-xl border border-border-default bg-surface-card p-4 text-center">
      <div className="mb-4 flex w-full items-center justify-between">
        <Pill
          text={employee.role === 'user' ? 'User' : employmentStatus?.replace('-', ' ') ?? 'Unknown'}
          type="doted"
          theme={employee.role === 'user' ? 'blue' : employmentStatus ? employmentStatusThemes[employmentStatus] : 'gray'}
        />
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`More options for ${name || 'employee'}`}
              >
                <MoreVertical aria-hidden="true" />
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-52">
            {employee.role === 'user' ? (
              <DropdownMenuGroup>
                <DropdownMenuLabel>User account</DropdownMenuLabel>
                <DropdownMenuItem
                  disabled={!userId || updateUserRole.isPending}
                  onClick={() => userId && updateUserRole.mutate({ id: userId, role: 'hr' })}
                >
                  Promote to HR
                </DropdownMenuItem>
              </DropdownMenuGroup>
            ) : (
              <>
                <DropdownMenuItem disabled={!onEditDetails} onClick={onEditDetails}>
                  Edit details
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Employment status</DropdownMenuLabel>
                  {employmentStatuses.map((status) => {
                    const isCurrent = status === employmentStatus;
                    const isTerminal = employmentStatus === 'terminated';

                    return (
                      <DropdownMenuItem
                        key={status}
                        disabled={
                          !userId ||
                          updateEmploymentStatus.isPending ||
                          isCurrent ||
                          (isTerminal && status !== 'terminated')
                        }
                        variant={status === 'terminated' ? 'destructive' : 'default'}
                        onClick={() =>
                          userId &&
                          updateEmploymentStatus.mutate({ userId, employmentStatus: status })
                        }
                      >
                        {employmentStatusLabels[status]}
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuGroup>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Avatar
        name={name || 'Employee'}
        imageUrl={image}
        size={80}
        themeColor="gray"
      />

      <h2 className="mt-3 text-base font-semibold text-foreground">
        {name || 'Unnamed employee'}
      </h2>
      <p className="mt-1 text-sm text-text-muted">
        {employment?.designation ?? 'Designation not provided'}{' '}
        <span aria-hidden="true">|</span>{' '}
        {employment?.employmentType ?? 'Employment type not provided'}
      </p>
      {employee.hasMessage === false && userId && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-4"
          disabled={sendMessage.isPending}
          onClick={() =>
            sendMessage.mutate({
              recipientId: userId,
              content: 'Hello',
            })
          }
        >
          {sendMessage.isPending ? 'Sending...' : 'Say hi!'}
        </Button>
      )}
      {updateEmploymentStatus.isError && (
        <p className="mt-3 text-sm text-destructive" role="alert">
          Could not update employment status.
        </p>
      )}
      {updateUserRole.isError && (
        <p className="mt-3 text-sm text-destructive" role="alert">
          Could not promote this user to HR.
        </p>
      )}
      {sendMessage.isError && (
        <p className="mt-3 text-sm text-destructive" role="alert">
          Could not send the message.
        </p>
      )}
    </article>
  );
}
