import type { View } from '../types'
import { useStore } from '../store'

const ITEMS: { id: View; label: string }[] = [
  { id: 'home', label: 'Главная' },
  { id: 'programs', label: 'Программы' },
  { id: 'session', label: 'Сессия' },
  { id: 'history', label: 'История' },
  { id: 'progress', label: 'Прогресс' },
  { id: 'records', label: 'Рекорды' },
  { id: 'settings', label: 'Ещё' },
]

export function Nav() {
  const { view, setView, draft, startFreeInProtocol, activeProgram, data } = useStore()
  const who = data.sheets?.profile?.trim()

  return (
    <nav className="nav" aria-label="Основная навигация">
      <div className="nav__brand" onClick={() => setView('home')}>
        <span>FORMA</span>
      </div>
      <ul className="nav__list">
        {ITEMS.map((item) => {
          const active =
            view === item.id || (item.id === 'session' && view === 'session' && !!draft)
          return (
            <li key={item.id}>
              <button
                type="button"
                className={active ? 'is-active' : ''}
                onClick={() => {
                  if (item.id === 'session') {
                    if (draft) setView('session')
                    else if (activeProgram) startFreeInProtocol()
                    else setView('programs')
                    return
                  }
                  setView(item.id)
                }}
              >
                {item.label}
              </button>
            </li>
          )
        })}
      </ul>
      {who && (
        <button type="button" className="nav__who" onClick={() => setView('settings')}>
          {who}
        </button>
      )}
    </nav>
  )
}
