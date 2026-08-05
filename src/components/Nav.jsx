export default function Nav({ view, onNavigate, entryCount }) {
  return (
    <nav className="nav">
      <button className="nav-brand" onClick={() => onNavigate('home')}>
        <span className="nav-moon">🌙</span>
        <span>dear diary</span>
      </button>
      <div className="nav-links">
        <button
          className={`nav-link ${view === 'entries' ? 'is-active' : ''}`}
          onClick={() => onNavigate('entries')}
        >
          past pages
          {entryCount > 0 && <span className="nav-count">{entryCount}</span>}
        </button>
        <button
          className={`nav-link nav-cta ${view === 'write' ? 'is-active' : ''}`}
          onClick={() => onNavigate('write')}
        >
          write today
        </button>
      </div>
    </nav>
  )
}
