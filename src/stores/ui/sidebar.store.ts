import { create } from 'zustand';

interface SidebarState {
  expand: boolean;
  toggleExpand: () => void;
  setExpand: (expand: boolean) => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  expand: false,
  toggleExpand: () => set((state) => ({ expand: !state.expand })),
  setExpand: (expand) => set({ expand }),
}));
