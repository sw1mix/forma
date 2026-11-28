import { useMemo, useState } from 'react'
import { format, parseISO } from 'date-fns'
import { ru } from 'date-fns/locale'
import { useStore } from '../store'
import {
  formatRepTarget,
  type Program,
  type ProgramDay,
  type TemplateExercise,
} from '../lib/programs'
import { uid } from '../lib/storage'
import { MUSCLE_ORDER } from '../lib/exercises'

export function Programs() {
  const {
    data,
    programs,
    startProgramDay,
    setActiveProgram,
    addJumpLog,
    deleteJumpLog,
    createProgram,
    upsertProgram,
    deleteProgram,
    shareProgram,
  } = useStore()
  const [shareMsg, setShareMsg] = useState('')
  const [openId, setOpenId] = useState(data.activeProgramId ?? programs[0]?.id ?? '')
  const [creating, setCreating] = useState(false)
  const [newName, setNewName] = useState('')
  const [editing, setEditing] = useState(false)

  const active = programs.find((p) => p.id === openId) ?? programs[0]

  return (
    <div className="page">
      <header className="page-head">
        <h1>Программы</h1>
        <button type="button" className="btn btn--primary" onClick={() => setCreating(true)}>
          + Протокол
        </button>
      </header>
      <p className="lede">
        Готовые протоколы друзей и свои. История только у активного. Свой протокол сначала виден
        только тебе — «Поделиться» публикует в общую базу (нужно имя в «Ещё»). Если не доехало —
        ошибка на экране, статус «общий» не ставится.
      </p>
      {shareMsg && <p className="toast">{shareMsg}</p>}

      {creating && (
        <section className="panel">
          <h2>Новый протокол</h2>
          <div className="inline-form" style={{ marginTop: 10 }}>
            <input
              className="input"
              placeholder="Имя, например «Илья Full Body»"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              autoFocus
            />
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                if (!newName.trim()) return
                const p = createProgram(newName.trim())
                setOpenId(p.id)
                setNewName('')
                setCreating(false)
                setEditing(true)
              }}
            >
              Создать
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => setCreating(false)}>
              Отмена
            </button>
          </div>
        </section>
      )}

      <div className="program-tabs" role="tablist" aria-label="Программы">
        {programs.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={active?.id === p.id}
            className={`program-tab program-tab--${p.tone} ${active?.id === p.id ? 'is-active' : ''} ${data.activeProgramId === p.id ? 'is-live' : ''}`}
            onClick={() => {
              setOpenId(p.id)
              setEditing(false)
            }}
          >
            <strong>{p.shortName}</strong>
            <span>{p.tagline}</span>
          </button>
        ))}
      </div>

      {active && !editing && (
        <ProgramDetail
          program={active}
          isActive={data.activeProgramId === active.id}
          onActivate={() => setActiveProgram(active.id)}
          onStart={(dayId) => startProgramDay(active.id, dayId)}
          onEdit={() => active.custom && setEditing(true)}
          onShare={() => {
            if (!active.custom) return
            void shareProgram(active.id).then(setShareMsg)
          }}
          onDelete={() => {
            if (!active.custom) return
            if (confirm(`Удалить протокол «${active.name}»?`)) {
              deleteProgram(active.id)
              setOpenId(programs.find((p) => p.id !== active.id)?.id ?? '')
            }
          }}
        />
      )}

      {active?.custom && editing && (
        <ProgramEditor
          program={active}
          onSave={(p) => {
            upsertProgram(p)
            setEditing(false)
          }}
          onCancel={() => setEditing(false)}
        />
      )}

      {active?.id === 'jump-90-100' && data.activeProgramId === 'jump-90-100' && (
        <JumpMeter logs={data.jumpLogs} onAdd={addJumpLog} onDelete={deleteJumpLog} />
      )}
    </div>
  )
}

function ProgramDetail({
  program,
  isActive,
  onActivate,
  onStart,
  onEdit,
  onShare,
  onDelete,
}: {
  program: Program
  isActive: boolean
  onActivate: () => void
  onStart: (dayId: string) => void
  onEdit: () => void
  onShare: () => void
  onDelete: () => void
}) {
  return (
    <section className={`program-detail program-detail--${program.tone}`}>
      <div className="program-detail__head">
        <div>
          <h2>{program.name}</h2>
          <p>{program.description}</p>
          {program.custom && (
            <p className="muted" style={{ marginTop: 6 }}>
              {program.shared ? 'Общий — виден друзьям' : 'Личный — только у тебя, пока не поделишься'}
            </p>
          )}
        </div>
        <div className="program-detail__actions">
          <button
            type="button"
            className={`btn ${isActive ? 'btn--subtle' : 'btn--primary'}`}
            onClick={onActivate}
          >
            {isActive ? 'Активна' : 'Сделать активной'}
          </button>
          {program.custom && (
            <>
              <button type="button" className="btn btn--subtle" onClick={onEdit}>
                Редактировать
              </button>
              <button type="button" className="btn btn--primary" onClick={onShare}>
                {program.shared ? 'Обновить в базе' : 'Поделиться'}
              </button>
              <button type="button" className="btn btn--danger" onClick={onDelete}>
                Удалить
              </button>
            </>
          )}
        </div>
      </div>

      {program.rules.length > 0 && (
        <div className="program-rules">
          <h3>Правила</h3>
          <ul>
            {program.rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}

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
                <p>
                  {day.duration}
                  {day.note ? ` · ${day.note}` : ''}
                </p>
              </div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  onActivate()
                  onStart(day.id)
                }}
              >
                Старт
              </button>
            </div>
            {day.exercises.length === 0 ? (
              <p className="empty">Нет упражнений — отредактируй протокол.</p>
            ) : (
              <ol className="day-card__list">
                {day.exercises.map((ex, i) => (
                  <li key={`${ex.exerciseId}-${i}`}>
                    <ExerciseLine exerciseId={ex.exerciseId} target={formatRepTarget(ex)} cue={ex.cue} />
                  </li>
                ))}
              </ol>
            )}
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

function ProgramEditor({
  program,
  onSave,
  onCancel,
}: {
  program: Program
  onSave: (p: Program) => void
  onCancel: () => void
}) {
  const { data, addExercise } = useStore()
  const [draft, setDraft] = useState<Program>(() => structuredClone(program))
  const [dayIdx, setDayIdx] = useState(0)
  const day = draft.days[dayIdx] ?? draft.days[0]

  const addDay = () => {
    const n = draft.days.length + 1
    const d: ProgramDay = {
      id: uid('day'),
      title: `День ${n}`,
      accent: `День ${n}`,
      duration: '~60 мин',
      exercises: [],
    }
    setDraft({ ...draft, days: [...draft.days, d] })
    setDayIdx(draft.days.length)
  }

  const patchDay = (next: ProgramDay) => {
    setDraft({
      ...draft,
      days: draft.days.map((d) => (d.id === next.id ? next : d)),
    })
  }

  const addEx = (exerciseId: string) => {
    if (!day) return
    const te: TemplateExercise = { exerciseId, sets: 3, reps: 10, repsMax: 12 }
    patchDay({ ...day, exercises: [...day.exercises, te] })
  }

  return (
    <section className="panel program-editor">
      <h2>Редактор: {draft.name}</h2>
      <div className="filters" style={{ marginTop: 12 }}>
        <label className="field-label">
          Название
          <input
            className="input"
            value={draft.name}
            onChange={(e) =>
              setDraft({
                ...draft,
                name: e.target.value,
                shortName: e.target.value.slice(0, 18) || draft.shortName,
              })
            }
          />
        </label>
        <label className="field-label">
          Коротко
          <input
            className="input"
            value={draft.shortName}
            onChange={(e) => setDraft({ ...draft, shortName: e.target.value })}
          />
        </label>
      </div>
      <label className="field-label" style={{ marginTop: 10 }}>
        Описание
        <input
          className="input"
          value={draft.description}
          onChange={(e) => setDraft({ ...draft, description: e.target.value })}
        />
      </label>

      <div className="segment" style={{ marginTop: 14 }} role="tablist">
        {draft.days.map((d, i) => (
          <button
            key={d.id}
            type="button"
            className={dayIdx === i ? 'is-active' : ''}
            onClick={() => setDayIdx(i)}
          >
            {d.accent}
          </button>
        ))}
        <button type="button" onClick={addDay}>
          + день
        </button>
      </div>

      {day && (
        <div style={{ marginTop: 14 }}>
          <div className="filters">
            <label className="field-label">
              Заголовок дня
              <input
                className="input"
                value={day.title}
                onChange={(e) => patchDay({ ...day, title: e.target.value, accent: e.target.value })}
              />
            </label>
            <label className="field-label">
              Длительность
              <input
                className="input"
                value={day.duration}
                onChange={(e) => patchDay({ ...day, duration: e.target.value })}
              />
            </label>
          </div>

          <ul className="editor-ex-list">
            {day.exercises.map((ex, i) => {
              const name = data.exercises.find((e) => e.id === ex.exerciseId)?.name ?? ex.exerciseId
              return (
                <li key={`${ex.exerciseId}-${i}`}>
                  <strong>{name}</strong>
                  <input
                    className="input input--num"
                    value={ex.sets}
                    onChange={(e) => {
                      const sets = Number(e.target.value) || 1
                      const next = [...day.exercises]
                      next[i] = { ...ex, sets }
                      patchDay({ ...day, exercises: next })
                    }}
                    aria-label="подходы"
                  />
                  <span>×</span>
                  <input
                    className="input input--num"
                    value={ex.reps}
                    onChange={(e) => {
                      const reps = Number(e.target.value) || 1
                      const next = [...day.exercises]
                      next[i] = { ...ex, reps }
                      patchDay({ ...day, exercises: next })
                    }}
                    aria-label="повторы"
                  />
                  <button
                    type="button"
                    className="icon-btn icon-btn--sm"
                    onClick={() =>
                      patchDay({
                        ...day,
                        exercises: day.exercises.filter((_, j) => j !== i),
                      })
                    }
                  >
                    ×
                  </button>
                </li>
              )
            })}
          </ul>

          <ExercisePicker onPick={addEx} onCreate={(name, muscle) => addEx(addExercise(name, muscle))} />
        </div>
      )}

      <div className="session-actions" style={{ position: 'static', marginTop: 16 }}>
        <button type="button" className="btn btn--ghost" onClick={onCancel}>
          Отмена
        </button>
        <button type="button" className="btn btn--primary" onClick={() => onSave(draft)}>
          Сохранить протокол
        </button>
      </div>
    </section>
  )
}

function ExercisePicker({
  onPick,
  onCreate,
}: {
  onPick: (id: string) => void
  onCreate: (name: string, muscle: import('../types').MuscleGroup) => void
}) {
  const { data } = useStore()
  const [q, setQ] = useState('')
  const [custom, setCustom] = useState('')
  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase()
    return data.exercises.filter((e) => !qq || e.name.toLowerCase().includes(qq))
  }, [data.exercises, q])

  const grouped = MUSCLE_ORDER.map((m) => ({
    m,
    items: filtered.filter((e) => e.muscle === m),
  })).filter((g) => g.items.length > 0)

  return (
    <div className="ex-picker">
      <input
        className="input"
        placeholder="Добавить упражнение…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <div className="ex-picker__list">
        {grouped.map((g) => (
          <div key={g.m}>
            <p className="picker-group">{g.m}</p>
            {g.items.slice(0, 8).map((e) => (
              <button key={e.id} type="button" className="picker-item" onClick={() => onPick(e.id)}>
                {e.name}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="inline-form">
        <input
          className="input"
          placeholder="Своё название"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
        />
        <button
          type="button"
          className="btn btn--subtle"
          onClick={() => {
            if (!custom.trim()) return
            onCreate(custom.trim(), 'другое')
            setCustom('')
          }}
        >
          + своё
        </button>
      </div>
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

  return (
    <section className="panel jump-meter">
      <div className="panel__head">
        <h2>Замер прыжка</h2>
      </div>
      <p className="muted">Только для протокола прыжка. Раз в неделю на свежих ногах.</p>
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
