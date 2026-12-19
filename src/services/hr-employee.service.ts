import api from '@/lib/axios';
import type {
  CreateHrEmployeePayload,
  UpdateHrEmploymentPayload,
} from '@/types/user.types';

export const hrEmployeeService = {
  create: async (payload: CreateHrEmployeePayload): Promise<void> => {
    await api.post('auth/create-hr', payload);
  },

  updateEmployment: async (
    payload: UpdateHrEmploymentPayload,
  ): Promise<void> => {
    await api.patch('/employement', payload);
  },
};
