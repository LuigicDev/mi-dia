'use client'

import TopBar from '@/components/TopBar'
import GuideCard from '@/components/GuideCard'
import { useTasks } from '@/context/TasksContext'
import { useSettings } from '@/context/SettingsContext'
import { buildGuide } from '@/lib/guide'

export default function GuiaClient() {
  const { progress } = useTasks()
  const { settings } = useSettings()

  if (!settings) return null

  const blocks = buildGuide(settings)

  return (
    <>
      <TopBar pct={progress.pct} />
      <main className="page-wrap fade-up">
        <div className="lbl">
          <div className="lbl__dot" style={{ background: 'var(--coffee)' }} />
          Tu rutina personalizada
        </div>

        {blocks.map((b, i) => (
          <GuideCard
            key={i}
            icon={b.icon}
            iconBg={b.iconBg}
            time={b.timeRange}
            title={b.title}
            tip={b.tip}
            steps={b.steps.map((text) => ({ text }))}
            footerTip={b.footerTip}
          />
        ))}
      </main>
    </>
  )
}
