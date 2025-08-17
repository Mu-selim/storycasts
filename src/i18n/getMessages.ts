export const getMessages = async (locale: string) => {
  const messageModule = await import(`@/i18n/messages/${locale}.json`);
  return messageModule.default;
};
