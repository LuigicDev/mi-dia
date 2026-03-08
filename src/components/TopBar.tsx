'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { formatDate } from '@/lib/tasks'
import { useSettings } from '@/context/SettingsContext'

interface TopBarProps {
  pct: number
}

export default function TopBar({ pct }: TopBarProps) {
  const [date, setDate] = useState('')
  const { settings } = useSettings()

  useEffect(() => {
    setDate(formatDate())
  }, [])

  // SVG ring: circumference of r=17 is ~106.8
  const CIRC   = 106.8
  const offset = CIRC - (CIRC * pct) / 100
  const title  = settings?.name ? `Hola, ${settings.name} ☕` : 'Mi Día ☕'

  return (
    <div className="topbar">
      <div>
        <div className="topbar__title">{title}</div>
        <div className="topbar__sub">{date}</div>
      </div>

      <div className="topbar__right">
        <div className="ring-wrap">
          <svg width="42" height="42" viewBox="0 0 42 42">
            <circle className="ring-bg" cx="21" cy="21" r="17" />
            <circle
              className="ring-fg"
              cx="21"
              cy="21"
              r="17"
              strokeDasharray={CIRC}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="ring-pct">{pct}%</div>
        </div>

        <Link href="/ajustes" className="topbar__gear" aria-label="Ajustes">
          ⚙
        </Link>
      </div>
    </div>
  )
}
