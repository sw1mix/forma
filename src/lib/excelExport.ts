import { format, parseISO } from 'date-fns'
import { ru } from 'date-fns/locale'
import type { AppData, Exercise } from '../types'
import { estimated1RM, volume } from './formulas'
import { allPrograms } from './programs'
import { exerciseName, workoutSets, workoutVolume } from './stats'

function ruDate(iso: string): string {
  try {
    return format(parseISO(iso), 'dd.MM.yyyy', { locale: ru })
  } catch {
    return iso
  }
}

function protocolLabel(data: AppData, programId?: string): string {
  if (!programId) return 'без протокола'
  const p = allPrograms(data.customPrograms).find((x) => x.id === programId)
  return p?.name ?? programId
}

function muscleOf(exercises: Exercise[], id: string): string {
  return exercises.find((e) => e.id === id)?.muscle ?? ''
}

/** Все тренировки человека, не протокола */
export async function downloadProgressXlsx(data: AppData, who: string): Promise<void> {
  const XLSX = await import('xlsx')
  const workouts = [...data.workouts].sort((a, b) => a.date.localeCompare(b.date))
  const setsRows: (string | number)[][] = [
    [
      'Дата',
      'Протокол',
      'Тренировка',
      'Упражнение',
      'Мышцы',
      'Подход',
      'Вес, кг',
      'Повторы',
      'Заметка',
    ],
  ]
  const sessionRows: (string | number)[][] = [
    ['Дата', 'Протокол', 'Тренировка', 'Упражнений', 'Подходов', 'Тоннаж, кг'],
  ]

  const byEx = new Map<
    string,
    { maxW: number; maxReps: number; e1rm: number; last: string; sets: number; tonnage: number }
  >()

  for (const w of workouts) {
    const proto = protocolLabel(data, w.programId)
    sessionRows.push([
      ruDate(w.date),
      proto,
      w.title,
      w.exercises.length,
      workoutSets(w),
      Math.round(workoutVolume(w)),
    ])
    for (const ex of w.exercises) {
      const name = exerciseName(data.exercises, ex.exerciseId)
      const muscle = muscleOf(data.exercises, ex.exerciseId)
      ex.sets.forEach((s, i) => {
        if (!s.completed && s.weight <= 0 && s.reps <= 0) return
        setsRows.push([
          ruDate(w.date),
          proto,
          w.title,
          name,
          muscle,
          i + 1,
          s.weight || 0,
          s.reps || 0,
          ex.notes ?? w.notes ?? '',
        ])
        const prev = byEx.get(ex.exerciseId) ?? {
          maxW: 0,
          maxReps: 0,
          e1rm: 0,
          last: w.date,
          sets: 0,
          tonnage: 0,
        }
        const e1 = estimated1RM(s.weight, s.reps)
        const better = e1 > prev.e1rm || (s.weight > prev.maxW && e1 >= prev.e1rm)
        byEx.set(ex.exerciseId, {
          maxW: s.weight > prev.maxW ? s.weight : prev.maxW,
          maxReps: s.weight > prev.maxW ? s.reps : prev.maxReps,
          e1rm: better ? e1 : prev.e1rm,
          last: w.date > prev.last ? w.date : prev.last,
          sets: prev.sets + 1,
          tonnage: prev.tonnage + volume(s.weight, s.reps),
        })
      })
    }
  }

  const summaryRows: (string | number)[][] = [
    [
      'Упражнение',
      'Мышцы',
      'Макс. вес, кг',
      'Повторы на максе',
      'Оценка 1ПМ, кг',
      'Последняя тренировка',
      'Всего подходов',
      'Тоннаж, кг',
    ],
  ]
  for (const [id, s] of [...byEx.entries()].sort((a, b) =>
    exerciseName(data.exercises, a[0]).localeCompare(exerciseName(data.exercises, b[0]), 'ru'),
  )) {
    summaryRows.push([
      exerciseName(data.exercises, id),
      muscleOf(data.exercises, id),
      s.maxW,
      s.maxReps,
      Math.round(s.e1rm * 10) / 10,
      ruDate(s.last),
      s.sets,
      Math.round(s.tonnage),
    ])
  }

  const wb = XLSX.utils.book_new()
  const info = XLSX.utils.aoa_to_sheet([
    ['FORMA — дневник'],
    ['Кто', who || ''],
    ['Выгрузка', format(new Date(), 'dd.MM.yyyy HH:mm', { locale: ru })],
    ['Тренировок', workouts.length],
    [],
    [
      'Это прогресс человека, не протокола. Колонка «Протокол» — по какой программе качал. Можно фильтровать в Excel.',
    ],
  ])
  XLSX.utils.book_append_sheet(wb, info, 'Титул')
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(setsRows), 'Подходы')
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(sessionRows), 'Тренировки')
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(summaryRows), 'По упражнениям')

  const safe = (who || 'FORMA').replace(/[\\/:*?"<>|]/g, '_')
  const stamp = format(new Date(), 'yyyy-MM-dd')
  XLSX.writeFile(wb, `FORMA-${safe}-прогресс-${stamp}.xlsx`)
}

