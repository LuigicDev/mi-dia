'use client'

import { useState } from 'react'
import { Task } from '@/lib/types'
import { getPriorityLabel, getCategoryLabel } from '@/lib/tasks'

interface TaskCardProps {
  task: Task
  onToggle: (id: string, e: React.MouseEvent) => void
  onDelete: (id: string) => void
}

export default function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  const [confirming, setConfirming] = useState(false)

  const priClass = task.pri === 'urgent' ? 'chip--urgent' : task.pri === 'low' ? 'chip--low' : 'chip--normal'

  function handleDeleteClick() {
    if (confirming) {
      onDelete(task.id)
    } else {
      setConfirming(true)
      // Auto-cancela si no confirma en 3 segundos
      setTimeout(() => setConfirming(false), 3000)
    }
  }

  return (
    <div className={`task-card ${task.done ? 'task-card--done' : ''} ${confirming ? 'task-card--confirming' : ''}`}>
      <button
        className="task-card__check"
        onClick={(e) => onToggle(task.id, e)}
        aria-label={task.done ? 'Marcar pendiente' : 'Marcar completada'}
      >
        ✓
      </button>

      <div className="task-card__body">
        <div className="task-card__name">{task.name}</div>
        <div className="task-card__chips">
          <span className={`chip chip--${task.cat}`}>{getCategoryLabel(task.cat)}</span>
          <span className={`chip ${priClass}`}>{getPriorityLabel(task.pri)}</span>
          {task.time && <span className="chip chip--time">⏱ {task.time}</span>}
        </div>
      </div>

      <button
        className={`task-card__del ${confirming ? 'task-card__del--confirm' : ''}`}
        onClick={handleDeleteClick}
        aria-label={confirming ? 'Confirmar eliminación' : 'Eliminar tarea'}
      >
        {confirming ? '¿Sí?' : '×'}
      </button>
    </div>
  )
}
