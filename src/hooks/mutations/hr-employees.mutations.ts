import { useMutation, useQueryClient } from '@tanstack/react-query';
import { hrEmployeeService } from '@/services/hr-employee.service';
import type { EmploymentStatus } from '@/types/auth.types';
import type {
  CreateHrEmployeePayload,
  UpdateHrEmploymentPayload,
} from '@/types/user.types';

export const useCreateHrEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateHrEmployeePayload) =>
      hrEmployeeService.create(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};

export const useUpdateHrEmployment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateHrEmploymentPayload) =>
      hrEmployeeService.updateEmployment(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
};
