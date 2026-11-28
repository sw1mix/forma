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
  const {
    data,
    setView,
    resumeSession,
    activeProgram,
    scopedWorkouts,
    startProgramDay,
    startFreeInProtocol,
    setSheetsConfig,
  } = useStore()
  const needsProfile = !data.sheets?.profile?.trim()

  const streak = trainingStreak(scopedWorkouts)
  const weekVol = weekVolume(scopedWorkouts)
  const weekCount = workoutsThisWeek(scopedWorkouts)
  const prs = recentPRs(scopedWorkouts, 45).slice(0, 4)
  const latest = [...scopedWorkouts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3)

  const nextDay = activeProgram?.days[0]

  return (
    <div className="page home">
      <header className="hero">
        <div className="hero__glow" aria-hidden />
        <p className="hero__brand">FORMA</p>
        <h1 className="hero__title">Дневник силы</h1>
        <p className="hero__lead">
          {activeProgram
            ? `Активный протокол: ${activeProgram.name}. Статистика и история только по нему.`
            : 'Выбери протокол — серия, неделя и история считаются только внутри него.'}
        </p>
        <div className="hero__actions">
          {activeProgram && nextDay ? (
            <>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => startProgramDay(activeProgram.id, nextDay.id)}
              >
                Старт: {nextDay.accent}
              </button>
              <button type="button" className="btn btn--ghost" onClick={() => setView('programs')}>
                Дни протокола
              </button>
            </>
          ) : (
            <button type="button" className="btn btn--primary" onClick={() => setView('programs')}>
              Выбрать протокол
            </button>
          )}
        </div>
      </header>

      {needsProfile && (
        <section className="panel">
          <h2>Как тебя зовут?</h2>
          <p className="muted">Один раз — и синк с общей базой заработает. Ссылку на таблицу знать не нужно.</p>
          <div className="segment" style={{ marginTop: 10 }}>
            {['Саша', 'Артём', 'Илья'].map((name) => (
              <button
                key={name}
                type="button"
                onClick={() =>
                  setSheetsConfig({
                    webhookUrl: '',
                    profile: name,
                  })
                }
              >
                {name}
              </button>
            ))}
          </div>
          <button type="button" className="link" style={{ marginTop: 10 }} onClick={() => setView('settings')}>
            Другое имя →
          </button>
        </section>
      )}

      {!activeProgram && (
        <section className="panel">
          <p className="empty" style={{ paddingTop: 6 }}>
            Без активного протокола сводка и история пустые — так данные друзей не смешиваются.
            Открой «Программы», сделай протокол активным или создай свой.
          </p>
        </section>
      )}

      {activeProgram && (
        <section className="panel active-chip">
          <div className="panel__head">
            <h2>{activeProgram.shortName}</h2>
            <button type="button" className="link" onClick={startFreeInProtocol}>
              Свободная тренировка
            </button>
          </div>
          <p className="muted" style={{ margin: 0 }}>
            «Свободная» — разовый день внутри этого протокола, без шаблона упражнений. Отдельная
            «пустая сессия вне протокола» больше не нужна.
          </p>
        </section>
      )}

      <section className="panel home-programs">
        <div className="panel__head">
          <h2>Протоколы</h2>
          <button type="button" className="link" onClick={() => setView('programs')}>
            Все / создать
          </button>
        </div>
        <div className="home-program-grid">
          <button
            type="button"
            className={`home-program home-program--jump ${data.activeProgramId === 'jump-90-100' ? 'is-on' : ''}`}
            onClick={() => setView('programs')}
          >
            <strong>Прыжок 90→100+</strong>
            <span>Сила · мощность · скорость</span>
          </button>
          <button
            type="button"
            className={`home-program home-program--cookie ${data.activeProgramId === 'sasha-cookie' ? 'is-on' : ''}`}
            onClick={() => setView('programs')}
          >
            <strong>Саша · Cookie</strong>
            <span>Full body + прогресс из таблицы</span>
          </button>
          <button
            type="button"
            className={`home-program home-program--cyber ${data.activeProgramId === 'artyom-cyber' ? 'is-on' : ''}`}
            onClick={() => setView('programs')}
          >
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
        {!activeProgram ? (
          <p className="empty">Выбери протокол.</p>
        ) : prs.length === 0 ? (
          <p className="empty">Пока нет оценок 1ПМ в этом протоколе.</p>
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
        {!activeProgram ? (
          <p className="empty">Выбери протокол.</p>
        ) : latest.length === 0 ? (
          <p className="empty">В этом протоколе пока нет тренировок.</p>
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
