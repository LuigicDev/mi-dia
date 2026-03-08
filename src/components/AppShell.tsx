'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useSettings } from '@/context/SettingsContext'
import BottomNav from './BottomNav'

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { settings, isLoaded } = useSettings()
  const router   = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isLoaded) return
    // Sin configuración → onboarding (excepto si ya está ahí)
    if (!settings && pathname !== '/onboarding') {
      router.replace('/onboarding')
    }
    // Ya configurado → no volver al onboarding
    if (settings && pathname === '/onboarding') {
      router.replace('/tareas')
    }
  }, [isLoaded, settings, pathname, router])

  // Pantalla de carga: coffee background para evitar flash blanco
  if (!isLoaded) {
    return <div style={{ minHeight: '100dvh', background: 'var(--coffee)' }} />
  }

  const showNav = !!settings && pathname !== '/onboarding'

  return (
    <>
      {children}
      {showNav && <BottomNav />}
    </>
  )
}
