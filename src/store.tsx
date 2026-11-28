import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { AppData, Exercise, JumpLog, SheetsConfig, Workout, View } from './types'
import { DEFAULT_EXERCISES } from './lib/exercises'
import {
  allPrograms,
  createBlankProgram,
  getProgram,
  getProgramDay,
  scopedWorkouts,
  type Program,
  type ProgramDay,
} from './lib/programs'
import { FORMA_SHEETS_URL } from './lib/config'
import {
  applyProfileSeed,
  defaultProgramForProfile,
  mergeWorkoutsById,
  seedWorkoutsForProfile,
  workoutsDiffer,
} from './data/profileSeeds'
import { mergeExercises } from './lib/exercises'
import {
  fetchSharedPrograms,
  initSheetsDb,
  mergeCustomPrograms,
  authWithCode,
  inviteFriend as inviteFriendRemote,
  pingSheets,
  pullFromSheets,
  pushAvatar,
  pushSharedCatalog,
  pushToSheets,
  withDefaultSheets,
} from './lib/sheets'
import { fileToAvatar } from './lib/avatar'
import { createEmptyData, importJson, loadData, normalize, saveData, uid } from './lib/storage'
import { workoutFromProgramDay } from './lib/templateSession'

interface Store {
  data: AppData
  view: View
  setView: (v: View) => void
  draft: Workout | null
  programs: Program[]
  activeProgram: Program | undefined
  scopedWorkouts: Workout[]
  startFreeInProtocol: () => void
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
  upsertProgram: (program: Program) => void
  deleteProgram: (id: string) => void
  createProgram: (name: string) => Program
  updateProgramDay: (programId: string, day: ProgramDay) => void
  setSheetsConfig: (sheets: SheetsConfig | undefined) => void
  loginWithCode: (code: string, name?: string) => Promise<string>
  logout: () => void
  inviteFriend: (name: string) => Promise<string>
  chooseProfile: (name: string) => Promise<string>
  syncPushSheets: () => Promise<string>
  syncPullSheets: () => Promise<string>
  pingSheetsConn: () => Promise<string>
  initSheetsDatabase: () => Promise<string>
  shareProgram: (programId: string) => Promise<string>
  replaceData: (data: AppData) => void
  clearAll: () => void
  importFromText: (text: string) => void
  saveAvatar: (file: File | null) => Promise<string>
}

const StoreContext = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => loadData())
  const [view, setView] = useState<View>('home')
  const [draft, setDraft] = useState<Workout | null>(null)

  useEffect(() => {
    saveData(data)
  }, [data])

  // Всегда держим вшитый URL моста
  useEffect(() => {
    setData((prev) => {
      const next = withDefaultSheets(prev.sheets)
      if (
        prev.sheets?.webhookUrl === next.webhookUrl &&
        (prev.sheets?.profile ?? '') === next.profile
      ) {
        return prev
      }
      return { ...prev, sheets: { ...next, profile: prev.sheets?.profile ?? '' } }
    })
  }, [])

  // Подтянуть общий каталог протоколов друзей
  useEffect(() => {
    let cancelled = false
    void fetchSharedPrograms(withDefaultSheets(data.sheets)).then((r) => {
      if (cancelled || !r.ok || r.programs.length === 0) return
      setData((prev) => {
        const merged = mergeCustomPrograms(prev.customPrograms, r.programs)
        if (merged.length === prev.customPrograms.length) {
          const same = merged.every((p) =>
            prev.customPrograms.some(
              (x) => x.id === p.id && JSON.stringify(x) === JSON.stringify(p),
            ),
          )
          if (same) return prev
        }
        return { ...prev, customPrograms: merged }
      })
    })
    return () => {
      cancelled = true
    }
  }, [data.sheets?.profile])

  const syncSheetsNow = useCallback((next: AppData) => {
    const cfg = withDefaultSheets(next.sheets)
    if (!cfg.profile || !cfg.token) return
    void pushToSheets(cfg, { ...next, sheets: cfg }).then((r) => {
      if (!r.ok) {
        console.warn('[FORMA sheets]', r.error)
        return
      }
      setData((cur) => ({
        ...cur,
        sheets: {
          ...withDefaultSheets(cur.sheets),
          profile: cur.sheets?.profile ?? cfg.profile,
          lastSyncAt: new Date().toISOString(),
        },
      }))
    })
  }, [])

  const programs = useMemo(
    () => allPrograms(data.customPrograms),
    [data.customPrograms],
  )

  const activeProgram = useMemo(
    () =>
      data.activeProgramId
        ? getProgram(data.activeProgramId, data.customPrograms)
        : undefined,
    [data.activeProgramId, data.customPrograms],
  )

  const scoped = useMemo(
    () => scopedWorkouts(data.workouts, data.activeProgramId) as Workout[],
    [data.workouts, data.activeProgramId],
  )

  const startFreeInProtocol = useCallback(() => {
    if (!data.activeProgramId || !activeProgram) {
      setView('programs')
      return
    }
    setDraft({
      id: uid('w'),
      date: new Date().toISOString().slice(0, 10),
      title: `${activeProgram.shortName}: свободная`,
      programId: data.activeProgramId,
      exercises: [],
    })
    setView('session')
  }, [data.activeProgramId, activeProgram])

  const startProgramDay = useCallback(
    (programId: string, dayId: string) => {
      const found = getProgramDay(programId, dayId, data.customPrograms)
      if (!found) return
      const history = scopedWorkouts(data.workouts, programId) as Workout[]
      setData((prev) => ({ ...prev, activeProgramId: programId }))
      setDraft(workoutFromProgramDay(found.program, found.day, history))
      setView('session')
    },
    [data.customPrograms, data.workouts],
  )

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
      programId: draft.programId ?? data.activeProgramId,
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
      const next: AppData = {
        ...prev,
        workouts: exists
          ? prev.workouts.map((w) => (w.id === cleaned.id ? cleaned : w))
          : [cleaned, ...prev.workouts],
      }
      syncSheetsNow(next)
      return next
    })
    setDraft(null)
    setView('history')
  }, [draft, data.activeProgramId, syncSheetsNow])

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

  const upsertProgram = useCallback(
    (program: Program) => {
      setData((prev) => {
        const exists = prev.customPrograms.some((p) => p.id === program.id)
        const next: AppData = {
          ...prev,
          customPrograms: exists
            ? prev.customPrograms.map((p) => (p.id === program.id ? program : p))
            : [...prev.customPrograms, program],
          activeProgramId: prev.activeProgramId ?? program.id,
        }
        syncSheetsNow(next)
        return next
      })
    },
    [syncSheetsNow],
  )

  const createProgram = useCallback(
    (name: string) => {
      const program = createBlankProgram(name)
      setData((prev) => {
        const next: AppData = {
          ...prev,
          customPrograms: [...prev.customPrograms, program],
          activeProgramId: program.id,
        }
        syncSheetsNow(next)
        return next
      })
      return program
    },
    [syncSheetsNow],
  )

  const deleteProgram = useCallback(
    (id: string) => {
      setData((prev) => {
        const next: AppData = {
          ...prev,
          customPrograms: prev.customPrograms.filter((p) => p.id !== id),
          activeProgramId: prev.activeProgramId === id ? undefined : prev.activeProgramId,
        }
        syncSheetsNow(next)
        return next
      })
    },
    [syncSheetsNow],
  )

  const updateProgramDay = useCallback((programId: string, day: ProgramDay) => {
    setData((prev) => ({
      ...prev,
      customPrograms: prev.customPrograms.map((p) => {
        if (p.id !== programId) return p
        const has = p.days.some((d) => d.id === day.id)
        return {
          ...p,
          days: has ? p.days.map((d) => (d.id === day.id ? day : d)) : [...p.days, day],
        }
      }),
    }))
  }, [])

  const setSheetsConfig = useCallback((sheets: SheetsConfig | undefined) => {
    setData((prev) => ({
      ...prev,
      sheets: {
        webhookUrl: FORMA_SHEETS_URL,
        profile: sheets?.profile?.trim() || '',
        token: sheets?.token?.trim() || prev.sheets?.token || '',
        role: sheets?.role ?? prev.sheets?.role,
        avatar: sheets?.avatar ?? prev.sheets?.avatar,
        lastSyncAt: sheets?.lastSyncAt ?? prev.sheets?.lastSyncAt,
      },
    }))
  }, [])

  const hydrateUser = useCallback(async (
    profile: string,
    token: string,
    role?: 'owner' | 'member',
  ) => {
    const cfg = withDefaultSheets({
      webhookUrl: FORMA_SHEETS_URL,
      profile,
      token,
      role: role ?? loadData().sheets?.role,
    })
    const programId = defaultProgramForProfile(profile)

    setData((prev) => ({
      ...prev,
      sheets: {
        ...cfg,
        avatar: prev.sheets?.profile === profile ? prev.sheets?.avatar : undefined,
        lastSyncAt: prev.sheets?.lastSyncAt,
      },
      activeProgramId: programId ?? prev.activeProgramId,
    }))

    await initSheetsDb(cfg)
    const pulled = await pullFromSheets(cfg)
    const seed = seedWorkoutsForProfile(profile)
    const dead = !pulled.ok && /войди по коду/i.test(pulled.error)
    const pending: { data: AppData | null } = { data: null }

    setData((prev) => {
      const samePerson =
        (prev.sheets?.profile ?? '').trim().toLowerCase() === profile.trim().toLowerCase()
      const incoming = pulled.ok ? normalize(pulled.data) : null
      const keepLocal =
        samePerson ||
        (profile.trim() === 'Илья' &&
          (incoming?.workouts.length ?? 0) === 0 &&
          prev.workouts.length > 0)
      const workouts = mergeWorkoutsById(
        seed,
        incoming?.workouts ?? [],
        keepLocal ? prev.workouts : [],
      )
      const next: AppData = {
        ...(incoming ?? prev),
        exercises: mergeExercises(incoming?.exercises ?? prev.exercises),
        workouts,
        bodyWeight: incoming?.bodyWeight ?? (keepLocal ? prev.bodyWeight : []),
        jumpLogs: incoming?.jumpLogs ?? (keepLocal ? prev.jumpLogs : []),
        customPrograms: mergeCustomPrograms(
          keepLocal ? prev.customPrograms : [],
          incoming?.customPrograms ?? [],
        ),
        sheets: {
          ...cfg,
          token: dead ? '' : cfg.token,
          avatar: (pulled.ok && pulled.avatar) || (keepLocal ? prev.sheets?.avatar : undefined),
          lastSyncAt: prev.sheets?.lastSyncAt,
        },
        activeProgramId:
          incoming?.activeProgramId ||
          programId ||
          (keepLocal ? prev.activeProgramId : undefined),
      }
      const seeded = applyProfileSeed(next, profile)
      const remote = incoming?.workouts ?? []
      if (!dead && cfg.token && workoutsDiffer(seeded.workouts, remote)) {
        pending.data = seeded
      }
      return seeded
    })

    if (dead) {
      return 'Сессия к таблице закрылась. Введи код ещё раз — история на этом компьютере останется.'
    }
    if (!pulled.ok) {
      return `Вход: ${profile}. Таблица: ${pulled.error}`
    }
    if (pending.data) {
      const snapshot = pending.data
      const pushed = await pushToSheets(cfg, snapshot)
      if (!pushed.ok) return `История на месте, в таблицу не ушла: ${pushed.error}`
      setData((prev) => ({
        ...prev,
        sheets: prev.sheets
          ? { ...prev.sheets, lastSyncAt: new Date().toISOString() }
          : prev.sheets,
      }))
      return `Привет, ${profile}. ${snapshot.workouts.length} тренировок записаны в таблицу. На телефоне обнови страницу.`
    }
    return seed.length || (pulled.data.workouts?.length ?? 0)
      ? `Привет, ${profile}. Это твой дневник.`
      : `Привет, ${profile}. Дневник пустой — можно начинать.`
  }, [])

  const chooseProfile = useCallback(
    async (name: string) => {
      const token = loadData().sheets?.token || ''
      if (!token) return 'Сначала войди по коду'
      return hydrateUser(name.trim(), token)
    },
    [hydrateUser],
  )

  const loginWithCode = useCallback(
    async (code: string, name?: string) => {
      const r = await authWithCode(code, name)
      if (!r.ok) return 'Не вошло: ' + r.error
      if (!r.token) return 'Сервер не выдал сессию. Обнови развёртывание Apps Script.'
      return hydrateUser(r.name, r.token, r.role)
    },
    [hydrateUser],
  )

  const logout = useCallback(() => {
    setDraft(null)
    setView('home')
    setData(createEmptyData())
  }, [])

  const inviteFriendFn = useCallback(
    async (name: string) => {
      const cfg = withDefaultSheets(data.sheets)
      const r = await inviteFriendRemote(cfg, name)
      if (!r.ok) return 'Не вышло: ' + r.error
      return r.name
        ? `Код для «${r.name}»: ${r.code}. Скинь в личку — имя он может сменить при входе.`
        : `Код: ${r.code}. Скинь в личку — имя напишет сам на экране входа.`
    },
    [data.sheets],
  )

  useEffect(() => {
    const stored = loadData().sheets
    if (stored?.token && stored.profile) {
      void hydrateUser(stored.profile, stored.token, stored.role)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const markSynced = useCallback(() => {
    setData((prev) => ({
      ...prev,
      sheets: prev.sheets
        ? { ...prev.sheets, lastSyncAt: new Date().toISOString() }
        : prev.sheets,
    }))
  }, [])

  const syncPushSheets = useCallback(async () => {
    const cfg = withDefaultSheets(data.sheets)
    if (!cfg.token) return 'Сначала войди по коду'
    const r = await pushToSheets(cfg, { ...data, sheets: cfg })
    if (!r.ok) return 'Ошибка: ' + r.error
    markSynced()
    return `Ок. В базе протоколов: ${r.protocols ?? '—'}${r.names ? ' (' + r.names.join(', ') + ')' : ''}`
  }, [data, markSynced])

  const syncPullSheets = useCallback(async () => {
    const cfg = withDefaultSheets(data.sheets)
    if (!cfg.token) return 'Сначала войди по коду'
    const r = await pullFromSheets(cfg)
    if (!r.ok) return 'Ошибка: ' + r.error
    const merged = mergeWorkoutsById(r.data.workouts ?? [], data.workouts)
    setData({
      ...r.data,
      workouts: merged,
      sheets: {
        ...cfg,
        avatar: r.avatar || cfg.avatar,
        lastSyncAt: new Date().toISOString(),
      },
      customPrograms: mergeCustomPrograms(
        data.customPrograms,
        r.data.customPrograms ?? [],
      ),
    })
    if (workoutsDiffer(merged, r.data.workouts ?? [])) {
      const pushed = await pushToSheets(cfg, { ...data, ...r.data, workouts: merged, sheets: cfg })
      if (!pushed.ok) return `Собрал дневники, в таблицу не ушло: ${pushed.error}`
    }
    return 'Загружено из таблицы'
  }, [data.sheets, data.customPrograms, data.workouts])

  const pingSheetsConn = useCallback(async () => {
    const r = await pingSheets(withDefaultSheets(data.sheets))
    if (!r.ok) return 'Ошибка: ' + r.error
    return 'Связь ок' + (r.time ? ` · ${r.time}` : '')
  }, [data.sheets])

  const initSheetsDatabase = useCallback(async () => {
    const cfg = withDefaultSheets(data.sheets)
    const r = await initSheetsDb(cfg)
    if (!r.ok) return 'Ошибка: ' + r.error
    markSynced()
    if (!cfg.token) {
      return `База готова: ${r.names.join(', ')}. Войди по коду.`
    }
    const push = await pushToSheets(cfg, { ...data, sheets: cfg })
    if (!push.ok) {
      return `База создана (${r.names.join(', ')}), выгрузка профиля: ${push.error}`
    }
    return `База готова: ${r.names.join(', ')}`
  }, [data, markSynced])

  const shareProgram = useCallback(
    async (programId: string) => {
      const cfg = withDefaultSheets(data.sheets)
      if (!cfg.token) {
        return 'Сначала войди по коду.'
      }
      const target = data.customPrograms.find((p) => p.id === programId)
      if (!target?.custom) return 'Можно делиться только своим протоколом'

      // shared только после успеха — иначе кнопка пропадает, а в таблице пусто
      const nextPrograms = data.customPrograms.map((p) =>
        p.id === programId ? { ...p, shared: true } : p,
      )
      const r = await pushSharedCatalog(cfg, nextPrograms)
      if (!r.ok) return 'Не доехало в таблицу: ' + r.error

      setData((prev) => ({
        ...prev,
        sheets: { ...cfg, lastSyncAt: new Date().toISOString() },
        customPrograms: prev.customPrograms.map((p) =>
          p.id === programId ? { ...p, shared: true } : p,
        ),
      }))
      const names = r.names?.length ? ` (${r.names.join(', ')})` : ''
      return `В общей базе: ${r.protocols ?? '—'} протокол(ов)${names}`
    },
    [data],
  )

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
      customPrograms: [],
      sheets: data.sheets,
    })
  }, [data.sheets])

  const importFromText = useCallback((text: string) => {
    setData(importJson(text))
  }, [])

  const saveAvatar = useCallback(async (file: File | null) => {
    const cfg = withDefaultSheets(data.sheets)
    if (!cfg.token) return 'Сначала войди по коду'
    let dataUrl = ''
    if (file) {
      try {
        dataUrl = await fileToAvatar(file)
      } catch (e) {
        return e instanceof Error ? e.message : 'Не вышло прочитать фото'
      }
    }
    const r = await pushAvatar(cfg, dataUrl)
    if (!r.ok) return 'Не вышло: ' + r.error
    setData((prev) => ({
      ...prev,
      sheets: prev.sheets ? { ...prev.sheets, avatar: dataUrl || undefined } : prev.sheets,
    }))
    return file ? 'Фото в таблице' : 'Фото убрано'
  }, [data.sheets])

  const value = useMemo(
    () => ({
      data,
      view,
      setView,
      draft,
      programs,
      activeProgram,
      scopedWorkouts: scoped,
      startFreeInProtocol,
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
      upsertProgram,
      deleteProgram,
      createProgram,
      updateProgramDay,
      setSheetsConfig,
      loginWithCode,
      logout,
      inviteFriend: inviteFriendFn,
      chooseProfile,
      syncPushSheets,
      syncPullSheets,
      pingSheetsConn,
      initSheetsDatabase,
      shareProgram,
      replaceData,
      clearAll,
      importFromText,
      saveAvatar,
    }),
    [
      data,
      view,
      draft,
      programs,
      activeProgram,
      scoped,
      startFreeInProtocol,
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
      upsertProgram,
      deleteProgram,
      createProgram,
      updateProgramDay,
      setSheetsConfig,
      loginWithCode,
      logout,
      inviteFriendFn,
      chooseProfile,
      syncPushSheets,
      syncPullSheets,
      pingSheetsConn,
      initSheetsDatabase,
      shareProgram,
      replaceData,
      clearAll,
      importFromText,
      saveAvatar,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore outside provider')
  return ctx
}
