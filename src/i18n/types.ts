import type { Formats } from 'next-intl';
import { LOCALES } from "@/constants";

export type TTranslatorOptions = {
  locale: (typeof LOCALES)[number];
  namespace?: string;
};

export type TFormatOptions = {
  locale: (typeof LOCALES)[number];
  timeZone?: string;
  formats?: Formats; // optional global format presets
};
