import { useState } from 'react'
import { useStore } from '../store'

export function Login() {
  const { loginWithCode, data } = useStore()
  const kept = data.workouts.length
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async () => {
    const c = code.trim()
    const n = name.trim()
    if (!n) {
      setMsg('Напиши, как тебя зовут в дневнике')
      return
    }
    if (!c) {
      setMsg('Вставь код, который тебе скинули')
      return
    }
    setBusy(true)
    setMsg('…')
    try {
      setMsg(await loginWithCode(c, n))
    } catch (e) {
      setMsg('Ошибка: ' + (e instanceof Error ? e.message : String(e)))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="page login">
      <header className="hero">
        <div className="hero__glow" aria-hidden />
        <p className="hero__brand">FORMA</p>
        <h1 className="hero__title">Свой дневник</h1>
        <p className="hero__lead">
          Имя — как тебя звать в зале. Код — чтобы никто не сел в твой лист.
        </p>
      </header>
      <section className="panel">
        <h2>Вход</h2>
        <p className="muted">Имя пишешь сам. Код — тот, что скинул Илья.</p>
        {kept > 0 && (
          <p className="muted">
            На этом компьютере уже есть тренировки: {kept}. Войди тем же кодом — они
            запишутся в таблицу и появятся на телефоне.
          </p>
        )}
        <label className="field-label" style={{ marginTop: 12 }}>
          Как тебя зовут
          <input
            className="input"
            autoComplete="nickname"
            placeholder="своё имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />
        </label>
        <label className="field-label" style={{ marginTop: 12 }}>
          Код доступа
          <input
            className="input input--code"
            autoComplete="one-time-code"
            spellCheck={false}
            placeholder="твой код"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            onKeyDown={(e) => {
              if (e.key === 'Enter') void submit()
            }}
          />
        </label>
        <button
          type="button"
          className="btn btn--primary"
          style={{ marginTop: 14 }}
          disabled={busy}
          onClick={() => void submit()}
        >
          Войти
        </button>
        {msg && (
          <p className={`toast ${msg.startsWith('Не вошло') || msg.startsWith('Ошибка') ? 'toast--err' : ''}`}>
            {msg}
          </p>
        )}
      </section>
    </div>
  )
}
