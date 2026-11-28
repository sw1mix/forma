import { useMemo, useState } from 'react'
import { format, parseISO } from 'date-fns'
import { ru } from 'date-fns/locale'
import { useStore } from '../store'
import {
  PROGRAMS,
  formatRepTarget,
  type Program,
} from '../lib/programs'

export function Programs() {
  const { data, startProgramDay, setActiveProgram, addJumpLog, deleteJumpLog } = useStore()
  const [openId, setOpenId] = useState(data.activeProgramId ?? PROGRAMS[0]?.id ?? '')
  const active = PROGRAMS.find((p) => p.id === openId) ?? PROGRAMS[0]

  return (
    <div className="page">
      <header className="page-head">
        <h1>Программы</h1>
      </header>
      <p className="lede">
        Три готовых протокола. Выбери день — сессия откроется с подходами, целями и подсказками.
      </p>

      <div className="program-tabs" role="tablist" aria-label="Программы">
        {PROGRAMS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={active?.id === p.id}
            className={`program-tab program-tab--${p.tone} ${active?.id === p.id ? 'is-active' : ''}`}
            onClick={() => setOpenId(p.id)}
          >
            <strong>{p.shortName}</strong>
            <span>{p.tagline}</span>
          </button>
        ))}
      </div>

      {active && (
        <ProgramDetail
          program={active}
          isActive={data.activeProgramId === active.id}
          onActivate={() => setActiveProgram(active.id)}
          onStart={(dayId) => startProgramDay(active.id, dayId)}
        />
      )}

      {active?.id === 'jump-90-100' && (
        <JumpMeter
          logs={data.jumpLogs}
          onAdd={addJumpLog}
          onDelete={deleteJumpLog}
        />
      )}
    </div>
  )
}

function ProgramDetail({
  program,
  isActive,
  onActivate,
  onStart,
}: {
  program: Program
  isActive: boolean
  onActivate: () => void
  onStart: (dayId: string) => void
}) {
  return (
    <section className={`program-detail program-detail--${program.tone}`}>
      <div className="program-detail__head">
        <div>
          <h2>{program.name}</h2>
          <p>{program.description}</p>
        </div>
        <button
          type="button"
          className={`btn ${isActive ? 'btn--subtle' : 'btn--primary'}`}
          onClick={onActivate}
        >
          {isActive ? 'Активна' : 'Сделать активной'}
        </button>
      </div>

      <div className="program-rules">
        <h3>Правила</h3>
        <ul>
          {program.rules.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>

      {program.progression && (
        <div className="program-rules">
          <h3>Прогрессия</h3>
          <ul>
            {program.progression.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="program-days">
        {program.days.map((day) => (
          <article key={day.id} className="day-card">
            <div className="day-card__head">
              <div>
                <span className="day-card__accent">{day.accent}</span>
                <h3>{day.title}</h3>
                <p>{day.duration}{day.note ? ` · ${day.note}` : ''}</p>
              </div>
              <button type="button" className="btn btn--primary" onClick={() => onStart(day.id)}>
                Старт
              </button>
            </div>
            <ol className="day-card__list">
              {day.exercises.map((ex, i) => (
                <li key={`${ex.exerciseId}-${i}`}>
                  <ExerciseLine exerciseId={ex.exerciseId} target={formatRepTarget(ex)} cue={ex.cue} />
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  )
}

function ExerciseLine({
  exerciseId,
  target,
  cue,
}: {
  exerciseId: string
  target: string
  cue?: string
}) {
  const { data } = useStore()
  const name = data.exercises.find((e) => e.id === exerciseId)?.name ?? exerciseId
  return (
    <div className="day-ex">
      <strong>{name}</strong>
      <em>{target}</em>
      {cue && <span>{cue}</span>}
    </div>
  )
}

function JumpMeter({
  logs,
  onAdd,
  onDelete,
}: {
  logs: { date: string; standingCm: number; approachCm: number; notes?: string }[]
  onAdd: (log: { standingCm: number; approachCm: number; notes?: string; date?: string }) => void
  onDelete: (date: string) => void
}) {
  const [standing, setStanding] = useState('')
  const [approach, setApproach] = useState('')
  const [notes, setNotes] = useState('')
  const latest = useMemo(
    () => [...logs].sort((a, b) => b.date.localeCompare(a.date)),
    [logs],
  )
  const delta =
    latest.length >= 2
      ? {
          standing: latest[0].standingCm - latest[latest.length - 1].standingCm,
          approach: latest[0].approachCm - latest[latest.length - 1].approachCm,
        }
      : null

  return (
    <section className="panel jump-meter">
      <div className="panel__head">
        <h2>Замер прыжка</h2>
      </div>
      <p className="muted">Раз в неделю на свежих ногах. Цель — 100+ см.</p>
      <div className="jump-form">
        <label className="field-label">
          С места, см
          <input
            className="input"
            inputMode="decimal"
            value={standing}
            onChange={(e) => setStanding(e.target.value)}
          />
        </label>
        <label className="field-label">
          С разбега, см
          <input
            className="input"
            inputMode="decimal"
            value={approach}
            onChange={(e) => setApproach(e.target.value)}
          />
        </label>
        <label className="field-label">
          Заметка
          <input
            className="input"
            placeholder="колени, сон…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </label>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => {
            const s = Number(standing)
            const a = Number(approach)
            if (!s && !a) return
            onAdd({ standingCm: s, approachCm: a, notes: notes.trim() || undefined })
            setStanding('')
            setApproach('')
            setNotes('')
          }}
        >
          Сохранить замер
        </button>
      </div>

      {delta && (
        <p className={`delta ${delta.standing >= 0 && delta.approach >= 0 ? 'delta--up' : 'delta--down'}`}>
          С первого замера: с места {delta.standing >= 0 ? '+' : ''}
          {delta.standing} см · с разбега {delta.approach >= 0 ? '+' : ''}
          {delta.approach} см
        </p>
      )}

      {latest.length === 0 ? (
        <p className="empty">Замеров пока нет.</p>
      ) : (
        <ul className="jump-log">
          {latest.map((j) => (
            <li key={j.date}>
              <div>
                <strong>
                  {j.standingCm || '—'} / {j.approachCm || '—'} см
                </strong>
                <span>
                  {format(parseISO(j.date), 'd MMMM yyyy', { locale: ru })}
                  {j.notes ? ` · ${j.notes}` : ''}
                </span>
              </div>
              <button type="button" className="icon-btn icon-btn--sm" onClick={() => onDelete(j.date)}>
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
