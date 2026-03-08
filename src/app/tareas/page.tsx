'use client'

import { useState, useRef } from 'react'
import TopBar from '@/components/TopBar'
import PhaseBanner from '@/components/PhaseBanner'
import TaskCard from '@/components/TaskCard'
import { useTasks } from '@/context/TasksContext'
import { TaskCategory, TaskPriority } from '@/lib/types'

export default function TareasPage() {
  const { tasks, progress, addTask, toggle, remove } = useTasks()
  const [trayOpen, setTrayOpen] = useState(false)
  const [input, setInput]       = useState('')
  const [cat, setCat]           = useState<TaskCategory>('work')
  const [pri, setPri]           = useState<TaskPriority>('normal')
  const [time, setTime]         = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const pending = tasks.filter((t) => !t.done)
  const done    = tasks.filter((t) => t.done)

  function handlePlusClick() {
    if (!input.trim()) {
      inputRef.current?.focus()
      return
    }
    setTrayOpen((v) => !v)
  }

  function handleAdd() {
    addTask(input, cat, pri, time)
    setInput('')
    setTime('')
    setTrayOpen(false)
  }

  function handleToggle(id: string, e: React.MouseEvent) {
    // Pop animation
    const dot = document.createElement('div')
    dot.className = 'pop-dot'
    dot.style.left = e.clientX - 4 + 'px'
    dot.style.top  = e.clientY - 4 + 'px'
    document.body.appendChild(dot)
    setTimeout(() => dot.remove(), 400)
    toggle(id)
  }

  return (
    <>
      <TopBar pct={progress.pct} />

      <main className="page-wrap fade-up">
        <PhaseBanner />

        {/* ── Add bar ── */}
        <div className="add-bar">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handlePlusClick()}
            placeholder="Nueva tarea..."
          />
          <button className="add-bar__btn" onClick={handlePlusClick}>+</button>
        </div>

        {/* ── Tray ── */}
        {trayOpen && (
          <div className="tray">
            <div className="tray__row">
              <select value={cat} onChange={(e) => setCat(e.target.value as TaskCategory)}>
                <option value="work">🏢 Trabajo</option>
                <option value="per">🏠 Personal</option>
              </select>
              <select value={pri} onChange={(e) => setPri(e.target.value as TaskPriority)}>
                <option value="urgent">🔴 Urgente</option>
                <option value="normal">🟡 Normal</option>
                <option value="low">🟢 Después</option>
              </select>
            </div>
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="⏱ Tiempo estimado (ej: 30 min)"
            />
            <button className="tray__submit" onClick={handleAdd}>
              ✓ Agregar tarea
            </button>
          </div>
        )}

        {/* ── Pending ── */}
        <div className="lbl">
          <div className="lbl__dot" style={{ background: 'var(--orange)' }} />
          Pendientes
        </div>

        {pending.length === 0 ? (
          <div className="empty">
            <div className="empty__icon">☕</div>
            Sin pendientes — agrega algo o tómate un café
          </div>
        ) : (
          pending.map((t) => (
            <TaskCard key={t.id} task={t} onToggle={handleToggle} onDelete={remove} />
          ))
        )}

        {/* ── Done ── */}
        {done.length > 0 && (
          <>
            <div className="lbl">
              <div className="lbl__dot" style={{ background: 'var(--green-accent)' }} />
              Completadas
            </div>
            {done.map((t) => (
              <TaskCard key={t.id} task={t} onToggle={handleToggle} onDelete={remove} />
            ))}
          </>
        )}
      </main>
    </>
  )
}
