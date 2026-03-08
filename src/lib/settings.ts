import { UserSettings } from './types'

const SETTINGS_KEY = 'mi_dia_settings_v1'

export const DEFAULT_SETTINGS: UserSettings = {
  name: '',
  wakeTime: '07:00',
  workStart: '09:00',
  workEnd: '17:00',
  commuteMin: 30,
  sleepTime: '22:30',
  workLabel: 'Mi trabajo',
}

// ── Persistencia ──

export function loadSettings(): UserSettings | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    return raw ? (JSON.parse(raw) as UserSettings) : null
  } catch {
    return null
  }
}

export function saveSettings(s: UserSettings): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s))
  } catch {
    // silently fail — storage lleno o modo privado
  }
}

// ── Helpers de tiempo ──

/** "HH:MM" → minutos desde medianoche */
export function timeToMin(t: string): number {
  const [h, m] = t.split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

/** minutos desde medianoche → "H:MM AM/PM" */
export function minToTime12(totalMin: number): string {
  const normalized = ((totalMin % 1440) + 1440) % 1440
  const h = Math.floor(normalized / 60)
  const m = normalized % 60
  const period = h >= 12 ? 'PM' : 'AM'
  const displayH = h % 12 || 12
  return `${displayH}:${String(m).padStart(2, '0')} ${period}`
}
