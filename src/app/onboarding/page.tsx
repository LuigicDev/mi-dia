'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSettings } from '@/context/SettingsContext'
import { DEFAULT_SETTINGS } from '@/lib/settings'
import { UserSettings } from '@/lib/types'

const TOTAL_STEPS = 3

export default function OnboardingPage() {
  const router = useRouter()
  const { saveUserSettings } = useSettings()

  const [step, setStep]         = useState(1)
  const [form, setForm]         = useState<UserSettings>({ ...DEFAULT_SETTINGS })
  const [error, setError]       = useState('')

  function set<K extends keyof UserSettings>(key: K, val: UserSettings[K]) {
    setForm((f) => ({ ...f, [key]: val }))
    setError('')
  }

  function validateStep(): string {
    if (step === 1) {
      if (!form.name.trim()) return 'Escribe tu nombre para continuar.'
    }
    if (step === 2) {
      if (!form.workLabel.trim()) return 'Escribe el nombre de tu trabajo.'
      if (form.workStart >= form.workEnd) return 'La hora de salida debe ser después de la entrada.'
    }
    if (step === 3) {
      if (form.commuteMin < 1) return 'El tiempo de commute debe ser mayor a 0 min.'
      if (form.wakeTime >= form.workStart) return 'Debes despertar antes de entrar al trabajo.'
    }
    return ''
  }

  function handleNext() {
    const err = validateStep()
    if (err) { setError(err); return }
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1)
    } else {
      saveUserSettings(form)
      router.replace('/tareas')
    }
  }

  const STEPS = [
    { label: 'Paso 1 de 3', title: '¿Cómo te llamas?', sub: 'Este es tu espacio personal de gestión del tiempo.' },
    { label: 'Paso 2 de 3', title: 'Tu trabajo',        sub: 'Ajusta los horarios según tu jornada real.' },
    { label: 'Paso 3 de 3', title: 'Tu horario propio', sub: 'Para que las fases del día sean tuyas, no de nadie más.' },
  ]

  const current = STEPS[step - 1]

  return (
    <div className="onboarding">
      {/* Header con dots */}
      <div className="onboarding__header">
        <div className="onboarding__logo">Mi Día ☕</div>
        <div className="onboarding__step-label">{current.label}</div>
        <div className="onboarding__dots">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div
              key={i}
              className={`onboarding__dot ${i + 1 === step ? 'onboarding__dot--active' : i + 1 < step ? 'onboarding__dot--done' : ''}`}
            />
          ))}
        </div>
      </div>

      {/* Body con campos */}
      <div className="onboarding__body fade-up" key={step}>
        <div className="onboarding__title">{current.title}</div>
        <div className="onboarding__sub">{current.sub}</div>

        <div className="onboarding__fields">

          {/* ── Paso 1: Nombre ── */}
          {step === 1 && (
            <div className="field-group">
              <label>Tu nombre</label>
              <input
                autoFocus
                type="text"
                placeholder="ej: Ana, Luis, Sofía..."
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                maxLength={30}
              />
            </div>
          )}

          {/* ── Paso 2: Trabajo ── */}
          {step === 2 && (
            <>
              <div className="field-group">
                <label>¿Dónde trabajas?</label>
                <input
                  autoFocus
                  type="text"
                  placeholder="ej: Google, freelance, clínica..."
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
            </>
          )}

          {/* ── Paso 3: Horario personal ── */}
          {step === 3 && (
            <>
              <div className="field-row">
                <div className="field-group">
                  <label>Me despierto a las</label>
                  <input
                    autoFocus
                    type="time"
                    value={form.wakeTime}
                    onChange={(e) => set('wakeTime', e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label>Me duermo a las</label>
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
                  placeholder="ej: 30"
                  value={form.commuteMin}
                  onChange={(e) => set('commuteMin', Number(e.target.value))}
                />
              </div>
              <div className="onboarding__tip">
                💡 Esto sirve para mostrarte fases exactas y una guía personalizada según tu horario real.
              </div>
            </>
          )}

          {/* Error */}
          {error && <div className="field-error">{error}</div>}
        </div>

        {/* Acciones */}
        <div className="onboarding__actions">
          {step > 1 && (
            <button className="btn-secondary" onClick={() => { setStep((s) => s - 1); setError('') }}>
              ← Atrás
            </button>
          )}
          <button className="btn-primary" onClick={handleNext}>
            {step === TOTAL_STEPS ? '✓ Comenzar' : 'Siguiente →'}
          </button>
        </div>
      </div>
    </div>
  )
}
