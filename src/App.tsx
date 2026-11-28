import { lazy, Suspense } from 'react'
import { Nav } from './components/Nav'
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
      {view === 'settings' && <Settings />}
    </main>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <div className="app">
        <Nav />
        <Views />
      </div>
    </StoreProvider>
  )
}
