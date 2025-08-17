import { createFormatter } from 'next-intl';

import type { TFormatOptions } from '@/i18n';

export async function getFormatter({ locale, timeZone, formats }: TFormatOptions) {
  const formatter = createFormatter({ locale, timeZone, formats });
  return formatter;
}
