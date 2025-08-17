'use client';

import { useMemo } from 'react';

import { CardDisplay } from '@/components';
import { useStore } from '@/store';

export const Grid = () => {
  const { podcasts, searchKey, tags } = useStore();
  const filteredPodcasts = useMemo(() => {
    if (!searchKey && tags.length === 0) return podcasts;

    const lowerSearchKey = searchKey.toLowerCase();
    const res = podcasts.filter((podcast) => {
      const isTitleMatched =
        podcast.title.ar.toLocaleLowerCase().includes(lowerSearchKey) ||
        podcast.title.en.toLocaleLowerCase().includes(lowerSearchKey);

      const isTagMatched = tags.length === 0 || tags.some((tag) => podcast.tags.includes(tag));

      return isTitleMatched && isTagMatched;
    });

    return res;
  }, [podcasts, searchKey, tags]);

  if (podcasts.length === 0) return <div className="container grid">No podcasts available</div>;
  return (
    <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredPodcasts.map((podcast) => {
        return <CardDisplay key={podcast.id} {...podcast} />;
      })}
    </div>
  );
};
