'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import TopBar from '@/components/TopBar'
import { useSettings } from '@/context/SettingsContext'
import { useTasks } from '@/context/TasksContext'
import { UserSettings } from '@/lib/types'

export default function AjustesPage() {
  const router = useRouter()
  const { settings, saveUserSettings } = useSettings()
  const { progress } = useTasks()

  const [form, setForm]   = useState<UserSettings | null>(null)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (settings) setForm({ ...settings })
  }, [settings])

  function set<K extends keyof UserSettings>(key: K, val: UserSettings[K]) {
    setForm((f) => f ? { ...f, [key]: val } : f)
    setError('')
    setSaved(false)
  }

  function handleSave() {
    if (!form) return
    if (!form.name.trim())       { setError('El nombre no puede estar vacío.'); return }
    if (!form.workLabel.trim())  { setError('El nombre del trabajo no puede estar vacío.'); return }
    if (form.workStart >= form.workEnd) { setError('La hora de salida debe ser después de la entrada.'); return }
    if (form.wakeTime >= form.workStart) { setError('Debes despertar antes de entrar al trabajo.'); return }
    if (form.commuteMin < 1)     { setError('El commute debe ser mayor a 0 min.'); return }

    saveUserSettings(form)
    setSaved(true)
    setTimeout(() => router.back(), 800)
  }

  if (!form) return null

  return (
    <>
      <TopBar pct={progress.pct} />
      <main className="page-wrap fade-up">
        <div className="lbl">
          <div className="lbl__dot" style={{ background: 'var(--coffee)' }} />
          Tu configuración
        </div>

        <div className="settings-card">
          <div className="settings-section">
            <div className="settings-section__title">Personal</div>

            <div className="field-group">
              <label>Tu nombre</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                maxLength={30}
              />
            </div>
          </div>

          <div className="settings-section">
            <div className="settings-section__title">Trabajo</div>

            <div className="field-group">
              <label>¿Dónde trabajas?</label>
              <input
                type="text"
                value={form.workLabel}
                onChange={(e) => set('workLabel', e.target.value)}
                maxLength={40}
              />
            </div>

            <div className="field-row">
              <div className="field-group">
                <label>Entrada</label>
                <input
                  type="time"
                  value={form.workStart}
                  onChange={(e) => set('workStart', e.target.value)}
                />
              </div>
              <div className="field-group">
                <label>Salida</label>
                <input
                  type="time"
                  value={form.workEnd}
                  onChange={(e) => set('workEnd', e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="settings-section">
            <div className="settings-section__title">Horario personal</div>

            <div className="field-row">
              <div className="field-group">
                <label>Me despierto</label>
                <input
                  type="time"
                  value={form.wakeTime}
                  onChange={(e) => set('wakeTime', e.target.value)}
                />
              </div>
              <div className="field-group">
                <label>Me duermo</label>
                <input
                  type="time"
                  value={form.sleepTime}
                  onChange={(e) => set('sleepTime', e.target.value)}
                />
              </div>
            </div>

            <div className="field-group">
              <label>Commute de ida (minutos)</label>
              <input
                type="number"
                min={1}
                max={240}
                value={form.commuteMin}
                onChange={(e) => set('commuteMin', Number(e.target.value))}
              />
            </div>
          </div>

          {error && <div className="field-error">{error}</div>}

          <button
            className={`btn-primary ${saved ? 'btn-primary--saved' : ''}`}
            onClick={handleSave}
          >
            {saved ? '✓ Guardado' : 'Guardar cambios'}
          </button>
        </div>
      </main>
    </>
  )
}
