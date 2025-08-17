import { createTranslator } from 'next-intl';

import type { TTranslatorOptions } from '@/i18n';

export const getTranslations = async ({ locale, namespace }: TTranslatorOptions) => {
  const messagesModule = await import(`./messages/${locale}.json`);
  const translator = createTranslator({
    locale,
    messages: messagesModule.default,
    namespace,
  });

  return translator.rich;
};
