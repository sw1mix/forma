import { useRef, useState } from 'react'
import { useStore } from '../store'
import { PROFILE_SUGGESTIONS } from '../lib/config'
import { exportJson } from '../lib/storage'

export function Settings() {
  const {
    data,
    importFromText,
    clearAll,
    addBodyWeight,
    setSheetsConfig,
    syncPushSheets,
    syncPullSheets,
    pingSheetsConn,
    initSheetsDatabase,
    activeProgram,
    scopedWorkouts,
  } = useStore()
  const fileRef = useRef<HTMLInputElement>(null)
  const [bw, setBw] = useState('')
  const [msg, setMsg] = useState('')
  const [profile, setProfile] = useState(data.sheets?.profile ?? '')
  const [busy, setBusy] = useState(false)

  const run = async (fn: () => Promise<string>) => {
    setBusy(true)
    setMsg('…')
    try {
      setMsg(await fn())
    } catch (e) {
      setMsg('Ошибка: ' + (e instanceof Error ? e.message : String(e)))
    } finally {
      setBusy(false)
    }
  }

  const saveProfile = () => {
    if (!profile.trim()) {
      setMsg('Напиши, как тебя зовут в дневнике')
      return
    }
    setSheetsConfig({
      webhookUrl: data.sheets?.webhookUrl ?? '',
      profile: profile.trim(),
      lastSyncAt: data.sheets?.lastSyncAt,
    })
    setMsg(`Профиль «${profile.trim()}» сохранён. Можно выгружать.`)
  }

  const download = () => {
    const blob = new Blob([exportJson(data)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `forma-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMsg('Бэкап скачан')
  }

  const latestBw = data.bodyWeight.at(-1)

  return (
    <div className="page">
      <header className="page-head">
        <h1>Настройки</h1>
      </header>

      <section className="panel">
        <h2>Контекст</h2>
        <p className="muted">
          Активный протокол: <strong>{activeProgram?.name ?? 'не выбран'}</strong>
          {activeProgram ? ` · тренировок: ${scopedWorkouts.length}` : ''}
        </p>
      </section>

      <section className="panel">
        <h2>Кто ты</h2>
        <p className="muted">
          Мост к общей таблице уже встроен. Друзьям достаточно указать своё имя — у каждого свой
          лист и своя история.
        </p>
        <label className="field-label" style={{ marginTop: 10 }}>
          Имя профиля
          <input
            className="input"
            placeholder="Саша / Артём / Илья…"
            value={profile}
            onChange={(e) => setProfile(e.target.value)}
          />
        </label>
        <div className="segment" style={{ marginTop: 10 }}>
          {PROFILE_SUGGESTIONS.map((name) => (
            <button
              key={name}
              type="button"
              className={profile === name ? 'is-active' : ''}
              onClick={() => setProfile(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="settings-actions">
          <button type="button" className="btn btn--primary" disabled={busy} onClick={saveProfile}>
            Сохранить имя
          </button>
          <button
            type="button"
            className="btn btn--subtle"
            disabled={busy}
            onClick={() => void run(pingSheetsConn)}
          >
            Проверить связь
          </button>
          <button
            type="button"
            className="btn btn--subtle"
            disabled={busy}
            onClick={() => void run(initSheetsDatabase)}
          >
            Обновить базу протоколов
          </button>
          <button
            type="button"
            className="btn btn--subtle"
            disabled={busy}
            onClick={() => void run(syncPushSheets)}
          >
            Выгрузить
          </button>
          <button
            type="button"
            className="btn btn--subtle"
            disabled={busy}
            onClick={() => void run(syncPullSheets)}
          >
            Загрузить
          </button>
        </div>
        {data.sheets?.profile && (
          <p className="muted">Сейчас: <strong>{data.sheets.profile}</strong></p>
        )}
        {data.sheets?.lastSyncAt && (
          <p className="muted">Последний синк: {data.sheets.lastSyncAt}</p>
        )}
        {msg && <p className={`toast ${msg.startsWith('Ошибка') ? 'toast--err' : ''}`}>{msg}</p>}
      </section>

      <section className="panel">
        <h2>Вес тела</h2>
        <p className="muted">
          {latestBw ? `Последнее: ${latestBw.kg} кг (${latestBw.date})` : 'Ещё не записан'}
        </p>
        <div className="inline-form">
          <input
            className="input"
            inputMode="decimal"
            placeholder="кг"
            value={bw}
            onChange={(e) => setBw(e.target.value)}
          />
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              const kg = Number(bw)
              if (!kg) return
              addBodyWeight(kg)
              setBw('')
              setMsg('Вес сохранён')
            }}
          >
            Записать
          </button>
        </div>
      </section>

      <section className="panel">
        <h2>Бэкап</h2>
        <div className="settings-actions">
          <button type="button" className="btn btn--primary" onClick={download}>
            Экспорт JSON
          </button>
          <button type="button" className="btn btn--subtle" onClick={() => fileRef.current?.click()}>
            Импорт JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (!f) return
              void f.text().then((text) => {
                try {
                  importFromText(text)
                  setMsg('Данные импортированы')
                } catch {
                  setMsg('Ошибка: неверный файл')
                }
              })
              e.target.value = ''
            }}
          />
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => {
              if (confirm('Стереть все локальные данные?')) {
                clearAll()
                setMsg('Очищено')
              }
            }}
          >
            Очистить локально
          </button>
        </div>
      </section>
    </div>
  )
}
