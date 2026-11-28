import { useEffect, useMemo, useState } from 'react'
import { format, parseISO } from 'date-fns'
import { ru } from 'date-fns/locale'
import { useStore } from '../store'
import { formatKg } from '../lib/formulas'
import { nextProgramDay } from '../lib/programs'
import {
  computePRs,
  exerciseName,
  recentPRs,
  trainingStreak,
  weekVolume,
  workoutsThisWeek,
} from '../lib/stats'
import { fetchBoard, mergeMyLifts, sortBoardLifts, withDefaultSheets, type BoardLift } from '../lib/sheets'
import { Crown } from './Crown'

export function Home() {
  const {
    data,
    setView,
    activeProgram,
    scopedWorkouts,
    startProgramDay,
    startFreeInProtocol,
    setActiveProgram,
  } = useStore()
  const who = data.sheets?.profile?.trim()

  const streak = trainingStreak(scopedWorkouts)
  const weekVol = weekVolume(scopedWorkouts)
  const weekCount = workoutsThisWeek(scopedWorkouts)
  const prs = recentPRs(scopedWorkouts, 45).slice(0, 4)
  const best = [...computePRs(scopedWorkouts).values()].sort((a, b) => b.e1rm - a.e1rm)[0]
  const [remote, setRemote] = useState<BoardLift[] | null>(null)

  useEffect(() => {
    let cancelled = false
    const cfg = withDefaultSheets(data.sheets)
    if (!cfg.token) return
    void fetchBoard(cfg).then((r) => {
      if (cancelled || !r.ok) return
      setRemote(
        sortBoardLifts(
          r.lifts
            .map((lift) => ({
              ...lift,
              rows: lift.rows.filter((row) => row.name && row.name !== 'Без имени' && row.e1rm > 0),
            }))
            .filter((lift) => lift.rows.length > 0),
        ),
      )
    })
    return () => {
      cancelled = true
    }
  }, [data.sheets?.token, data.sheets?.profile])

  const leaders = useMemo(() => {
    if (!remote) return null
    return mergeMyLifts(remote, data.workouts, who ?? '').slice(0, 4)
  }, [remote, data.workouts, who])

  const nextDay = activeProgram
    ? nextProgramDay(activeProgram, scopedWorkouts)
    : undefined

  return (
    <div className="page home">
      <header className="hero">
        <div className="hero__glow" aria-hidden />
        <p className="hero__brand">FORMA</p>
        <h1 className="hero__title">Дневник силы</h1>
        <p className="hero__lead">{who || 'Выбери протокол'}</p>
        <div className="hero__actions">
          {activeProgram ? (
            <>
              {nextDay && (
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => startProgramDay(activeProgram.id, nextDay.id)}
                >
                  Старт: {nextDay.accent}
                </button>
              )}
              <button type="button" className="btn btn--ghost" onClick={startFreeInProtocol}>
                Свободная тренировка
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
            onClick={() => {
              setActiveProgram('jump-90-100')
              setView('programs')
            }}
          >
            <strong>Прыжок 90→100+</strong>
            <span>Сила · мощность · скорость</span>
          </button>
          <button
            type="button"
            className={`home-program home-program--cookie ${data.activeProgramId === 'sasha-cookie' ? 'is-on' : ''}`}
            onClick={() => {
              setActiveProgram('sasha-cookie')
              setView('programs')
            }}
          >
            <strong>Саша · Cookie</strong>
            <span>Full body · история из Excel</span>
          </button>
          <button
            type="button"
            className={`home-program home-program--cyber ${data.activeProgramId === 'artyom-cyber' ? 'is-on' : ''}`}
            onClick={() => {
              setActiveProgram('artyom-cyber')
              setView('programs')
            }}
          >
            <strong>Артём · Cyber</strong>
            <span>Full body · жим 50 · ноги 200×11</span>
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

      {best && activeProgram && (
        <button type="button" className="home-record" onClick={() => setView('records')}>
          <span>Твой рекорд</span>
          <strong>{exerciseName(data.exercises, best.exerciseId)}</strong>
          <em>{formatKg(best.e1rm, 0)}</em>
          <span>
            подход {best.weight}×{best.reps}
          </span>
        </button>
      )}

      <div className="home-spotlights">
        <section className="spotlight spotlight--hall">
          <div className="spotlight__head">
            <div>
              <p>Рейтинг зала</p>
              <h2>Кто выше</h2>
            </div>
            <button type="button" className="spotlight__go" onClick={() => setView('hall')}>
              В зал
            </button>
          </div>
          {!leaders || leaders.length === 0 ? (
            <p className="spotlight__empty">
              Максимумы друзей появятся здесь.{' '}
              <button type="button" className="spotlight__go" onClick={() => setView('hall')}>
                Открыть зал
              </button>
            </p>
          ) : (
            <ul className="spotlight__list">
              {leaders.map((lift) => {
                const top = [...lift.rows].sort((a, b) => b.e1rm - a.e1rm)[0]
                return (
                  <li key={lift.exerciseId}>
                    <button type="button" className="spotlight-row" onClick={() => setView('hall')}>
                      <Crown />
                      <span>
                        <strong>{exerciseName(data.exercises, lift.exerciseId)}</strong>
                        <small>
                          {top.name} · {top.weight}×{top.reps}
                        </small>
                      </span>
                      <em>{formatKg(top.e1rm, 0)}</em>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        <section className="spotlight spotlight--mine">
          <div className="spotlight__head">
            <div>
              <p>Твои</p>
              <h2>Недавние рекорды</h2>
            </div>
            <button type="button" className="spotlight__go" onClick={() => setView('records')}>
              Все
            </button>
          </div>
          {!activeProgram ? (
            <p className="spotlight__empty">Выбери протокол.</p>
          ) : prs.length === 0 ? (
            <p className="spotlight__empty">Пока нет оценок 1ПМ в этом протоколе.</p>
          ) : (
            <ul className="spotlight__list">
              {prs.map((pr) => (
                <li key={pr.exerciseId}>
                  <button type="button" className="spotlight-row" onClick={() => setView('records')}>
                    <span>
                      <strong>{exerciseName(data.exercises, pr.exerciseId)}</strong>
                      <small>
                        {pr.weight}×{pr.reps} · {format(parseISO(pr.date), 'd MMM', { locale: ru })}
                      </small>
                    </span>
                    <em>{formatKg(pr.e1rm, 0)}</em>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

    </div>
  )
}
