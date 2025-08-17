import { StateCreator } from 'zustand';

export type TTagsState = {
  tags: string[];
};

export type TTagsActions = {
  addTag: (tag: string) => void;
  removeTag: (tag: string) => void;
  clearTags: () => void;
};

export type TTagsSlice = TTagsState & TTagsActions;

export const initialTagsState: TTagsState = {
  tags: [],
};
export const createTagsSlice: StateCreator<TTagsSlice> = (set) => ({
  ...initialTagsState,
  addTag: (tag) => {
    set((state) => {
      const newTags = [...state.tags, tag];
      const uniqueTags = Array.from(new Set(newTags));
      return { ...state, tags: uniqueTags };
    });
  },
  removeTag: (tag) => {
    set((state) => {
      const newTags = state.tags.filter((t) => t !== tag);
      return { ...state, tags: newTags };
    });
  },
  clearTags: () => {
    set((state) => ({ ...state, ...initialTagsState }));
  },
});
