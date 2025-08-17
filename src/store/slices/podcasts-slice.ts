import { StateCreator } from 'zustand';

import { PODCASTS } from '@/data';
import type { TPodcast } from '@/data/types';

export type TPodcastsState = {
  podcasts: TPodcast[];
};

export type TPodcastsActions = {
  setPodcasts: (searchKey: string | null, tags: string[]) => void;
  reset: () => void;
};

export type TPodcastsSlice = TPodcastsState & TPodcastsActions;

export const initialPodcastsState: TPodcastsState = {
  podcasts: PODCASTS,
};
export const createPodcastsSlice: StateCreator<TPodcastsSlice> = (set) => ({
  ...initialPodcastsState,
  setPodcasts: (searchKey, tags) => {
    if (!searchKey && tags.length === 0) {
      set({ podcasts: initialPodcastsState.podcasts });
      return;
    }

    const filteredPodcasts = initialPodcastsState.podcasts.filter((podcast) => {
      const matchesSearch = searchKey
        ? podcast.title.en.toLowerCase().includes(searchKey.toLowerCase()) ||
          podcast.description.en.toLowerCase().includes(searchKey.toLowerCase())
        : true;
      const matchesTags = tags.length ? tags.every((tag) => podcast.tags.includes(tag)) : true;

      return matchesSearch && matchesTags;
    });
    set((state) => ({ ...state, podcasts: filteredPodcasts }));
  },
  reset: () => set({ podcasts: initialPodcastsState.podcasts }),
});
