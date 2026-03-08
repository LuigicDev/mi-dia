'use client'

import { useEffect, useState } from 'react'
import { getCurrentPhase } from '@/lib/tasks'
import { useSettings } from '@/context/SettingsContext'
import { Phase } from '@/lib/types'

export default function PhaseBanner() {
  const [phase, setPhase] = useState<Phase | null>(null)
  const { settings } = useSettings()

  useEffect(() => {
    if (!settings) return
    setPhase(getCurrentPhase(settings))
  }, [settings])

  if (!phase) return null

  return (
    <div className={`phase-banner phase--${phase.key}`}>
      <div className="phase-banner__icon">{phase.icon}</div>
      <div>
        <div className="phase-banner__name">{phase.name}</div>
        <div className="phase-banner__hint">{phase.hint}</div>
      </div>
    </div>
  )
}
