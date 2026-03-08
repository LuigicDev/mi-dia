// ── Tipos principales de la app ──

export type TaskCategory = 'work' | 'per'
export type TaskPriority = 'urgent' | 'normal' | 'low'

export interface UserSettings {
  name: string        // "Ana", "Luis"
  wakeTime: string    // "HH:MM" 24h — hora de despertar
  workStart: string   // "HH:MM" 24h — entrada al trabajo
  workEnd: string     // "HH:MM" 24h — salida del trabajo
  commuteMin: number  // minutos de commute (ida)
  sleepTime: string   // "HH:MM" 24h — hora de dormir
  workLabel: string   // "Mi trabajo", "Copa Airlines", "Freelance", etc.
}

export interface Task {
  id: string
  name: string
  cat: TaskCategory
  pri: TaskPriority
  time: string
  done: boolean
  createdAt: number
}

export type PhaseKey = 'morning' | 'work' | 'commute' | 'recovery' | 'personal' | 'wind'

export interface Phase {
  key: PhaseKey
  icon: string
  name: string
  hint: string
}

export type MatrixQuadrant = 'q1' | 'q2' | 'q3' | 'q4'
