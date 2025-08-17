import type { Metadata } from 'next';

import type { TChildrenLocaleProp } from '@/app/[locale]/types';
import '@/app/globals.css';
import { LOCALES } from '@/constants';
import { getMessages, getTranslations } from '@/i18n';
import { LocaleLayout, SafeAreaLayout } from '@/layouts';
import { I18nProvider, ThemeProvider } from '@/providers';

export const generateStaticParams = async () => {
  return LOCALES.map((locale) => ({
    locale,
  }));
};

export const generateMetadata = async ({ params }: TChildrenLocaleProp): Promise<Metadata> => {
  const locale = (await params).locale;
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    title: t('title') as string,
    description: t('description') as string,
    authors: [
      {
        name: t('author') as string,
        url: 'muhammadselim.dev',
      },
    ],
  };
};

const RootLayout = async ({ children, params }: TChildrenLocaleProp) => {
  const locale = (await params).locale;
  const messages = await getMessages(locale);

  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body>
        <I18nProvider messages={messages} locale={locale}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <SafeAreaLayout>
              <LocaleLayout locale={locale}>{children}</LocaleLayout>
            </SafeAreaLayout>
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
};

export default RootLayout;
