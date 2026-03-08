import type { Metadata, Viewport } from 'next'
import '../styles/globals.css'
import { TasksProvider } from '@/context/TasksContext'
import { SettingsProvider } from '@/context/SettingsContext'
import AppShell from '@/components/AppShell'

export const metadata: Metadata = {
  title: 'Mi Día',
  description: 'Tu sistema de gestión del tiempo',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Mi Día',
  },
}

export const viewport: Viewport = {
  themeColor: '#3E2723',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SettingsProvider>
          <TasksProvider>
            <AppShell>{children}</AppShell>
          </TasksProvider>
        </SettingsProvider>
      </body>
    </html>
  )
}
