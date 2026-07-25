import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  LOCALES,
  TRANSLATIONS,
  type Locale,
  type Translations,
} from "./translations";

type I18nContextValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Translations;
  locales: typeof LOCALES;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === "fr" || stored === "en" || stored === "ja") return stored;
  } catch {
    // localStorage inaccessible (mode privé, SSR quirks)
  }
  if (typeof window.navigator !== "undefined") {
    const langs = window.navigator.languages ?? [window.navigator.language];
    for (const l of langs) {
      const code = l.toLowerCase().split("-")[0];
      if (code === "fr" || code === "en" || code === "ja") return code;
    }
  }
  return DEFAULT_LOCALE;
}

/**
 * Provider i18n minimaliste. On garde le même pattern que `useTheme` :
 * SSR retourne toujours la langue par défaut pour éviter les mismatches
 * d'hydratation, puis on synchronise avec localStorage / navigator au mount.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    setLocaleState(readStoredLocale());
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // noop
    }
    document.documentElement.lang = next;
  }, []);

  // Met à jour l'attribut lang dès qu'on est mounté (couvre aussi le cas
  // où l'utilisateur a déjà une langue stockée).
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t: TRANSLATIONS[locale] ?? TRANSLATIONS[DEFAULT_LOCALE],
      locales: LOCALES,
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within a <LanguageProvider>");
  }
  return ctx;
}

/** Hook de commodité : `const t = useT(); t.nav.home` */
export function useT(): Translations {
  return useI18n().t;
}
