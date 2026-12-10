import {
  createContext,
  useCallback,
  useLayoutEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import { translations, type Language } from './index'
import type { LocaleMessages } from './translations/en'

const STORAGE_KEY = 'mnu-academic-guide-language'

type LocalizationContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  t: LocaleMessages
}

export const LocalizationContext =
  createContext<LocalizationContextValue | null>(null)

function getInitialLanguage(): Language {
  return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'ar'
}

export function LocalizationProvider({ children }: PropsWithChildren) {
  const [language, setCurrentLanguage] = useState<Language>(getInitialLanguage)

  const setLanguage = useCallback((nextLanguage: Language) => {
    setCurrentLanguage(nextLanguage)
  }, [])

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    window.localStorage.setItem(STORAGE_KEY, language)
  }, [language])

  const value = useMemo(
    () => ({ language, setLanguage, t: translations[language] }),
    [language, setLanguage],
  )

  return (
    <LocalizationContext.Provider value={value}>
      {children}
    </LocalizationContext.Provider>
  )
}
