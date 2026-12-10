import { ar } from './translations/ar'
import { en, type LocaleMessages } from './translations/en'

export type Language = 'ar' | 'en'

export const translations: Record<Language, LocaleMessages> = { ar, en }
