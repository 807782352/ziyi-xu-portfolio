import { useCallback, useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./context";
import { CONTENT } from "../content/content";

const STORAGE_KEY = "lang";

function getInitialLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "en" || saved === "zh") return saved;
  return navigator.language?.toLowerCase().startsWith("zh") ? "zh" : "en";
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  const toggleLang = useCallback(
    () => setLang((l) => (l === "en" ? "zh" : "en")),
    [],
  );

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t: CONTENT[lang] }),
    [lang, toggleLang],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}
