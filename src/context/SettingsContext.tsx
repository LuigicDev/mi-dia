'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { UserSettings } from '@/lib/types'
import { loadSettings, saveSettings } from '@/lib/settings'

interface SettingsContextValue {
  settings: UserSettings | null
  isLoaded: boolean
  saveUserSettings: (s: UserSettings) => void
}

const SettingsContext = createContext<SettingsContextValue | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<UserSettings | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setSettings(loadSettings())
    setIsLoaded(true)
  }, [])

  function saveUserSettings(s: UserSettings) {
    saveSettings(s)
    setSettings(s)
  }

  return (
    <SettingsContext.Provider value={{ settings, isLoaded, saveUserSettings }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider')
  return ctx
}
