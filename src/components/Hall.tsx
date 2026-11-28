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
import { fetchBoard, sortBoardLifts, withDefaultSheets, type BoardLift } from '../lib/sheets'
import { Crown } from './Crown'

const LANE = ['#0d7a5f', '#0b1f1a', '#5a6f67', '#243832', '#6d8f78']
const LIME = '#c6ef2a'

function usable(lifts: BoardLift[]): BoardLift[] {
  return sortBoardLifts(
    lifts
      .map((lift) => ({
        ...lift,
        rows: [...lift.rows]
          .filter((row) => row.name && row.name !== 'Без имени' && row.e1rm > 0)
          .sort((a, b) => b.e1rm - a.e1rm),
      }))
      .filter((lift) => lift.rows.length > 0),
  )
}

function NameTick({
  x = 0,
  y = 0,
  payload,
  leader,
}: {
  x?: number
  y?: number
  payload?: { value?: string }
  leader?: string
}) {
  const name = String(payload?.value ?? '')
  const lead = name === leader && name.length > 0
  return (
    <g transform={`translate(${x},${y})`}>
      {lead && (
        <svg x={-108} y={-8} width={16} height={16} viewBox="0 0 24 24" aria-hidden>
          <path
            fill="#c9a227"
            d="M3.2 17.2h17.6v2.4H3.2v-2.4Zm1.1-1.6 2.2-6.4 3.9 3.2L12 4.4l1.6 8 3.9-3.2 2.2 6.4H4.3Z"
          />
        </svg>
      )}
      <text
        x={-6}
        dy={4}
        textAnchor="end"
        fill="#0b1f1a"
        fontSize={13}
        fontWeight={700}
      >
        {name}
      </text>
    </g>
  )
}

function markKind(id: string) {
  if (id === 'bench' || id === 'incline-bench') return 'barbell'
  if (id === 'dumbbell-press') return 'dumbbell'
  if (id === 'squat' || id === 'front-squat') return 'squat'
  if (id === 'leg-press') return 'sled'
  if (id === 'seated-row' || id === 'barbell-row' || id === 'db-row') return 'row'
  if (id === 'lat-pulldown' || id === 'lat-pulldown-neutral' || id === 'pullup') return 'pulldown'
  if (id === 'rdl' || id === 'deadlift' || id === 'hang-high-pull') return 'hinge'
  if (id === 'leg-curl' || id === 'leg-ext') return 'knee'
  if (id.includes('curl')) return 'curl'
  if (id === 'triceps-pushdown' || id === 'skullcrushers') return 'pushdown'
  if (id === 'ohp' || id === 'push-press') return 'overhead'
  if (id.includes('raise') || id === 'face-pull') return 'raise'
  if (id === 'pec-deck' || id === 'cable-fly') return 'fly'
  if (id === 'chest-press-machine' || id === 'explosive-pushup') return 'press'
  if (id === 'bulgarian-split' || id === 'lunges') return 'lunge'
  if (id === 'calf-raise') return 'calf'
  return 'core'
}

function LiftMark({ id }: { id: string }) {
  const stroke = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  const kind = markKind(id)
  return (
    <svg className="lift-mark" viewBox="0 0 24 24" aria-hidden>
      {kind === 'barbell' && (
        <>
          <path {...stroke} d="M3 12h18M6.5 9v6M17.5 9v6M3 10.2v3.6M21 10.2v3.6" />
        </>
      )}
      {kind === 'dumbbell' && (
        <>
          <path {...stroke} d="M3 12h6M15 12h6M5 9.5v5M7.5 9.5v5M16.5 9.5v5M19 9.5v5" />
        </>
      )}
      {kind === 'squat' && (
        <>
          <path {...stroke} d="M8 6.5h8M12 6.5v4.5M7.5 19.5 12 11l4.5 8.5" />
        </>
      )}
      {kind === 'sled' && <path {...stroke} d="M4 17.5 13 8h7M13 8v10" />}
      {kind === 'row' && <path {...stroke} d="M3.5 12h11M12 8l5.5 4L12 16" />}
      {kind === 'pulldown' && <path {...stroke} d="M7 5h10M12 5v8M8 11l4 5 4-5" />}
      {kind === 'hinge' && <path {...stroke} d="M5 17h14M8 17v-3.5M16 17v-3.5M12 6.5v7" />}
      {kind === 'curl' && <path {...stroke} d="M8 5.5v5.2c0 3.2 8 3.2 8 7.3" />}
      {kind === 'pushdown' && <path {...stroke} d="M8.5 5h7M12 5v8M8 13.2 12 18l4-4.8" />}
      {kind === 'overhead' && <path {...stroke} d="M8 6.5h8M12 6.5V12M8.5 19.5 12 12l3.5 7.5" />}
      {kind === 'raise' && <path {...stroke} d="M12 20v-6M12 14 6 8M12 14l6-6" />}
      {kind === 'fly' && (
        <>
          <path {...stroke} d="M12 14C10 8 6 8 4 12" />
          <path {...stroke} d="M12 14c2-6 6-6 8-2" />
        </>
      )}
      {kind === 'press' && <path {...stroke} d="M5 8h14M8 8v8h8V8" />}
      {kind === 'knee' && <path {...stroke} d="M4 16h6l3.2-7 3 4.2H20" />}
      {kind === 'lunge' && <path {...stroke} d="M8 19V11h7V6M15 11l4.5 8" />}
      {kind === 'calf' && <path {...stroke} d="M7 18.5h10M12 18.5V9M9 12l3-3.5L15 12" />}
      {kind === 'core' && <path {...stroke} d="M6.5 8h11M6.5 12h11M6.5 16h11" />}
    </svg>
  )
}

function BarTip({
  active,
  payload,
}: {
  active?: boolean
  payload?: { payload: BoardLift['rows'][number] & { place: string } }[]
}) {
  const row = payload?.[0]?.payload
  if (!active || !row) return null
  return (
    <div className="arena-tip">
      <strong>
        {row.place}. {row.name}
      </strong>
      <span>
        {row.e1rm} кг · {row.weight}×{row.reps}
      </span>
    </div>
  )
}

function ExerciseTick({
  x = 0,
  y = 0,
  payload,
}: {
  x?: number
  y?: number
  payload?: { value?: string }
}) {
  const label = String(payload?.value ?? '')
  return (
    <text
      x={x}
      y={y + 6}
      textAnchor="end"
      fill="#243832"
      fontSize={11}
      transform={`rotate(-90 ${x} ${y + 6})`}
    >
      {label}
    </text>
  )
}

function LineTip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: { name?: string; value?: number }[]
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="arena-tip">
      <strong>{label}</strong>
      {payload.map((item) => (
        <span key={String(item.name)}>
          {item.name}: {item.value ?? '—'} кг
        </span>
      ))}
    </div>
  )
}

function LiftChart({
  title,
  exerciseId,
  rows,
}: {
  title: string
  exerciseId: string
  rows: BoardLift['rows']
}) {
  const leader = rows[0]
  const ranked = rows.map((row, index) => ({
    ...row,
    place: String(index + 1),
    mark: `${row.e1rm} · ${index + 1}`,
  }))
  return (
    <section className="panel arena-board">
      <div className="panel__head">
        <h2>
          <LiftMark id={exerciseId} />
          {title}
        </h2>
        {leader && (
          <p className="arena-leader">
            <Crown size={15} />
            {leader.name} · {formatKg(leader.e1rm, 0)}
          </p>
        )}
      </div>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height={Math.max(148, rows.length * 48)}>
          <BarChart data={ranked} layout="vertical" margin={{ top: 8, right: 56, left: 8, bottom: 0 }}>
            <CartesianGrid stroke="rgba(11,31,26,0.08)" horizontal={false} />
            <XAxis type="number" tick={{ fill: '#243832', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis
              type="category"
              dataKey="name"
              width={118}
              tick={<NameTick leader={leader?.name} />}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip cursor={{ fill: 'rgba(184,240,0,0.16)' }} content={<BarTip />} />
            {leader && <ReferenceLine x={leader.e1rm} stroke={LIME} strokeWidth={4} />}
            <Bar dataKey="e1rm" radius={[0, 8, 8, 0]} barSize={16}>
              {ranked.map((row) => (
                <Cell key={row.name} fill={row.name === leader?.name ? LIME : '#0d7a5f'} />
              ))}
              <LabelList dataKey="mark" position="right" fill="#0b1f1a" fontSize={12} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export function Hall() {
  const { data } = useStore()
  const [lifts, setLifts] = useState<BoardLift[] | null>(null)
  const [msg, setMsg] = useState('Собираю зал…')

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

  const names = useMemo(() => {
    const set = new Set<string>()
    lifts?.forEach((lift) => lift.rows.forEach((row) => set.add(row.name)))
    return [...set]
  }, [lifts])

  const champion = useMemo(() => {
    const tops = (lifts ?? []).map((lift) => lift.rows[0]).filter((row) => row)
    tops.sort((a, b) => b.e1rm - a.e1rm)
    return tops[0]?.name ?? ''
  }, [lifts])

  const overlay = useMemo(() => {
    return (lifts ?? []).map((lift) => {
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
    if (name === champion) return LIME
    const idx = names.filter((n) => n !== champion).indexOf(name)
    return LANE[idx % LANE.length]
  }

  return (
    <div className="page page--arena">
      <header className="page-head">
        <div>
          <h1>Зал</h1>
          <p className="muted" style={{ margin: '4px 0 0' }}>
            Жёлто-зелёная линия — чей максимум выше в этом упражнении.
          </p>
        </div>
      </header>

      {lifts === null || lifts.length === 0 ? (
        <p className="empty">{msg}</p>
      ) : (
        <>
          <div className="arena-grid">
            {lifts.map((lift) => (
              <LiftChart
                key={lift.exerciseId}
                exerciseId={lift.exerciseId}
                title={exerciseName(data.exercises, lift.exerciseId)}
                rows={lift.rows}
              />
            ))}
          </div>

          {overlay.length > 1 && names.length > 0 && (
            <section className="panel arena-board">
              <div className="panel__head">
                <h2>Все вместе</h2>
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
                <ResponsiveContainer width="100%" height={460}>
                  <LineChart data={overlay} margin={{ top: 12, right: 12, left: 0, bottom: 4 }}>
                    <CartesianGrid stroke="rgba(11,31,26,0.08)" vertical={false} />
                    <XAxis
                      dataKey="exercise"
                      tick={<ExerciseTick />}
                      axisLine={false}
                      tickLine={false}
                      interval={0}
                      height={168}
                    />
                    <YAxis
                      tick={{ fill: '#243832', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      width={40}
                    />
                    <Tooltip content={<LineTip />} />
                    {names.map((name) => (
                      <Line
                        key={name}
                        type="linear"
                        dataKey={name}
                        stroke={colorOf(name)}
                        strokeWidth={name === champion ? 3.5 : 2}
                        dot={{ r: name === champion ? 5 : 3, strokeWidth: 0, fill: colorOf(name) }}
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
