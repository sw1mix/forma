import { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useStore } from '../store'
import { exerciseProgress, weeklyVolumeSeries } from '../lib/stats'

type Metric = 'e1rm' | 'bestWeight' | 'volume'

export function Progress() {
  const { data, scopedWorkouts, activeProgram, setView } = useStore()
  const usedExerciseIds = useMemo(() => {
    const ids = new Set<string>()
    scopedWorkouts.forEach((w) => w.exercises.forEach((e) => ids.add(e.exerciseId)))
    return [...ids]
  }, [scopedWorkouts])

  const options = data.exercises.filter((e) => usedExerciseIds.includes(e.id))
  const [exerciseId, setExerciseId] = useState(options[0]?.id ?? '')
  const [metric, setMetric] = useState<Metric>('e1rm')

  const activeId = options.some((o) => o.id === exerciseId) ? exerciseId : options[0]?.id ?? ''
  const points = activeId ? exerciseProgress(scopedWorkouts, activeId) : []
  const weekly = weeklyVolumeSeries(scopedWorkouts, 8)

  const metricLabel =
    metric === 'e1rm' ? 'Оценка 1ПМ' : metric === 'bestWeight' ? 'Рабочий вес' : 'Тоннаж'

  const delta =
    points.length >= 2
      ? points[points.length - 1][metric] - points[0][metric]
      : null

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <h1>Прогресс</h1>
          {activeProgram && (
            <p className="muted" style={{ margin: '4px 0 0' }}>
              Протокол «{activeProgram.shortName}». Максимум — среднее формул Эпли и Бржицки, это фамилии авторов.
            </p>
          )}
        </div>
      </header>

      {!activeProgram ? (
        <p className="empty">
          Выбери активный протокол.{' '}
          <button type="button" className="link" onClick={() => setView('programs')}>
            К программам
          </button>
        </p>
      ) : null}

      <section className="panel">
        <div className="panel__head">
          <h2>Тоннаж по неделям</h2>
        </div>
        <div className="chart-wrap">
          {weekly.every((w) => w.volume === 0) ? (
            <p className="empty">Недостаточно данных для графика.</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weekly}>
                <CartesianGrid stroke="rgba(11,31,26,0.08)" vertical={false} />
                <XAxis dataKey="label" tick={{ fill: '#4a5c55', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#4a5c55', fontSize: 12 }} axisLine={false} tickLine={false} width={42} />
                <Tooltip
                  contentStyle={{
                    background: '#0b1f1a',
                    border: 'none',
                    borderRadius: 10,
                    color: '#f2f7f4',
                  }}
                  formatter={(value) => [`${value} кг`, 'Тоннаж']}
                />
                <Bar dataKey="volume" fill="#0d7a5f" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </section>

      <section className="panel">
        <div className="panel__head">
          <h2>Динамика упражнения</h2>
        </div>

        {options.length === 0 ? (
          <p className="empty">Сначала залогируй тренировки с упражнениями.</p>
        ) : (
          <>
            <div className="filters">
              <label className="field-label">
                Упражнение
                <select
                  className="input"
                  value={activeId}
                  onChange={(e) => setExerciseId(e.target.value)}
                >
                  {options.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}
                    </option>
                  ))}
                </select>
              </label>
              <div className="segment" role="group" aria-label="Метрика">
                {(
                  [
                    ['e1rm', '1ПМ'],
                    ['bestWeight', 'Вес'],
                    ['volume', 'Тоннаж'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={metric === key ? 'is-active' : ''}
                    onClick={() => setMetric(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {delta !== null && (
              <p className={`delta ${delta >= 0 ? 'delta--up' : 'delta--down'}`}>
                {delta >= 0 ? '+' : ''}
                {Math.round(delta * 10) / 10} кг по «{metricLabel}» за период
              </p>
            )}

            <div className="chart-wrap">
              {points.length < 2 ? (
                <p className="empty">Нужно минимум две сессии с этим упражнением.</p>
              ) : (
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={points}>
                    <defs>
                      <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#b8f000" stopOpacity={0.55} />
                        <stop offset="100%" stopColor="#b8f000" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(11,31,26,0.08)" vertical={false} />
                    <XAxis dataKey="label" tick={{ fill: '#4a5c55', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis
                      domain={['auto', 'auto']}
                      tick={{ fill: '#4a5c55', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      width={42}
                    />
                    <Tooltip
                      contentStyle={{
                        background: '#0b1f1a',
                        border: 'none',
                        borderRadius: 10,
                        color: '#f2f7f4',
                      }}
                      formatter={(value) => [`${value} кг`, metricLabel]}
                    />
                    <Area
                      type="monotone"
                      dataKey={metric}
                      stroke="#0b1f1a"
                      strokeWidth={2.5}
                      fill="url(#g1)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  )
}
