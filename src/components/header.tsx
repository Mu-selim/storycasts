'use client';

import { Capacitor } from '@capacitor/core';
import { useTranslations } from 'next-intl';

import { LocaleSwitcher, ThemeSwitcher } from '@/components';
import { useStore } from '@/store';

const platform = Capacitor.getPlatform();

export const Header = () => {
  const t = useTranslations();
  const { safeArea } = useStore();

  return (
    <div
      data-platform={platform}
      className="fixed top-[-1px] w-full border border-b-gray-300 dark:border-b-gray-100/20 z-30 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      style={{ paddingTop: `${safeArea.top}px` }}
    >
      <header className="w-full">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <div className="p-1 bg-gray-200 dark:bg-white rounded-lg select-none">
              <span className="aspect-square px-1 text-xl">🎧</span>
            </div>
            <h1 className="flex items-center gap-4 text-lg">
              <span className="font-bold">{t('metadata.title')}</span>
              <span className="hidden sm:block">{t('metadata.description')}</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <LocaleSwitcher />
            <ThemeSwitcher />
          </div>
        </div>
      </header>
    </div>
  );
};
