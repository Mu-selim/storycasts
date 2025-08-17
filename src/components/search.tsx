'use client';

import { SearchIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Input } from '@/components/ui/input';

import { useStore } from '@/store';

export const Search = () => {
  const { searchKey, setSearchKey, dir } = useStore();
  const t = useTranslations('search');

  return (
    <div className="relative basis-full">
      <div className="absolute z-20 h-full flex items-center justify-center aspect-square">
        <SearchIcon className="size-5" />
      </div>
      <Input
        placeholder={t('placeholder')}
        value={searchKey}
        onChange={(e) => setSearchKey(e.target.value)}
        className="ps-10 py-6"
        dir={searchKey ? 'auto' : dir}
      />
    </div>
  );
};
