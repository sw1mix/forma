import type { Workout, WorkoutExercise } from '../types'
import type { Program, ProgramDay, TemplateExercise } from './programs'
import { formatRepTarget } from './programs'
import { uid } from './storage'

function lastWeights(workouts: Workout[], exerciseId: string): number[] {
  const sorted = [...workouts].sort((a, b) => b.date.localeCompare(a.date))
  for (const w of sorted) {
    const ex = w.exercises.find((e) => e.exerciseId === exerciseId)
    if (ex?.sets.length) return ex.sets.map((s) => s.weight)
  }
  return []
}

function buildSets(t: TemplateExercise, prevWeights: number[]) {
  return Array.from({ length: t.sets }, (_, i) => ({
    id: uid('s'),
    reps: t.reps,
    weight: prevWeights[i] ?? prevWeights.at(-1) ?? 0,
    completed: true,
  }))
}

function buildExercise(
  t: TemplateExercise,
  workouts: Workout[],
): WorkoutExercise {
  const target = formatRepTarget(t)
  const notes = [target, t.cue].filter(Boolean).join(' · ')
  return {
    id: uid('we'),
    exerciseId: t.exerciseId,
    sets: buildSets(t, lastWeights(workouts, t.exerciseId)),
    notes,
  }
}

export function workoutFromProgramDay(
  program: Program,
  day: ProgramDay,
  workouts: Workout[],
): Workout {
  return {
    id: uid('w'),
    date: new Date().toISOString().slice(0, 10),
    title: `${program.shortName}: ${day.title}`,
    notes: [day.note, day.duration ? `Длительность: ${day.duration}` : '']
      .filter(Boolean)
      .join('\n'),
    programId: program.id,
    programDayId: day.id,
    exercises: day.exercises.map((t) => buildExercise(t, workouts)),
  }
}
