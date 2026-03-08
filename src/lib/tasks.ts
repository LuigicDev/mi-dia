import { Task, TaskCategory, TaskPriority, Phase, MatrixQuadrant, UserSettings } from './types'
import { timeToMin } from './settings'

const STORAGE_KEY = 'mi_dia_tasks_v1'

// ── Persistencia ──

export function loadTasks(): Task[] {
  if (typeof window === 'undefined') return []
  try {
    // Migrar clave vieja si existe
    const legacy = localStorage.getItem('luigi_mf_v1')
    if (legacy) {
      localStorage.setItem(STORAGE_KEY, legacy)
      localStorage.removeItem('luigi_mf_v1')
    }
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // silently fail — storage lleno o modo privado
  }
}

// ── CRUD ──

export function createTask(
  name: string,
  cat: TaskCategory,
  pri: TaskPriority,
  time: string
): Task {
  return {
    id: Date.now().toString(),
    name: name.trim(),
    cat,
    pri,
    time: time.trim(),
    done: false,
    createdAt: Date.now(),
  }
}

export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
}

export function deleteTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((t) => t.id !== id)
}

// ── Progreso ──

export function getProgress(tasks: Task[]): { total: number; done: number; pct: number } {
  const total = tasks.length
  const done = tasks.filter((t) => t.done).length
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)
  return { total, done, pct }
}

// ── Matriz de Eisenhower ──

export function getMatrixQuadrant(task: Task): MatrixQuadrant {
  const isUrgent = task.pri === 'urgent'
  const isImportant = task.cat === 'work' || task.pri !== 'low'

  if (isUrgent && isImportant)  return 'q1'
  if (!isUrgent && isImportant) return 'q2'
  if (isUrgent && !isImportant) return 'q3'
  return 'q4'
}

export function groupByMatrix(tasks: Task[]): Record<MatrixQuadrant, Task[]> {
  const result: Record<MatrixQuadrant, Task[]> = { q1: [], q2: [], q3: [], q4: [] }
  tasks
    .filter((t) => !t.done)
    .forEach((t) => result[getMatrixQuadrant(t)].push(t))
  return result
}

// ── Fase del día (dinámica según configuración del usuario) ──

export function getCurrentPhase(settings: UserSettings): Phase {
  const now     = new Date()
  const minutes = now.getHours() * 60 + now.getMinutes()

  const wake        = timeToMin(settings.wakeTime)
  const workStart   = timeToMin(settings.workStart)
  const workEnd     = timeToMin(settings.workEnd)
  const commuteDone = workEnd + settings.commuteMin
  const recovDone   = commuteDone + 60
  const sleep       = timeToMin(settings.sleepTime)
  const personalEnd = sleep - 30

  if (minutes < wake)        return { key: 'wind',     icon: '🌙', name: 'Hora de dormir',        hint: 'Tu próximo día empieza con el descanso de hoy.' }
  if (minutes < workStart)   return { key: 'morning',  icon: '🌅', name: 'Buenos días',            hint: 'Revisa tus 3 tareas del día antes de salir.' }
  if (minutes < workEnd)     return { key: 'work',     icon: '💼', name: settings.workLabel,       hint: 'Protege tu primera hora: tarea más importante primero.' }
  if (minutes < commuteDone) return { key: 'commute',  icon: '🚌', name: 'Commute de regreso',     hint: '¿Modo recarga o micro-aprendizaje hoy?' }
  if (minutes < recovDone)   return { key: 'recovery', icon: '🏠', name: 'Recuperación',           hint: 'Cena, descomprime. No te exijas productividad aún.' }
  if (minutes < personalEnd) return { key: 'personal', icon: '🎯', name: 'Tu tiempo personal',    hint: 'El único bloque tuyo. Elige UNA cosa.' }
  return                             { key: 'wind',     icon: '🌙', name: 'Cierre del día',         hint: 'Marca lo que hiciste. Escribe 3 tareas para mañana.' }
}

// ── Helpers de display ──

export function formatDate(): string {
  return new Date().toLocaleDateString('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

export function getPriorityLabel(pri: TaskPriority): string {
  return pri === 'urgent' ? '🔴 Urgente' : pri === 'low' ? '🟢 Después' : '🟡 Normal'
}

export function getCategoryLabel(cat: TaskCategory): string {
  return cat === 'work' ? '🏢 Trabajo' : '🏠 Personal'
}
