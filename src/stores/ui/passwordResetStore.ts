import { create } from 'zustand';

interface PasswordResetState {
  email: string;
  verificationId: string | null;
  setResetRequest: (email: string, verificationId: string) => void;
  clearResetRequest: () => void;
}

export const usePasswordResetStore = create<PasswordResetState>((set) => ({
  email: '',
  verificationId: null,
  setResetRequest: (email, verificationId) => set({ email, verificationId }),
  clearResetRequest: () => set({ email: '', verificationId: null }),
}));
