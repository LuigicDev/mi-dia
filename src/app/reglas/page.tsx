'use client'

import TopBar from '@/components/TopBar'
import { useTasks } from '@/context/TasksContext'

const RULES = [
  {
    title: '1 tarea crítica por día',
    desc: <>UNA cosa que si la haces, el día fue un éxito. <strong>Identifícala la noche anterior.</strong></>,
  },
  {
    title: 'Máximo 3 tareas personales por noche',
    desc: <>Tienes ~2h de energía real. <strong>No hagas una lista de 10.</strong> 3 ya es ambicioso.</>,
  },
  {
    title: 'Decide según tu energía',
    desc: <><strong>30% → fácil</strong> (finanzas, leer, planear). <strong>60%+ → aprender o crear.</strong> No te fuerces.</>,
  },
  {
    title: 'Cocinar no es tiempo perdido',
    desc: <>Cocinar + podcast = tiempo útil. <strong>Deja de contarlo como &quot;hora perdida&quot;.</strong></>,
  },
  {
    title: 'El commute es tuyo',
    desc: <>Tu tiempo en tráfico = minutos de <strong>audio-aprendizaje</strong> sin esfuerzo extra. Podcast o audiolibro.</>,
  },
  {
    title: 'Planificación nocturna (10 min)',
    desc: <>Antes de dormir: <strong>3 tareas de mañana, en orden.</strong> Sin esto el día se improvisa.</>,
  },
  {
    title: 'Fines de semana con reglas distintas',
    desc: <><strong>Sábado AM = proyectos grandes.</strong> Domingo PM = planear semana. No mezcles descanso y culpa.</>,
  },
]

export default function ReglasPage() {
  const { progress } = useTasks()

  return (
    <>
      <TopBar pct={progress.pct} />
      <main className="page-wrap fade-up">
        <div className="lbl">
          <div className="lbl__dot" style={{ background: 'var(--coffee)' }} />
          Sistema anti &quot;no hice nada&quot;
        </div>

        {RULES.map((rule, i) => (
          <div key={i} className="rule-card">
            <div className="rule-card__num">{i + 1}</div>
            <div>
              <div className="rule-card__title">{rule.title}</div>
              <div className="rule-card__desc">{rule.desc}</div>
            </div>
          </div>
        ))}
      </main>
    </>
  )
}
