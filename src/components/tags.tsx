'use client';

import { useTranslations } from 'next-intl';

import { Badge } from '@/components/ui/badge';

import { PODCASTS } from '@/data';
import { useStore } from '@/store';

const TAGS = new Set<string>(PODCASTS.flatMap((podcast) => podcast.tags));
const TAGS_ARRAY = Array.from(TAGS).sort((a, b) => a.localeCompare(b));

export const Tags = () => {
  const t = useTranslations();
  const { tags, addTag, removeTag, clearTags } = useStore();

  const handleTagClick = (tag: string) => {
    if (tags.includes(tag)) removeTag(tag);
    else addTag(tag);
  };

  return (
    <div className="flex item-center gap-4 container flex-wrap">
      <Badge
        className="cursor-pointer"
        dir="auto"
        onClick={clearTags}
        variant={tags.length === 0 ? 'default' : 'secondary'}
      >
        {t('all')}
      </Badge>
      {TAGS_ARRAY.map((tag, idx) => {
        return (
          <Badge
            key={tag + idx}
            className="cursor-pointer"
            dir="auto"
            onClick={() => handleTagClick(tag)}
            variant={tags.includes(tag) ? 'default' : 'secondary'}
          >
            #{tag}
          </Badge>
        );
      })}
    </div>
  );
};
