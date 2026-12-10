import { useContext } from 'react'
import { LocalizationContext } from './LocalizationProvider'

export function useTranslation() {
  const localization = useContext(LocalizationContext)

  if (!localization) {
    throw new Error(
      'useTranslation must be used within a LocalizationProvider.',
    )
  }

  return localization
}
