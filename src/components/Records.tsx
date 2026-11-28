import { format, parseISO } from 'date-fns'
import { ru } from 'date-fns/locale'
import { useStore } from '../store'
import { computePRs, exerciseName } from '../lib/stats'
import { formatKg, roundNice } from '../lib/formulas'

export function Records() {
  const { data, scopedWorkouts, activeProgram, setView } = useStore()
  const prs = [...computePRs(scopedWorkouts).values()].sort((a, b) => b.e1rm - a.e1rm)

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>Рекорды</h1>
          {activeProgram && (
            <p className="muted" style={{ margin: '4px 0 0' }}>
              Протокол «{activeProgram.shortName}»
            </p>
          )}
        </div>
      </header>
      <p className="lede">
        Оценка 1ПМ — среднее формул Эпли и Бржицки. Считается только по активному протоколу.
      </p>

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
                лучший подход {pr.weight}×{pr.reps} ·{' '}
                {format(parseISO(pr.date), 'd MMM yyyy', { locale: ru })}
              </span>
              <span className="record-card__hint">
                ориентир на 5 повт ≈ {formatKg(roundNice(pr.e1rm * 0.87), 0)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
