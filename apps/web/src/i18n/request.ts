import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const locale = cookieStore.get("locale")?.value ?? "vi";
  const supportedLocales = ["en", "vi"];
  const resolvedLocale = supportedLocales.includes(locale) ? locale : "vi";

  const messages = await import(`./messages.json`);

  return {
    locale: resolvedLocale,
    messages: messages.default[resolvedLocale as "en" | "vi"],
  };
});
