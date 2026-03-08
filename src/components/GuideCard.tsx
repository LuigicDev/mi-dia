'use client'

import { useState } from 'react'

interface GuideStep {
  text: React.ReactNode
}

interface GuideCardProps {
  icon: string
  iconBg: string
  time: string
  title: string
  tip?: React.ReactNode
  steps: GuideStep[]
  footerTip?: React.ReactNode
}

export default function GuideCard({
  icon, iconBg, time, title, tip, steps, footerTip
}: GuideCardProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`guide-card ${open ? 'guide-card--open' : ''}`}>
      <div className="guide-card__header" onClick={() => setOpen(!open)}>
        <div className="guide-card__icon" style={{ background: iconBg }}>
          {icon}
        </div>
        <div>
          <div className="guide-card__time">{time}</div>
          <div className="guide-card__title">{title}</div>
        </div>
        <div className="guide-card__arrow">▶</div>
      </div>

      {open && (
        <div className="guide-card__body fade-up">
          {tip && <div className="guide-tip">{tip}</div>}

          <div className="guide-steps">
            {steps.map((step, i) => (
              <div className="gs" key={i}>
                <div className="gs__num">{i + 1}</div>
                <div className="gs__text">{step.text}</div>
              </div>
            ))}
          </div>

          {footerTip && (
            <div className="guide-tip" style={{ marginTop: 10 }}>
              {footerTip}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
