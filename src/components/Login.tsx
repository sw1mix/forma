import { useState } from 'react'
import { useStore } from '../store'

export function Login() {
  const { loginWithCode } = useStore()
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async () => {
    const c = code.trim()
    if (!c) {
      setMsg('Вставь код, который тебе скинули')
      return
    }
    setBusy(true)
    setMsg('…')
    try {
      setMsg(await loginWithCode(c))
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
          Протоколы общие, килограммы — только твои. Без кода чужой лист не открыть.
        </p>
      </header>
      <section className="panel">
        <h2>Код доступа</h2>
        <p className="muted">
          Его выдаёт тот, кто завёл таблицу. Пароль придумывать не надо — код и есть вход.
        </p>
        <label className="field-label" style={{ marginTop: 12 }}>
          Код
          <input
            className="input input--code"
            autoComplete="one-time-code"
            spellCheck={false}
            placeholder="например XK29QP"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            onKeyDown={(e) => {
              if (e.key === 'Enter') void submit()
            }}
            autoFocus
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
