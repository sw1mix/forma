export type MuscleGroup =
  | 'грудь'
  | 'спина'
  | 'ноги'
  | 'плечи'
  | 'руки'
  | 'кор'
  | 'другое'

export interface Exercise {
  id: string
  name: string
  muscle: MuscleGroup
  custom?: boolean
}

export interface SetEntry {
  id: string
  reps: number
  weight: number
  completed: boolean
}

export interface WorkoutExercise {
  id: string
  exerciseId: string
  sets: SetEntry[]
  notes?: string
}

export interface Workout {
  id: string
  date: string
  title: string
  exercises: WorkoutExercise[]
  notes?: string
  durationMin?: number
  programId?: string
  programDayId?: string
}

export interface JumpLog {
  date: string
  standingCm: number
  approachCm: number
  notes?: string
}

export interface AppData {
  version: 1
  exercises: Exercise[]
  workouts: Workout[]
  bodyWeight: { date: string; kg: number }[]
  jumpLogs: JumpLog[]
  activeProgramId?: string
}

export type View =
  | 'home'
  | 'programs'
  | 'session'
  | 'history'
  | 'progress'
  | 'records'
  | 'settings'
