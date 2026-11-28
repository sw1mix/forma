import { useMemo, useState } from 'react'
import { useStore } from '../store'
import type { MuscleGroup, SetEntry, WorkoutExercise } from '../types'
import { estimated1RM, formatKg } from '../lib/formulas'
import { HEIGHT_EXERCISE_IDS, MUSCLE_ORDER } from '../lib/exercises'
import { uid } from '../lib/storage'

function blankSet(): SetEntry {
  return { id: uid('s'), reps: 0, weight: 0, completed: true }
}

export function Session() {
  const { draft, updateDraft, saveSession, discardSession, data, addExercise } = useStore()
  const [pickerOpen, setPickerOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [customName, setCustomName] = useState('')
  const [customMuscle, setCustomMuscle] = useState<MuscleGroup>('другое')

  const usedIds = useMemo(
    () => new Set((draft?.exercises ?? []).map((e) => e.exerciseId)),
    [draft?.exercises],
  )

  const filtered = data.exercises.filter((e) => {
    if (usedIds.has(e.id)) return false
    if (!query.trim()) return true
    return e.name.toLowerCase().includes(query.trim().toLowerCase())
  })

  const grouped = MUSCLE_ORDER.map((muscle) => ({
    muscle,
    items: filtered.filter((e) => e.muscle === muscle),
  })).filter((g) => g.items.length > 0)

  if (!draft) return null

  const patch = (next: typeof draft) => updateDraft(next)

  const addExerciseToDraft = (exerciseId: string) => {
    const prev = draft.exercises.find((e) => e.exerciseId === exerciseId)
    const lastSets = prev?.sets
    const sets =
      lastSets && lastSets.length
        ? lastSets.map((s) => ({ ...blankSet(), weight: s.weight, reps: s.reps }))
        : [blankSet(), blankSet(), blankSet()]

    const history = [...data.workouts]
      .sort((a, b) => b.date.localeCompare(a.date))
      .flatMap((w) => w.exercises.filter((e) => e.exerciseId === exerciseId).map((e) => e.sets))
      .at(0)

    const seeded =
      history && history.length
        ? history.slice(0, 4).map((s) => ({
            ...blankSet(),
            weight: s.weight,
            reps: s.reps,
          }))
        : sets

    patch({
      ...draft,
      exercises: [
        ...draft.exercises,
        { id: uid('we'), exerciseId, sets: seeded.length ? seeded : [blankSet()] },
      ],
    })
    setPickerOpen(false)
    setQuery('')
  }

  const createCustom = () => {
    if (!customName.trim()) return
    const id = addExercise(customName, customMuscle)
    addExerciseToDraft(id)
    setCustomName('')
  }

  const updateEx = (weId: string, fn: (ex: WorkoutExercise) => WorkoutExercise) => {
    patch({
      ...draft,
      exercises: draft.exercises.map((ex) => (ex.id === weId ? fn(ex) : ex)),
    })
  }

  const removeEx = (weId: string) => {
    patch({ ...draft, exercises: draft.exercises.filter((ex) => ex.id !== weId) })
  }

  const totalVolume = draft.exercises.reduce(
    (sum, ex) =>
      sum +
      ex.sets.filter((s) => s.completed).reduce((a, s) => a + s.weight * s.reps, 0),
    0,
  )

  return (
    <div className="page session">
      <header className="session-head">
        <div>
          <label className="field-label" htmlFor="session-title">
            Название
          </label>
          <input
            id="session-title"
            className="input input--title"
            value={draft.title}
            onChange={(e) => patch({ ...draft, title: e.target.value })}
          />
        </div>
        <div className="session-head__meta">
          <label className="field-label" htmlFor="session-date">
            Дата
          </label>
          <input
            id="session-date"
            type="date"
            className="input"
            value={draft.date}
            onChange={(e) => patch({ ...draft, date: e.target.value })}
          />
        </div>
      </header>

      <p className="session-volume">
        Тоннаж тренировки: <strong>{Math.round(totalVolume)} кг</strong>
      </p>

      {draft.notes && <p className="session-note">{draft.notes}</p>}

      <div className="exercise-stack">
        {draft.exercises.map((ex, index) => {
          const meta = data.exercises.find((e) => e.id === ex.exerciseId)
          const isHeight = HEIGHT_EXERCISE_IDS.has(ex.exerciseId)
          return (
            <article key={ex.id} className="ex-block" style={{ animationDelay: `${index * 40}ms` }}>
              <div className="ex-block__head">
                <div>
                  <h3>{meta?.name ?? 'Упражнение'}</h3>
                  <span>{meta?.muscle}</span>
                  {ex.notes && <p className="ex-block__cue">{ex.notes}</p>}
                </div>
                <button type="button" className="icon-btn" onClick={() => removeEx(ex.id)} aria-label="Удалить">
                  ×
                </button>
              </div>

              <div className="sets-table">
                <div className="sets-table__head">
                  <span>#</span>
                  <span>{isHeight ? 'см' : 'кг'}</span>
                  <span>повт</span>
                  <span>{isHeight ? '—' : '1ПМ'}</span>
                  <span />
                </div>
                {ex.sets.map((set, i) => (
                  <SetRow
                    key={set.id}
                    index={i}
                    set={set}
                    heightMode={isHeight}
                    onChange={(next) =>
                      updateEx(ex.id, (cur) => ({
                        ...cur,
                        sets: cur.sets.map((s) => (s.id === set.id ? next : s)),
                      }))
                    }
                    onRemove={() =>
                      updateEx(ex.id, (cur) => ({
                        ...cur,
                        sets: cur.sets.length > 1 ? cur.sets.filter((s) => s.id !== set.id) : cur.sets,
                      }))
                    }
                  />
                ))}
              </div>

              <button
                type="button"
                className="btn btn--subtle"
                onClick={() => {
                  const last = ex.sets.at(-1)
                  updateEx(ex.id, (cur) => ({
                    ...cur,
                    sets: [
                      ...cur.sets,
                      {
                        ...blankSet(),
                        weight: last?.weight ?? 0,
                        reps: last?.reps ?? 0,
                      },
                    ],
                  }))
                }}
              >
                + подход
              </button>
            </article>
          )
        })}
      </div>

      <button type="button" className="btn btn--dashed" onClick={() => setPickerOpen(true)}>
        Добавить упражнение
      </button>

      <div className="session-actions">
        <button type="button" className="btn btn--ghost" onClick={discardSession}>
          Отмена
        </button>
        <button type="button" className="btn btn--primary" onClick={saveSession}>
          Сохранить
        </button>
      </div>

      {pickerOpen && (
        <div className="sheet" role="dialog" aria-modal="true" aria-label="Выбор упражнения">
          <div className="sheet__backdrop" onClick={() => setPickerOpen(false)} />
          <div className="sheet__panel">
            <div className="sheet__head">
              <h2>Упражнение</h2>
              <button type="button" className="icon-btn" onClick={() => setPickerOpen(false)}>
                ×
              </button>
            </div>
            <input
              className="input"
              placeholder="Поиск…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
            <div className="picker-list">
              {grouped.map((g) => (
                <div key={g.muscle}>
                  <p className="picker-group">{g.muscle}</p>
                  {g.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="picker-item"
                      onClick={() => addExerciseToDraft(item.id)}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              ))}
            </div>
            <div className="custom-ex">
              <p className="picker-group">Своё упражнение</p>
              <div className="custom-ex__row">
                <input
                  className="input"
                  placeholder="Название"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                />
                <select
                  className="input"
                  value={customMuscle}
                  onChange={(e) => setCustomMuscle(e.target.value as MuscleGroup)}
                >
                  {MUSCLE_ORDER.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <button type="button" className="btn btn--primary" onClick={createCustom}>
                  Добавить
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function SetRow({
  index,
  set,
  heightMode,
  onChange,
  onRemove,
}: {
  index: number
  set: SetEntry
  heightMode?: boolean
  onChange: (s: SetEntry) => void
  onRemove: () => void
}) {
  const e1rm = !heightMode && set.reps > 0 ? estimated1RM(set.weight, set.reps) : 0
  return (
    <div className={`sets-row ${set.completed ? '' : 'sets-row--off'}`}>
      <span className="sets-row__idx">{index + 1}</span>
      <input
        className="input input--num"
        inputMode="decimal"
        value={set.weight || ''}
        placeholder="0"
        onChange={(e) => onChange({ ...set, weight: Number(e.target.value) || 0 })}
      />
      <input
        className="input input--num"
        inputMode="numeric"
        value={set.reps || ''}
        placeholder="0"
        onChange={(e) => onChange({ ...set, reps: Number(e.target.value) || 0 })}
      />
      <span className="sets-row__e1rm">
        {heightMode ? (set.weight ? `${set.weight} см` : '—') : formatKg(e1rm, 0)}
      </span>
      <button type="button" className="icon-btn icon-btn--sm" onClick={onRemove} aria-label="Удалить подход">
        ×
      </button>
    </div>
  )
}
