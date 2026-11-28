import { useRef, useState } from 'react'
import { useStore } from '../store'
import { downloadProgressXlsx } from '../lib/excelExport'
import { exportJson } from '../lib/storage'

export function Settings() {
  const {
    data,
    importFromText,
    clearAll,
    addBodyWeight,
    inviteFriend,
    logout,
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
  const [friend, setFriend] = useState('')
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

  const downloadJson = () => {
    const blob = new Blob([exportJson(data)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `forma-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMsg('Бэкап JSON скачан')
  }

  const downloadExcel = () => {
    void downloadProgressXlsx(data, data.sheets?.profile || 'FORMA')
      .then(() => setMsg('Excel скачан — упражнения по-русски, это твой прогресс'))
      .catch((e) => setMsg('Ошибка Excel: ' + (e instanceof Error ? e.message : String(e))))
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
        <h2>Аккаунт</h2>
        <p className="muted">
          Ты — <strong>{data.sheets?.profile || '—'}</strong>
          {data.sheets?.role === 'owner' ? ' · создатель' : ''}. Лист в таблице с этим именем.
          Протокол можно брать любой: Артём качает Cookie — веса всё равно в листе Артёма.
        </p>
        <div className="settings-actions">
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
        {data.sheets?.lastSyncAt && (
          <p className="muted">Последний синк: {data.sheets.lastSyncAt}</p>
        )}
        <button type="button" className="btn btn--ghost" style={{ marginTop: 10 }} onClick={logout}>
          Выйти
        </button>
        {msg && (
          <p className={`toast ${msg.startsWith('Ошибка') || msg.startsWith('Не вышло') ? 'toast--err' : ''}`}>
            {msg}
          </p>
        )}
      </section>

      {data.sheets?.role === 'owner' && (
      <section className="panel">
        <h2>Пригласить друга</h2>
        <p className="muted">Сгенерируется код — скинь в личку. По нему он войдёт в свой лист.</p>
        <div className="inline-form" style={{ marginTop: 10 }}>
          <input
            className="input"
            placeholder="Имя, например Лена"
            value={friend}
            onChange={(e) => setFriend(e.target.value)}
          />
          <button
            type="button"
            className="btn btn--primary"
            disabled={busy}
            onClick={() => {
              if (!friend.trim()) {
                setMsg('Напиши имя')
                return
              }
              void run(() => inviteFriend(friend.trim()))
            }}
          >
            Выдать код
          </button>
        </div>
      </section>
      )}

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
        <h2>Мой прогресс в Excel</h2>
        <p className="muted">
          Весь дневник этого человека, не протокола. Упражнения по-русски. Можно открыть в Excel и
          вести дальше.
        </p>
        <div className="settings-actions">
          <button type="button" className="btn btn--primary" onClick={downloadExcel}>
            Скачать Excel
          </button>
          <button type="button" className="btn btn--subtle" onClick={downloadJson}>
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
