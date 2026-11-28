import { useEffect, useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useStore } from '../store'
import { exerciseName } from '../lib/stats'
import { formatKg } from '../lib/formulas'
import { fetchBoard, withDefaultSheets, type BoardLift } from '../lib/sheets'

const LANE = ['#0b1f1a', '#0d7a5f', '#5a6f67', '#243832', '#6d8f78', '#3e5c50']

function usable(lifts: BoardLift[]): BoardLift[] {
  return lifts
    .map((lift) => ({
      ...lift,
      rows: lift.rows.filter((row) => row.name && row.name !== 'Без имени' && row.e1rm > 0),
    }))
    .filter((lift) => lift.rows.length > 0)
}

export function Hall() {
  const { data } = useStore()
  const [lifts, setLifts] = useState<BoardLift[] | null>(null)
  const [msg, setMsg] = useState('Собираю зал…')
  const [exerciseId, setExerciseId] = useState('')

  useEffect(() => {
    let cancelled = false
    const cfg = withDefaultSheets(data.sheets)
    if (!cfg.token) {
      setMsg('Войди по коду')
      return
    }
    void fetchBoard(cfg).then((r) => {
      if (cancelled) return
      if (!r.ok) {
        setLifts(null)
        setMsg(r.error)
        return
      }
      const next = usable(r.lifts)
      setLifts(next)
      setMsg(next.length ? '' : 'Пока не с чем сравнивать: в зале нет записанных максимумов.')
    })
    return () => {
      cancelled = true
    }
  }, [data.sheets?.token, data.sheets?.profile])

  const activeId =
    lifts?.some((lift) => lift.exerciseId === exerciseId)
      ? exerciseId
      : (lifts?.find((lift) => lift.exerciseId === 'leg-press')?.exerciseId ?? lifts?.[0]?.exerciseId ?? '')

  const active = lifts?.find((lift) => lift.exerciseId === activeId)
  const ranked = useMemo(() => {
    if (!active) return []
    return [...active.rows].sort((a, b) => b.e1rm - a.e1rm)
  }, [active])
  const leader = ranked[0]
  const names = useMemo(() => {
    const set = new Set<string>()
    lifts?.forEach((lift) => lift.rows.forEach((row) => set.add(row.name)))
    return [...set]
  }, [lifts])

  const overlay = useMemo(() => {
    if (!lifts) return []
    return lifts.map((lift) => {
      const point: Record<string, string | number | null> = {
        exercise: exerciseName(data.exercises, lift.exerciseId),
      }
      for (const name of names) {
        point[name] = lift.rows.find((row) => row.name === name)?.e1rm ?? null
      }
      return point
    })
  }, [lifts, names, data.exercises])

  const colorOf = (name: string) => {
    if (leader && name === leader.name) return '#c6ef2a'
    const idx = names.filter((n) => n !== leader?.name).indexOf(name)
    return LANE[idx % LANE.length]
  }

  return (
    <div className="page page--arena">
      <header className="page-head">
        <div>
          <h1>Зал</h1>
          <p className="muted" style={{ margin: '4px 0 0' }}>
            Чей максимум выше. Линия отмечает того, кто впереди в выбранном упражнении.
          </p>
        </div>
      </header>

      {lifts === null || !active ? (
        <p className="empty">{msg}</p>
      ) : (
        <>
          <div className="segment arena-picks" role="group" aria-label="Упражнение">
            {lifts.map((lift) => (
              <button
                key={lift.exerciseId}
                type="button"
                className={lift.exerciseId === activeId ? 'is-active' : ''}
                onClick={() => setExerciseId(lift.exerciseId)}
              >
                {exerciseName(data.exercises, lift.exerciseId)}
              </button>
            ))}
          </div>

          <section className="panel arena-board">
            <div className="panel__head">
              <h2>{exerciseName(data.exercises, active.exerciseId)}</h2>
              {leader && (
                <p className="arena-leader">
                  {leader.name} · {formatKg(leader.e1rm, 0)}
                  <span>
                    {' '}
                    из {leader.weight}×{leader.reps}
                  </span>
                </p>
              )}
            </div>
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height={Math.max(220, ranked.length * 56)}>
                <BarChart data={ranked} layout="vertical" margin={{ top: 8, right: 28, left: 8, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(11,31,26,0.08)" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fill: '#243832', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={78}
                    tick={{ fill: '#0b1f1a', fontSize: 13, fontWeight: 700 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(184,240,0,0.12)' }}
                    contentStyle={{
                      background: '#0b1f1a',
                      border: 'none',
                      borderRadius: 10,
                      color: '#f2f7f4',
                    }}
                    formatter={(value, _name, item) => {
                      const row = item?.payload as { weight?: number; reps?: number }
                      const from =
                        row?.weight && row?.reps ? ` · подход ${row.weight}×${row.reps}` : ''
                      return [`${value} кг${from}`, 'Максимум']
                    }}
                  />
                  {leader && (
                    <ReferenceLine
                      x={leader.e1rm}
                      stroke="#9ad400"
                      strokeWidth={3}
                      label={{
                        value: leader.name,
                        fill: '#0b1f1a',
                        fontSize: 12,
                        fontWeight: 700,
                        position: 'insideTopRight',
                      }}
                    />
                  )}
                  <Bar dataKey="e1rm" radius={[0, 8, 8, 0]} barSize={18}>
                    {ranked.map((row) => (
                      <Cell
                        key={row.name}
                        fill={row.name === leader?.name ? '#c6ef2a' : '#0d7a5f'}
                      />
                    ))}
                    <LabelList
                      dataKey="e1rm"
                      position="right"
                      formatter={(value) => `${value}`}
                      fill="#0b1f1a"
                      fontSize={12}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {overlay.length > 1 && names.length > 0 && (
            <section className="panel arena-board">
              <div className="panel__head">
                <h2>Все упражнения вместе</h2>
              </div>
              <ul className="arena-legend">
                {names.map((name) => (
                  <li key={name}>
                    <i style={{ background: colorOf(name) }} />
                    {name}
                  </li>
                ))}
              </ul>
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={overlay} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
                    <CartesianGrid stroke="rgba(11,31,26,0.08)" vertical={false} />
                    <XAxis
                      dataKey="exercise"
                      tick={{ fill: '#243832', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      interval={0}
                    />
                    <YAxis
                      tick={{ fill: '#243832', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      width={40}
                    />
                    <Tooltip
                      contentStyle={{
                        background: '#0b1f1a',
                        border: 'none',
                        borderRadius: 10,
                        color: '#f2f7f4',
                      }}
                      formatter={(value, name) => [`${value ?? '—'} кг`, String(name)]}
                    />
                    {names.map((name) => (
                      <Line
                        key={name}
                        type="monotone"
                        dataKey={name}
                        stroke={colorOf(name)}
                        strokeWidth={name === leader?.name ? 3.5 : 2}
                        dot={{ r: name === leader?.name ? 5 : 3, strokeWidth: 0 }}
                        connectNulls
                      />
                    ))}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}
