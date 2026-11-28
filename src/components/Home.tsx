import { format, parseISO } from 'date-fns'
import { ru } from 'date-fns/locale'
import { useStore } from '../store'
import { formatKg } from '../lib/formulas'
import {
  exerciseName,
  recentPRs,
  trainingStreak,
  weekVolume,
  workoutsThisWeek,
  workoutVolume,
} from '../lib/stats'

export function Home() {
  const { data, startSession, setView, resumeSession } = useStore()
  const streak = trainingStreak(data.workouts)
  const weekVol = weekVolume(data.workouts)
  const weekCount = workoutsThisWeek(data.workouts)
  const prs = recentPRs(data.workouts, 45).slice(0, 4)
  const latest = [...data.workouts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3)

  return (
    <div className="page home">
      <header className="hero">
        <div className="hero__glow" aria-hidden />
        <p className="hero__brand">FORMA</p>
        <h1 className="hero__title">Дневник силы</h1>
        <p className="hero__lead">
          Фиксируй подходы, считай максимумы и смотри, куда растёт твоя форма.
        </p>
        <div className="hero__actions">
          <button type="button" className="btn btn--primary" onClick={() => setView('programs')}>
            Выбрать программу
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => startSession()}>
            Пустая сессия
          </button>
        </div>
      </header>

      <section className="panel home-programs">
        <div className="panel__head">
          <h2>Готовые протоколы</h2>
          <button type="button" className="link" onClick={() => setView('programs')}>
            Все
          </button>
        </div>
        <div className="home-program-grid">
          <button type="button" className="home-program home-program--jump" onClick={() => setView('programs')}>
            <strong>Прыжок 90→100+</strong>
            <span>Сила · мощность · скорость</span>
          </button>
          <button type="button" className="home-program home-program--cookie" onClick={() => setView('programs')}>
            <strong>Саша · Cookie</strong>
            <span>Full body с приседом и RDL</span>
          </button>
          <button type="button" className="home-program home-program--cyber" onClick={() => setView('programs')}>
            <strong>Артём · Cyber</strong>
            <span>Full body 20/20/20</span>
          </button>
        </div>
      </section>

      <section className="metrics" aria-label="Сводка">
        <article className="metric">
          <span className="metric__label">Серия</span>
          <strong className="metric__value">
            {streak}
            <span className="metric__unit">дн</span>
          </strong>
        </article>
        <article className="metric">
          <span className="metric__label">Неделя</span>
          <strong className="metric__value">
            {weekCount}
            <span className="metric__unit">трен</span>
          </strong>
        </article>
        <article className="metric metric--wide">
          <span className="metric__label">Тоннаж за неделю</span>
          <strong className="metric__value">
            {weekVol >= 1000 ? (weekVol / 1000).toFixed(1) : Math.round(weekVol)}
            <span className="metric__unit">{weekVol >= 1000 ? 'т' : 'кг'}</span>
          </strong>
        </article>
      </section>

      <section className="panel">
        <div className="panel__head">
          <h2>Недавние рекорды</h2>
          <button type="button" className="link" onClick={() => setView('records')}>
            Все
          </button>
        </div>
        {prs.length === 0 ? (
          <p className="empty">Пока нет оценок 1ПМ — сохрани первую тренировку.</p>
        ) : (
          <ul className="pr-list">
            {prs.map((pr) => (
              <li key={pr.exerciseId}>
                <div>
                  <strong>{exerciseName(data.exercises, pr.exerciseId)}</strong>
                  <span>
                    {pr.weight}×{pr.reps} · {format(parseISO(pr.date), 'd MMM', { locale: ru })}
                  </span>
                </div>
                <em>{formatKg(pr.e1rm)}</em>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel">
        <div className="panel__head">
          <h2>Последние тренировки</h2>
          <button type="button" className="link" onClick={() => setView('history')}>
            История
          </button>
        </div>
        {latest.length === 0 ? (
          <p className="empty">История пуста. Нажми «Начать тренировку».</p>
        ) : (
          <ul className="session-list">
            {latest.map((w) => (
              <li key={w.id}>
                <button type="button" className="session-row" onClick={() => resumeSession(w)}>
                  <div>
                    <strong>{w.title}</strong>
                    <span>
                      {format(parseISO(w.date), 'EEEE, d MMMM', { locale: ru })} ·{' '}
                      {w.exercises.length} упр.
                    </span>
                  </div>
                  <em>{Math.round(workoutVolume(w))} кг</em>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
