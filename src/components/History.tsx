import { format, parseISO } from 'date-fns'
import { ru } from 'date-fns/locale'
import { useStore } from '../store'
import { downloadProgressXlsx } from '../lib/excelExport'
import { exerciseName, workoutSets, workoutVolume } from '../lib/stats'
import { formatKg, estimated1RM } from '../lib/formulas'
import { useState } from 'react'

export function History() {
  const {
    data,
    resumeSession,
    deleteWorkout,
    startFreeInProtocol,
    setView,
    activeProgram,
    scopedWorkouts,
  } = useStore()
  const [openId, setOpenId] = useState<string | null>(null)

  const sorted = [...scopedWorkouts].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>История</h1>
          {activeProgram && (
            <p className="muted" style={{ margin: '4px 0 0' }}>
              На экране — «{activeProgram.shortName}». Excel — весь твой дневник.
            </p>
          )}
        </div>
        <div className="hero__actions">
          <button
            type="button"
            className="btn btn--subtle"
            onClick={() =>
              void downloadProgressXlsx(data, data.sheets?.profile || 'FORMA')
            }
          >
            Excel
          </button>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => (activeProgram ? startFreeInProtocol() : setView('programs'))}
          >
            {activeProgram ? 'Новая' : 'Протокол'}
          </button>
        </div>
      </header>

      {!activeProgram ? (
        <p className="empty">Выбери активный протокол — история без него пустая.</p>
      ) : sorted.length === 0 ? (
        <p className="empty">В этом протоколе тренировок пока нет.</p>
      ) : (
        <ul className="history-list">
          {sorted.map((w) => {
            const open = openId === w.id
            return (
              <li key={w.id} className="history-item">
                <button
                  type="button"
                  className="history-item__toggle"
                  onClick={() => setOpenId(open ? null : w.id)}
                >
                  <div>
                    <strong>{w.title}</strong>
                    <span>
                      {format(parseISO(w.date), 'd MMMM yyyy, EEEEEE', { locale: ru })} ·{' '}
                      {workoutSets(w)} подх. · {Math.round(workoutVolume(w))} кг
                    </span>
                  </div>
                  <span className="chevron">{open ? '▾' : '▸'}</span>
                </button>

                {open && (
                  <div className="history-detail">
                    {w.exercises.map((ex) => {
                      const best = ex.sets
                        .filter((s) => s.completed && s.reps > 0)
                        .reduce((max, s) => {
                          const e = estimated1RM(s.weight, s.reps)
                          return e > max ? e : max
                        }, 0)
                      return (
                        <div key={ex.id} className="history-ex">
                          <div className="history-ex__head">
                            <strong>{exerciseName(data.exercises, ex.exerciseId)}</strong>
                            <em>e1ПМ {formatKg(best, 0)}</em>
                          </div>
                          <p>
                            {ex.sets
                              .filter((s) => s.completed)
                              .map((s) => `${s.weight}×${s.reps}`)
                              .join(' · ')}
                          </p>
                        </div>
                      )
                    })}
                    <div className="history-actions">
                      <button type="button" className="btn btn--subtle" onClick={() => resumeSession(w)}>
                        Редактировать
                      </button>
                      <button
                        type="button"
                        className="btn btn--danger"
                        onClick={() => {
                          if (confirm('Удалить тренировку?')) deleteWorkout(w.id)
                        }}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
