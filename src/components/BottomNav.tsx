'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_ITEMS = [
  { href: '/tareas',  icon: '📋', label: 'Tareas'    },
  { href: '/guia',    icon: '🗺',  label: 'Mi Guía'   },
  { href: '/matriz',  icon: '🎯',  label: 'Prioridad' },
  { href: '/reglas',  icon: '⚡',  label: 'Reglas'    },
  { href: '/ajustes', icon: '⚙',  label: 'Ajustes'   },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="bottom-nav">
      {NAV_ITEMS.map(({ href, icon, label }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            className={`nav-btn ${active ? 'nav-btn--active' : ''}`}
          >
            <div className="nav-btn__bg">
              <span className="nav-icon">{icon}</span>
            </div>
            <span>{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
