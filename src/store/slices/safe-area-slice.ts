import type { StateCreator } from 'zustand';

export type TSafeAreaState = {
  safeArea: { top: number; right: number; bottom: number; left: number; statusBarHeight: number };
};

export type TSafeAreActions = {
  setSafeArea: (safeArea: TSafeAreaState) => void;
};

export type TSafeAreaSlice = TSafeAreaState & TSafeAreActions;

export const initialSafeAreaState: TSafeAreaState = {
  safeArea: { top: 0, right: 0, bottom: 0, left: 0, statusBarHeight: 0 },
};
export const createSafeAreaSlice: StateCreator<TSafeAreaSlice> = (set) => ({
  ...initialSafeAreaState,
  setSafeArea: ({ safeArea }) => set((state) => ({ ...state, safeArea: { ...safeArea } })),
});
