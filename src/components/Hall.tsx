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
import {
  ArrowBigDown,
  ArrowDownToLine,
  BicepsFlexed,
  Dumbbell,
  Footprints,
  GalleryVertical,
  PersonStanding,
  StretchHorizontal,
  Weight,
  type LucideIcon,
} from 'lucide-react'
import { useStore } from '../store'
import { exerciseName } from '../lib/stats'
import { formatKg } from '../lib/formulas'
import { fetchBoard, mergeMyLifts, sortBoardLifts, withDefaultSheets, type BoardLift } from '../lib/sheets'
import { AvatarFace } from './AvatarFace'
import { Crown } from './Crown'

const PEOPLE = ['#c6ef2a', '#128a9b', '#e07a3d', '#5b4b8a', '#d94f70', '#0b1f1a']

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

function iconFor(id: string): LucideIcon {
  if (id === 'squat' || id === 'front-squat' || id === 'bulgarian-split' || id === 'lunges') return PersonStanding
  if (id === 'leg-press' || id === 'leg-curl' || id === 'leg-ext' || id === 'calf-raise') return Footprints
  if (id === 'seated-row' || id === 'barbell-row' || id === 'db-row' || id === 'face-pull' || id.includes('raise')) {
    return StretchHorizontal
  }
  if (id === 'lat-pulldown' || id === 'lat-pulldown-neutral' || id === 'pullup') return ArrowDownToLine
  if (id === 'rdl' || id === 'deadlift' || id === 'hang-high-pull') return Weight
  if (id === 'triceps-pushdown' || id === 'skullcrushers') return ArrowBigDown
  if (id.includes('curl')) return BicepsFlexed
  if (
    id === 'abs' ||
    id === 'cable-crunch' ||
    id === 'hanging-leg-raise' ||
    id === 'pallof' ||
    id === 'dead-bug' ||
    id === 'medball-toss' ||
    id === 'plank'
  ) {
    return GalleryVertical
  }
  return Dumbbell
}

function LiftMark({ id }: { id: string }) {
  const Icon = iconFor(id)
  return (
    <span className="lift-mark" aria-hidden>
      <Icon size={16} strokeWidth={2.25} />
    </span>
  )
}

function clipKey(salt: string, name: string) {
  let hash = 0
  const raw = `${salt}:${name}`
  for (let i = 0; i < raw.length; i++) hash = (hash * 33 + raw.charCodeAt(i)) >>> 0
  return `av${hash.toString(36)}`
}

function NameTick({
  x = 0,
  y = 0,
  payload,
  leader,
  avatarFor,
  salt,
  phone,
}: {
  x?: number
  y?: number
  payload?: { value?: string }
  leader?: string
  avatarFor?: (name: string) => string | undefined
  salt?: string
  phone?: boolean
}) {
  const name = String(payload?.value ?? '')
  const lead = name === leader && name.length > 0
  const src = avatarFor?.(name)
  const textW = Math.min(phone ? 64 : 78, Math.max(phone ? 24 : 28, name.length * (phone ? 6.6 : 7.6)))
  const face = (phone ? -18 : -23) - textW
  const radius = phone ? 8 : 9
  const letter = (name || '?').trim().slice(0, 1).toUpperCase()
  const clip = clipKey(salt || 'lift', name)
  return (
    <g transform={`translate(${x},${y})`}>
      {src ? (
        <>
          <defs>
            <clipPath id={clip}>
              <circle cx={face} cy={0} r={radius} />
            </clipPath>
          </defs>
          <image
            href={src}
            x={face - radius}
            y={-radius}
            width={radius * 2}
            height={radius * 2}
            clipPath={`url(#${clip})`}
            preserveAspectRatio="xMidYMid slice"
          />
        </>
      ) : (
        <>
          <circle cx={face} cy={0} r={radius} fill="#0b1f1a" />
          <text
            x={face}
            y={3.5}
            textAnchor="middle"
            fill="#c6ef2a"
            fontSize={10}
            fontWeight={800}
          >
            {letter}
          </text>
        </>
      )}
      <circle cx={face} cy={0} r={radius} fill="none" stroke="rgba(11,31,26,0.18)" />
      {lead && (
        <svg x={face - 12} y={-20} width={13} height={13} viewBox="0 0 24 24" aria-hidden>
          <path
            fill="#c9a227"
            d="M3.2 17.2h17.6v2.4H3.2v-2.4Zm1.1-1.6 2.2-6.4 3.9 3.2L12 4.4l1.6 8 3.9-3.2 2.2 6.4H4.3Z"
          />
        </svg>
      )}
      <text x={phone ? -4 : -8} dy={4} textAnchor="end" fill="#0b1f1a" fontSize={phone ? 12 : 13} fontWeight={700}>
        {name}
      </text>
    </g>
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
  phone,
}: {
  x?: number
  y?: number
  payload?: { value?: string }
  phone?: boolean
}) {
  const label = String(payload?.value ?? '')
  return (
    <text
      x={x}
      y={y + 4}
      textAnchor="end"
      fill="#243832"
      fontSize={phone ? 10 : 11}
      transform={`rotate(-90 ${x} ${y + 4})`}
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

function Mark({
  cx,
  cy,
  fill,
  kind,
}: {
  cx?: number
  cy?: number
  fill?: string
  kind: number
}) {
  if (typeof cx !== 'number' || typeof cy !== 'number') return <g />
  const ink = fill || '#0b1f1a'
  if (kind % 3 === 1) {
    return <rect x={cx - 4.5} y={cy - 4.5} width={9} height={9} rx={1.5} fill={ink} stroke="#fff" strokeWidth={1.6} />
  }
  if (kind % 3 === 2) {
    return (
      <polygon
        points={`${cx},${cy - 6} ${cx + 5.5},${cy + 4.5} ${cx - 5.5},${cy + 4.5}`}
        fill={ink}
        stroke="#fff"
        strokeWidth={1.6}
      />
    )
  }
  return <circle cx={cx} cy={cy} r={5} fill={ink} stroke="#fff" strokeWidth={1.6} />
}

function LiftChart({
  title,
  exerciseId,
  rows,
  colorFor,
  avatarFor,
  phone,
}: {
  title: string
  exerciseId: string
  rows: BoardLift['rows']
  colorFor: (name: string) => string
  avatarFor: (name: string) => string | undefined
  phone?: boolean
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
            <AvatarFace small src={avatarFor(leader.name)} name={leader.name} />
            <Crown size={14} />
            {leader.name} · {formatKg(leader.e1rm, 0)}
          </p>
        )}
      </div>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height={Math.max(phone ? 128 : 148, rows.length * (phone ? 42 : 48))}>
          <BarChart data={ranked} layout="vertical" margin={{ top: 8, right: phone ? 40 : 56, left: 4, bottom: 0 }}>
            <CartesianGrid stroke="rgba(11,31,26,0.08)" horizontal={false} />
            <XAxis type="number" tick={{ fill: '#243832', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis
              type="category"
              dataKey="name"
              width={phone ? 108 : 136}
              tick={<NameTick leader={leader?.name} avatarFor={avatarFor} salt={exerciseId} phone={phone} />}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip cursor={{ fill: 'rgba(184,240,0,0.16)' }} content={<BarTip />} />
            {leader && <ReferenceLine x={leader.e1rm} stroke={colorFor(leader.name)} strokeWidth={4} />}
            <Bar dataKey="e1rm" radius={[0, 8, 8, 0]} barSize={16}>
              {ranked.map((row) => (
                <Cell key={row.name} fill={colorFor(row.name)} />
              ))}
              <LabelList dataKey="mark" position="right" fill="#0b1f1a" fontSize={phone ? 11 : 12} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

function usePhone() {
  const [phone, setPhone] = useState(() => window.matchMedia('(max-width: 720px)').matches)
  useEffect(() => {
    const media = window.matchMedia('(max-width: 720px)')
    const onChange = () => setPhone(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])
  return phone
}

export function Hall() {
  const { data } = useStore()
  const phone = usePhone()
  const [lifts, setLifts] = useState<BoardLift[] | null>(null)
  const [faces, setFaces] = useState<Record<string, string>>({})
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
      const photos: Record<string, string> = {}
      for (const person of r.people ?? []) {
        if (person.name && person.avatar?.startsWith('data:image/')) photos[person.name] = person.avatar
      }
      setFaces(photos)
      setLifts(next)
      setMsg(next.length ? '' : 'Пока не с чем сравнивать: в зале нет записанных максимумов.')
    })
    return () => {
      cancelled = true
    }
  }, [data.sheets?.token, data.sheets?.profile])

  const shown = useMemo(
    () => (lifts ? mergeMyLifts(lifts, data.workouts, data.sheets?.profile ?? '') : null),
    [lifts, data.workouts, data.sheets?.profile],
  )

  const names = useMemo(() => {
    const set = new Set<string>()
    shown?.forEach((lift) => lift.rows.forEach((row) => set.add(row.name)))
    const me = data.sheets?.profile?.trim() ?? ''
    return [...set].sort((a, b) => {
      if (a === me) return -1
      if (b === me) return 1
      return a.localeCompare(b, 'ru')
    })
  }, [shown, data.sheets?.profile])

  const me = data.sheets?.profile?.trim() ?? ''
  const avatarFor = (name: string) => {
    if (name === me && data.sheets?.avatar?.startsWith('data:image/')) return data.sheets.avatar
    return faces[name]
  }
  const colorFor = (name: string) => PEOPLE[Math.max(0, names.indexOf(name)) % PEOPLE.length]

  const overlay = useMemo(() => {
    return (shown ?? []).map((lift) => {
      const point: Record<string, string | number | null> = {
        exercise: exerciseName(data.exercises, lift.exerciseId),
      }
      for (const name of names) {
        point[name] = lift.rows.find((row) => row.name === name)?.e1rm ?? null
      }
      return point
    })
  }, [shown, names, data.exercises])

  return (
    <div className="page page--arena">
      <header className="page-head">
        <div>
          <h1>Зал</h1>
          <p className="muted" style={{ margin: '4px 0 0' }}>
            Свой цвет и своя точка у каждого. Корона — кто выше в упражнении.
          </p>
        </div>
      </header>

      {shown === null || shown.length === 0 ? (
        <p className="empty">{msg}</p>
      ) : (
        <>
          <div className="arena-grid">
            {shown.map((lift) => (
              <LiftChart
                key={lift.exerciseId}
                exerciseId={lift.exerciseId}
                title={exerciseName(data.exercises, lift.exerciseId)}
                rows={lift.rows}
                colorFor={colorFor}
                avatarFor={avatarFor}
                phone={phone}
              />
            ))}
          </div>

          {overlay.length > 1 && names.length > 0 && (
            <section className="panel arena-board">
              <div className="panel__head">
                <h2>Все вместе</h2>
              </div>
              <ul className="arena-legend">
                {names.map((name, index) => (
                  <li key={name}>
                    <AvatarFace small src={avatarFor(name)} name={name} />
                    <i className={`arena-legend__mark arena-legend__mark--${index % 3}`} style={{ background: colorFor(name) }} />
                    {name}
                  </li>
                ))}
              </ul>
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height={phone ? 360 : 460}>
                  <LineChart data={overlay} margin={{ top: 12, right: 8, left: 0, bottom: 4 }}>
                    <CartesianGrid stroke="rgba(11,31,26,0.08)" vertical={false} />
                    <XAxis
                      dataKey="exercise"
                      tick={<ExerciseTick phone={phone} />}
                      axisLine={false}
                      tickLine={false}
                      interval={0}
                      height={phone ? 128 : 168}
                    />
                    <YAxis
                      tick={{ fill: '#243832', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      width={40}
                    />
                    <Tooltip content={<LineTip />} />
                    {names.map((name, index) => (
                      <Line
                        key={name}
                        type="linear"
                        dataKey={name}
                        stroke={colorFor(name)}
                        strokeWidth={2.5}
                        dot={<Mark kind={index} fill={colorFor(name)} />}
                        activeDot={<Mark kind={index} fill={colorFor(name)} />}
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
