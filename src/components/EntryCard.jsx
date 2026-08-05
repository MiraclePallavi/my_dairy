import { getMood } from '../utils/moods'
import { formatDateShort } from '../utils/storage'

export default function EntryCard({ entry, onOpen }) {
  const mood = getMood(entry.mood)
  const preview = entry.content.length > 140 ? entry.content.slice(0, 140) + '…' : entry.content

  return (
    <button className="entry-card" style={{ '--mood-color': mood.color }} onClick={() => onOpen(entry)}>
      <span className="entry-card-bar" />
      <div className="entry-card-body">
        <div className="entry-card-meta">
          <span className="entry-card-date">{formatDateShort(entry.date)}</span>
          <span className="entry-card-mood">{mood.label}</span>
        </div>
        <p className="entry-card-preview">{preview}</p>
      </div>
    </button>
  )
}
