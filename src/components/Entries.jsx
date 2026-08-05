import EntryCard from './EntryCard'

export default function Entries({ entries, onOpen, onWrite }) {
  if (entries.length === 0) {
    return (
      <section className="entries entries-empty">
        <p className="empty-title">No pages yet</p>
        <p className="empty-body">Your first page is still blank, waiting for you.</p>
        <button className="btn btn-primary" onClick={onWrite}>
          write today's page
        </button>
      </section>
    )
  }

  return (
    <section className="entries">
      <h2 className="entries-title">past pages</h2>
      <div className="entries-list">
        {entries.map((entry) => (
          <EntryCard key={entry.id} entry={entry} onOpen={onOpen} />
        ))}
      </div>
    </section>
  )
}
