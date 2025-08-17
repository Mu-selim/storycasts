'use client';

import { NextIntlClientProvider } from 'next-intl';

import type { TI18nProviderProps } from '@/providers';

export const I18nProvider = ({ children, locale, messages, timeZone }: TI18nProviderProps) => {
  const tz = timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone;
  return (
    <NextIntlClientProvider locale={locale} messages={messages} timeZone={tz}>
      {children}
    </NextIntlClientProvider>
  );
};
