import type { StateCreator } from 'zustand';

export type TSearchState = {
  searchKey: string;
};

export type TSearchActions = {
  setSearchKey: (searchKey: string) => void;
};

export type TSearchSlice = TSearchState & TSearchActions;

export const initialSearchState: TSearchState = {
  searchKey: '',
};
export const createSearchSlice: StateCreator<TSearchSlice> = (set) => ({
  ...initialSearchState,
  setSearchKey: (searchKey) => {
    set((state => ({ ...state, searchKey })));
  },
});
