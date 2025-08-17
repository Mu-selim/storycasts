import type { TCurrentPlayingSlice } from './slices/current-playing-slice';
import type { TLocaleSlice } from './slices/locale-slice';
import type { TPodcastsSlice } from './slices/podcasts-slice';
import type { TSafeAreaSlice } from './slices/safe-area-slice';
import type { TSearchSlice } from './slices/search-slice';
import type { TTagsSlice } from './slices/tags-slice';

export type TStore = TSafeAreaSlice & TLocaleSlice & TSearchSlice & TPodcastsSlice & TCurrentPlayingSlice & TTagsSlice;
