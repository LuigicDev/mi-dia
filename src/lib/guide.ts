import { UserSettings } from './types'
import { timeToMin, minToTime12 } from './settings'

export interface GuideBlock {
  icon: string
  iconBg: string
  timeRange: string
  title: string
  tip: string
  steps: string[]
  footerTip?: string
}

/** Genera los bloques de guía dinámicamente a partir del horario del usuario */
export function buildGuide(s: UserSettings): GuideBlock[] {
  const wake        = timeToMin(s.wakeTime)
  const ws          = timeToMin(s.workStart)
  const we          = timeToMin(s.workEnd)
  const commuteDone = we + s.commuteMin
  const recovDone   = commuteDone + 60
  const sleep       = timeToMin(s.sleepTime)
  const personalEnd = sleep - 30

  const t = minToTime12
  const morningMins = ws - wake

  return [
    {
      icon: '🌅',
      iconBg: 'var(--tea-dim)',
      timeRange: `${t(wake)} – ${t(ws)}`,
      title: 'Despertar con intención',
      tip: `Tienes ~${morningMins} min antes de salir. No los malgastes en el teléfono.`,
      steps: [
        'No toques el celular los primeros 10 min. Agua, baño, despertar.',
        'Revisa tus 3 tareas del día — las que escribiste anoche.',
        'Desayuna sin pantallas. Es el único momento de calma antes de un día largo.',
      ],
      footerTip: '⚡ Clave: Empezar en calma, sin el teléfono, cambia el tono de todo el día.',
    },
    {
      icon: '💼',
      iconBg: 'var(--orange-dim)',
      timeRange: `${t(ws)} – ${t(we)}`,
      title: s.workLabel,
      tip: 'Tu trabajo requiere energía cognitiva. Protégela para lo más importante primero.',
      steps: [
        `${t(ws)}: tarea más difícil del día. Sin emails todavía.`,
        'Bloque medio: comunicación, reuniones, Slack, emails.',
        'Bloque tarde: revisiones, tareas operativas, menor concentración.',
        `${t(we - 10)}: escribe lo que NO terminaste → va a la lista de mañana.`,
      ],
    },
    {
      icon: '🚌',
      iconBg: 'var(--yellow-dim)',
      timeRange: `${t(we)} – ${t(commuteDone)}`,
      title: 'Commute de regreso',
      tip: `Son ${s.commuteMin} min recuperables sin esfuerzo extra.`,
      steps: [
        'Opción A — Recarga: música, silencio. Llegar descansado vale más que llegar "productivo".',
        'Opción B — Micro-aprendizaje: podcast técnico, audiobook. Sin pantalla.',
        'No hagas: revisar trabajo. Mentalmente nunca saliste.',
      ],
      footerTip: '⚡ Tip: Decide antes de salir: ¿recarga o aprendizaje? Sin decidir, el teléfono decide por ti.',
    },
    {
      icon: '🏠',
      iconBg: 'rgba(94,53,46,0.1)',
      timeRange: `${t(commuteDone)} – ${t(recovDone)}`,
      title: 'Llegada + recuperación',
      tip: 'Llegas cansado. Es normal y esperado. No te exijas productividad de inmediato.',
      steps: [
        'Cena/cocinar sin culpa. Cocinar + podcast = tiempo útil.',
        'Transición: cambia ropa, 10 min sin pantalla.',
        `A partir de ${t(recovDone)}: listo para tu tiempo personal si tienes energía.`,
      ],
      footerTip: `⚡ Clave: No fuerces productividad antes de ${t(recovDone)}. El esfuerzo fallido solo genera culpa.`,
    },
    {
      icon: '🎯',
      iconBg: 'rgba(221,244,201,0.25)',
      timeRange: `${t(recovDone)} – ${t(personalEnd)}`,
      title: 'Tu tiempo personal',
      tip: 'Este es el único bloque real para proyectos, aprender, side projects.',
      steps: [
        'Elige UNA sola cosa. No una lista. Si haces más, bonus.',
        'Pon no molestar y 45 min de timer. Un bloque ya es progreso real.',
        '¿Estás al 30% de energía? Lee, finanzas, planea. No fuerces trabajo intenso.',
      ],
      footerTip: '⚡ Escala de energía: ¿Estoy al 30%, 60% o 90%? Elige la tarea según eso.',
    },
    {
      icon: '🌙',
      iconBg: 'rgba(62,39,35,0.08)',
      timeRange: `${t(personalEnd)} – ${t(sleep)}`,
      title: 'Cierre del día (10 min)',
      tip: 'El secreto para no sentir que "no hiciste nada" es revisar lo que sí hiciste.',
      steps: [
        'Abre esta app. Marca lo completado. El anillo te lo confirma.',
        'Escribe las 3 tareas de mañana en orden de prioridad. Solo 3.',
        'Cierra el teléfono. Mañana empieza bien porque hoy terminó bien.',
      ],
    },
  ]
}
