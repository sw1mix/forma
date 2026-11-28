import { useRef, useState } from 'react'
import { useStore } from '../store'
import { exportJson } from '../lib/storage'

export function Settings() {
  const { data, importFromText, clearAll, addBodyWeight, importSashaProgress } = useStore()
  const fileRef = useRef<HTMLInputElement>(null)
  const [bw, setBw] = useState('')
  const [msg, setMsg] = useState('')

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

  const onImport = async (file: File) => {
    try {
      const text = await file.text()
      importFromText(text)
      setMsg('Данные импортированы')
    } catch {
      setMsg('Не удалось прочитать файл')
    }
  }

  const latestBw = data.bodyWeight.at(-1)

  return (
    <div className="page">
      <header className="page-head">
        <h1>Настройки</h1>
      </header>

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
        <h2>Данные</h2>
        <p className="muted">
          Всё хранится локально в браузере. Перед сменой устройства сделай бэкап JSON.
        </p>
        <div className="settings-actions">
          <button type="button" className="btn btn--primary" onClick={download}>
            Экспорт JSON
          </button>
          <button type="button" className="btn btn--subtle" onClick={() => fileRef.current?.click()}>
            Импорт JSON
          </button>
          <button
            type="button"
            className="btn btn--subtle"
            onClick={() => {
              const n = importSashaProgress()
              setMsg(n > 0 ? `Добавлено тренировок Саши: ${n}` : 'Прогресс Саши уже загружен')
            }}
          >
            Прогресс Саши (Excel)
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void onImport(f)
              e.target.value = ''
            }}
          />
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => {
              if (confirm('Стереть все тренировки и рекорды?')) {
                clearAll()
                setMsg('Данные очищены')
              }
            }}
          >
            Очистить всё
          </button>
        </div>
        {msg && <p className="toast">{msg}</p>}
      </section>

      <section className="panel">
        <h2>О FORMA</h2>
        <p className="muted">
          Статический дневник для GitHub Pages. Без аккаунтов и серверов — только твои подходы и
          честная оценка максимумов.
        </p>
        <p className="muted">
          Тренировок: {data.workouts.length} · упражнений в базе: {data.exercises.length}
        </p>
      </section>
    </div>
  )
}
