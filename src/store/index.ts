import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { createCurrentPlayingSlice } from './slices/current-playing-slice';
import { createLocaleSlice } from './slices/locale-slice';
import { createPodcastsSlice } from './slices/podcasts-slice';
import { createSafeAreaSlice } from './slices/safe-area-slice';
import { createSearchSlice } from './slices/search-slice';
import { createTagsSlice } from './slices/tags-slice';
import type { TStore } from './types';

export const useStore = create<TStore>()(
  persist(
    (...a) => ({
      ...createLocaleSlice(...a),
      ...createSafeAreaSlice(...a),
      ...createSearchSlice(...a),
      ...createPodcastsSlice(...a),
      ...createCurrentPlayingSlice(...a),
      ...createTagsSlice(...a),
    }),
    { name: 'storycasts' }
  )
);
