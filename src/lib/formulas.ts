/**
 * Эпли (Epley) и Бржицки (Brzycki) — фамилии авторов формул.
 * Это не опечатки. До 12 повторов берём среднее двух оценок.
 */

/** Оценка 1ПМ по Эпли — спокойнее на длинных подходах */
export function epley1RM(weight: number, reps: number): number {
  if (weight <= 0 || reps <= 0) return 0
  if (reps === 1) return weight
  return weight * (1 + reps / 30)
}

/** Оценка 1ПМ по Бржицки — точнее на низких повторениях */
export function brzycki1RM(weight: number, reps: number): number {
  if (weight <= 0 || reps <= 0) return 0
  if (reps === 1) return weight
  if (reps >= 37) return epley1RM(weight, reps)
  return weight * (36 / (37 - reps))
}

/** Среднее двух популярных формул */
export function estimated1RM(weight: number, reps: number): number {
  if (reps > 12) return epley1RM(weight, reps)
  return (epley1RM(weight, reps) + brzycki1RM(weight, reps)) / 2
}

export function volume(weight: number, reps: number): number {
  return weight * reps
}

export function formatKg(value: number, digits = 1): string {
  if (!Number.isFinite(value) || value <= 0) return '—'
  const rounded = Number(value.toFixed(digits))
  return `${rounded} кг`
}

export function roundNice(value: number): number {
  if (value <= 0) return 0
  if (value < 40) return Math.round(value * 2) / 2
  return Math.round(value)
}
