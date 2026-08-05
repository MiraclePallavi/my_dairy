import { useEffect, useMemo, useState } from 'react'
import Nav from './components/Nav'
import Home from './components/Home'
import Write from './components/Write'
import Entries from './components/Entries'
import Fireflies from './components/Fireflies'
import { loadEntries, saveEntries } from './utils/storage'
import { getMood } from './utils/moods'

export default function App() {
  const [entries, setEntries] = useState([])
  const [view, setView] = useState('home')
  const [editingEntry, setEditingEntry] = useState(null)

  useEffect(() => {
    setEntries(loadEntries())
  }, [])

  const sortedEntries = useMemo(
    () => [...entries].sort((a, b) => (a.date < b.date ? 1 : -1)),
    [entries]
  )

  const glowColor = useMemo(() => {
    if (view === 'write') return getMood(editingEntry?.mood ?? 'calm').color
    const latest = sortedEntries[0]
    return latest ? getMood(latest.mood).color : '#F2B663'
  }, [view, editingEntry, sortedEntries])

  function goHome() {
    setEditingEntry(null)
    setView('home')
  }

  function startWrite(entry) {
    setEditingEntry(entry || null)
    setView('write')
  }

  function handleNavigate(target) {
    if (target === 'write') {
      startWrite(null)
    } else {
      setView(target)
    }
  }

  function handleSave(entry) {
    setEntries((prev) => {
      const withoutThis = prev.filter((e) => e.id !== entry.id)
      const next = [...withoutThis, entry]
      saveEntries(next)
      return next
    })
    goHome()
  }

  function handleDelete(id) {
    setEntries((prev) => {
      const next = prev.filter((e) => e.id !== id)
      saveEntries(next)
      return next
    })
    goHome()
  }

  return (
    <div className="app">
      <Fireflies glowColor={glowColor} />
      <div className="app-content">
        <Nav view={view} onNavigate={handleNavigate} entryCount={entries.length} />

        {view === 'home' && (
          <Home entries={sortedEntries} onWrite={startWrite} onViewEntries={() => setView('entries')} />
        )}

        {view === 'write' && (
          <Write
            initialEntry={editingEntry}
            onSave={handleSave}
            onCancel={goHome}
            onDelete={handleDelete}
          />
        )}

        {view === 'entries' && (
          <Entries entries={sortedEntries} onOpen={startWrite} onWrite={() => startWrite(null)} />
        )}
      </div>
    </div>
  )
}
