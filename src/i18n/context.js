import { createContext, useContext } from "react";

export const LanguageContext = createContext(null);

/** Returns { lang, setLang, toggleLang, t } where `t` is the content for the current language. */
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
