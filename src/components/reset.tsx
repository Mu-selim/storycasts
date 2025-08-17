'use client';

import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';

import { useStore } from '@/store';

export const Reset = () => {
  const t = useTranslations();
  const { reset } = useStore();

  return (
    <div className=''>
      <Button variant="outline" className="w-full cursor-pointer sm:py-6" onClick={reset}>
        {t('reset')}
      </Button>
    </div>
  );
};
