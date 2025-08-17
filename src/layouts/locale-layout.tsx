'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import type { TChildrenProp, TLocaleProp } from '@/app/[locale]/types';
import { useStore } from '@/store';

type TChildrenLocaleProp = TChildrenProp & TLocaleProp;
export const LocaleLayout = ({ children, locale }: TChildrenLocaleProp) => {
  const router = useRouter();
  const [mount, setMount] = useState(false);
  const { locale: savedLocale, reset } = useStore();

  useEffect(() => {
    if (locale !== savedLocale) router.push(`/${savedLocale}`);
    reset();
    setMount(true);
  }, [locale, reset, router, savedLocale]);

  if (!mount) return null;
  return children;
};
