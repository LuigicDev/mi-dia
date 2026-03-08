'use client'

import TopBar from '@/components/TopBar'
import { useTasks } from '@/context/TasksContext'
import { groupByMatrix } from '@/lib/tasks'

const QUADRANTS = [
  { key: 'q2' as const, label: '📌 Importante',  cls: 'matrix-cell--q2' },
  { key: 'q1' as const, label: '🔥 Hazlo ya',    cls: 'matrix-cell--q1' },
  { key: 'q4' as const, label: '🗑 Eliminar',     cls: 'matrix-cell--q4' },
  { key: 'q3' as const, label: '📤 Delegar',      cls: 'matrix-cell--q3' },
]

export default function MatrizPage() {
  const { tasks, progress } = useTasks()
  const matrix = groupByMatrix(tasks)

  return (
    <>
      <TopBar pct={progress.pct} />
      <main className="page-wrap fade-up">
        <div className="matrix-axis">
          <span>← No urgente</span>
          <span>Urgente →</span>
        </div>

        <div className="matrix-grid">
          {QUADRANTS.map(({ key, label, cls }) => (
            <div key={key} className={`matrix-cell ${cls}`}>
              <div className="matrix-cell__title">{label}</div>
              {matrix[key].length === 0 ? (
                <div className="matrix-empty">Vacío</div>
              ) : (
                matrix[key].map((t) => (
                  <div key={t.id} className="matrix-item">{t.name}</div>
                ))
              )}
            </div>
          ))}
        </div>

        <div className="info-box">
          <strong>Regla simple:</strong> Empieza siempre por 🔥 Hazlo ya. Si ese cuadrante
          tiene algo, es lo primero del día — antes de emails, antes de WhatsApp.
        </div>
      </main>
    </>
  )
}
