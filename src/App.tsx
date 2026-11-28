import { lazy, Suspense } from 'react'
import { Nav } from './components/Nav'
import { Login } from './components/Login'
import { Home } from './components/Home'
import { Programs } from './components/Programs'
import { Session } from './components/Session'
import { History } from './components/History'
import { Records } from './components/Records'
import { Settings } from './components/Settings'
import { StoreProvider, useStore } from './store'

const Progress = lazy(() =>
  import('./components/Progress').then((m) => ({ default: m.Progress })),
)
const Hall = lazy(() => import('./components/Hall').then((m) => ({ default: m.Hall })))

function Views() {
  const { view } = useStore()

  return (
    <main className="shell">
      {view === 'home' && <Home />}
      {view === 'programs' && <Programs />}
      {view === 'session' && <Session />}
      {view === 'history' && <History />}
      {view === 'progress' && (
        <Suspense fallback={<p className="empty">Загрузка графиков…</p>}>
          <Progress />
        </Suspense>
      )}
      {view === 'records' && <Records />}
      {view === 'hall' && (
        <Suspense fallback={<p className="empty">Загрузка зала…</p>}>
          <Hall />
        </Suspense>
      )}
      {view === 'settings' && <Settings />}
    </main>
  )
}

function Shell() {
  const { data } = useStore()
  const authed = Boolean(data.sheets?.token)

  if (!authed) {
    return (
      <div className="app">
        <Login />
      </div>
    )
  }

  return (
    <>
      <Nav />
      <div className="app">
        <Views />
      </div>
    </>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  )
}
