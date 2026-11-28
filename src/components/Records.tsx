import { useEffect, useState } from 'react'
import { format, parseISO } from 'date-fns'
import { ru } from 'date-fns/locale'
import { useStore } from '../store'
import { computePRs, exerciseName } from '../lib/stats'
import { formatKg, roundNice } from '../lib/formulas'
import { fetchBoard, withDefaultSheets, type BoardLift, type BoardPerson } from '../lib/sheets'
import { AvatarFace } from './AvatarFace'

function workoutsWord(n: number): string {
  const n10 = n % 10
  const n100 = n % 100
  if (n10 === 1 && n100 !== 11) return 'тренировка'
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return 'тренировки'
  return 'тренировок'
}

export function Records() {
  const { data, scopedWorkouts, activeProgram, setView } = useStore()
  const prs = [...computePRs(scopedWorkouts).values()].sort((a, b) => b.e1rm - a.e1rm)
  const [people, setPeople] = useState<BoardPerson[] | null>(null)
  const [lifts, setLifts] = useState<BoardLift[]>([])
  const [boardMsg, setBoardMsg] = useState('Считаю зал…')

  useEffect(() => {
    let cancelled = false
    const cfg = withDefaultSheets(data.sheets)
    if (!cfg.token) {
      setBoardMsg('Войди по коду')
      return
    }
    void fetchBoard(cfg).then((r) => {
      if (cancelled) return
      if (!r.ok) {
        setPeople(null)
        setBoardMsg(r.error)
        return
      }
      setPeople(r.people)
      setLifts(r.lifts)
      setBoardMsg('')
    })
    return () => {
      cancelled = true
    }
  }, [data.sheets?.token, data.sheets?.profile, data.workouts.length])

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>Рекорды</h1>
          {activeProgram && (
            <p className="muted" style={{ margin: '4px 0 0' }}>
              Твои оценки — по протоколу «{activeProgram.shortName}». Зал — по всем тренировкам каждого.
            </p>
          )}
        </div>
      </header>

      <section className="panel formula-card">
        <h2>Максимум на 1 повтор</h2>
        <p className="muted">
          Эпли и Бржицки — фамилии двух авторов, не опечатки. По подходу до 12 повторов берём среднее
          их оценок. Если повторов больше, остаётся только формула Эпли: на длинных подходах она
          меньше раздувает цифру.
        </p>
        <div className="formula-eq">
          <p>
            <strong>Эпли</strong>
            <span>вес × (1 + повторы / 30)</span>
          </p>
          <p>
            <strong>Бржицки</strong>
            <span>вес × 36 / (37 − повторы)</span>
          </p>
        </div>
      </section>

      <section className="panel">
        <h2>Зал</h2>
        <p className="muted">Кто больше тренируется и у кого выше оценка максимума.</p>
        {people === null ? (
          <p className="empty">{boardMsg}</p>
        ) : people.length === 0 ? (
          <p className="empty">В таблице пока никого нет.</p>
        ) : (
          <ol className="board">
            {people.map((p, i) => (
              <li key={`${p.name}-${i}`} className={p.me ? 'board-row is-me' : 'board-row'}>
                <span className="board-row__rank">{i + 1}</span>
                <AvatarFace src={p.avatar} name={p.name} />
                <div>
                  <strong>{p.name}</strong>
                  <span className="muted">
                    {p.workouts} {workoutsWord(p.workouts)}
                    {p.bestE1rm
                      ? ` · ${exerciseName(data.exercises, p.bestExerciseId || '')} ${formatKg(p.bestE1rm, 0)}`
                      : ''}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        )}
        {lifts.length > 0 && (
          <div className="lift-board">
            {lifts.map((lift) => (
              <article key={lift.exerciseId}>
                <h3>{exerciseName(data.exercises, lift.exerciseId)}</h3>
                <ol>
                  {lift.rows.map((row, i) => (
                    <li key={`${row.name}-${i}`} className={row.me ? 'is-me' : ''}>
                      <span>{i + 1}. {row.name}</span>
                      <strong>{formatKg(row.e1rm, 0)}</strong>
                      <em>
                        {row.weight}×{row.reps}
                      </em>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="panel">
        <h2>Твои рекорды</h2>
        {!activeProgram ? (
          <p className="empty">
            Выбери протокол.{' '}
            <button type="button" className="link" onClick={() => setView('programs')}>
              К программам
            </button>
          </p>
        ) : prs.length === 0 ? (
          <p className="empty">Рекордов в этом протоколе ещё нет.</p>
        ) : (
          <ul className="records-grid">
            {prs.map((pr, i) => (
              <li key={pr.exerciseId} className="record-card" style={{ animationDelay: `${i * 35}ms` }}>
                <span className="record-card__rank">#{i + 1}</span>
                <strong>{exerciseName(data.exercises, pr.exerciseId)}</strong>
                <em className="record-card__max">{formatKg(pr.e1rm, 0)}</em>
                <span className="record-card__meta">
                  подход {pr.weight}×{pr.reps} ·{' '}
                  {format(parseISO(pr.date), 'd MMM yyyy', { locale: ru })}
                </span>
                <span className="record-card__hint">
                  ориентир на 5 повт ≈ {formatKg(roundNice(pr.e1rm * 0.87), 0)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
