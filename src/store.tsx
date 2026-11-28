import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { AppData, Exercise, JumpLog, Workout, View } from './types'
import { DEFAULT_EXERCISES } from './lib/exercises'
import { getProgramDay } from './lib/programs'
import { importJson, loadData, mergeSashaProgress, saveData, uid } from './lib/storage'
import { workoutFromProgramDay } from './lib/templateSession'

interface Store {
  data: AppData
  view: View
  setView: (v: View) => void
  draft: Workout | null
  startSession: (title?: string) => void
  startProgramDay: (programId: string, dayId: string) => void
  setActiveProgram: (programId: string | undefined) => void
  resumeSession: (workout: Workout) => void
  updateDraft: (workout: Workout) => void
  saveSession: () => void
  discardSession: () => void
  deleteWorkout: (id: string) => void
  addExercise: (name: string, muscle: Exercise['muscle']) => string
  addBodyWeight: (kg: number, date?: string) => void
  addJumpLog: (log: Omit<JumpLog, 'date'> & { date?: string }) => void
  deleteJumpLog: (date: string) => void
  replaceData: (data: AppData) => void
  clearAll: () => void
  importFromText: (text: string) => void
  importSashaProgress: () => number
}

const StoreContext = createContext<Store | null>(null)

function emptyWorkout(title: string): Workout {
  return {
    id: uid('w'),
    date: new Date().toISOString().slice(0, 10),
    title,
    exercises: [],
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => loadData())
  const [view, setView] = useState<View>('home')
  const [draft, setDraft] = useState<Workout | null>(null)

  useEffect(() => {
    saveData(data)
  }, [data])

  const startSession = useCallback((title = 'Тренировка') => {
    setDraft(emptyWorkout(title))
    setView('session')
  }, [])

  const startProgramDay = useCallback((programId: string, dayId: string) => {
    const found = getProgramDay(programId, dayId)
    if (!found) return
    setData((prev) => ({ ...prev, activeProgramId: programId }))
    setDraft(workoutFromProgramDay(found.program, found.day, data.workouts))
    setView('session')
  }, [data.workouts])

  const setActiveProgram = useCallback((programId: string | undefined) => {
    setData((prev) => ({ ...prev, activeProgramId: programId }))
  }, [])

  const resumeSession = useCallback((workout: Workout) => {
    setDraft(structuredClone(workout))
    setView('session')
  }, [])

  const updateDraft = useCallback((workout: Workout) => {
    setDraft(workout)
  }, [])

  const saveSession = useCallback(() => {
    if (!draft) return
    const cleaned: Workout = {
      ...draft,
      exercises: draft.exercises
        .map((ex) => ({
          ...ex,
          sets: ex.sets.filter((s) => s.reps > 0 || s.weight > 0),
        }))
        .filter((ex) => ex.sets.length > 0),
    }
    if (cleaned.exercises.length === 0) {
      setDraft(null)
      setView('home')
      return
    }
    setData((prev) => {
      const exists = prev.workouts.some((w) => w.id === cleaned.id)
      return {
        ...prev,
        workouts: exists
          ? prev.workouts.map((w) => (w.id === cleaned.id ? cleaned : w))
          : [cleaned, ...prev.workouts],
      }
    })
    setDraft(null)
    setView('history')
  }, [draft])

  const discardSession = useCallback(() => {
    setDraft(null)
    setView('home')
  }, [])

  const deleteWorkout = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      workouts: prev.workouts.filter((w) => w.id !== id),
    }))
  }, [])

  const addExercise = useCallback((name: string, muscle: Exercise['muscle']) => {
    const id = uid('ex')
    setData((prev) => ({
      ...prev,
      exercises: [...prev.exercises, { id, name: name.trim(), muscle, custom: true }],
    }))
    return id
  }, [])

  const addBodyWeight = useCallback((kg: number, date?: string) => {
    const d = date ?? new Date().toISOString().slice(0, 10)
    setData((prev) => ({
      ...prev,
      bodyWeight: [
        ...prev.bodyWeight.filter((b) => b.date !== d),
        { date: d, kg },
      ].sort((a, b) => a.date.localeCompare(b.date)),
    }))
  }, [])

  const addJumpLog = useCallback((log: Omit<JumpLog, 'date'> & { date?: string }) => {
    const date = log.date ?? new Date().toISOString().slice(0, 10)
    setData((prev) => ({
      ...prev,
      jumpLogs: [
        ...prev.jumpLogs.filter((j) => j.date !== date),
        {
          date,
          standingCm: log.standingCm,
          approachCm: log.approachCm,
          notes: log.notes,
        },
      ].sort((a, b) => a.date.localeCompare(b.date)),
    }))
  }, [])

  const deleteJumpLog = useCallback((date: string) => {
    setData((prev) => ({
      ...prev,
      jumpLogs: prev.jumpLogs.filter((j) => j.date !== date),
    }))
  }, [])

  const replaceData = useCallback((next: AppData) => {
    setData(next)
  }, [])

  const clearAll = useCallback(() => {
    setData({
      version: 1,
      exercises: [...DEFAULT_EXERCISES],
      workouts: [],
      bodyWeight: [],
      jumpLogs: [],
    })
  }, [])

  const importFromText = useCallback((text: string) => {
    setData(importJson(text))
  }, [])

  const importSashaProgress = useCallback(() => {
    let added = 0
    setData((prev) => {
      const next = mergeSashaProgress(prev)
      added = next.workouts.length - prev.workouts.length
      return next
    })
    try {
      localStorage.setItem('forma-sasha-seed-v1', '1')
    } catch {
      /* ignore */
    }
    return added
  }, [])

  const value = useMemo(
    () => ({
      data,
      view,
      setView,
      draft,
      startSession,
      startProgramDay,
      setActiveProgram,
      resumeSession,
      updateDraft,
      saveSession,
      discardSession,
      deleteWorkout,
      addExercise,
      addBodyWeight,
      addJumpLog,
      deleteJumpLog,
      replaceData,
      clearAll,
      importFromText,
      importSashaProgress,
    }),
    [
      data,
      view,
      draft,
      startSession,
      startProgramDay,
      setActiveProgram,
      resumeSession,
      updateDraft,
      saveSession,
      discardSession,
      deleteWorkout,
      addExercise,
      addBodyWeight,
      addJumpLog,
      deleteJumpLog,
      replaceData,
      clearAll,
      importFromText,
      importSashaProgress,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore outside provider')
  return ctx
}
