import { useState } from 'react'
import MoodPicker from './MoodPicker'
import { getMood } from '../utils/moods'
import { todayKey, formatDateLong } from '../utils/storage'

export default function Write({ initialEntry, onSave, onCancel, onDelete }) {
  const [mood, setMood] = useState(initialEntry?.mood || 'calm')
  const [content, setContent] = useState(initialEntry?.content || '')
  const date = initialEntry?.date || todayKey()
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0
  const moodInfo = getMood(mood)

  function handleSave() {
    if (!content.trim()) return
    onSave({
      id: initialEntry?.id || crypto.randomUUID(),
      date,
      mood,
      content: content.trim(),
      updatedAt: new Date().toISOString(),
    })
  }

  return (
    <section className="write" style={{ '--mood-color': moodInfo.color }}>
      <div className="write-header">
        <div>
          <p className="write-date">{formatDateLong(date)}</p>
          <p className="write-prompt">{moodInfo.prompt}</p>
        </div>
        <button className="btn btn-ghost btn-small" onClick={onCancel}>
          ← back
        </button>
      </div>

      <MoodPicker value={mood} onChange={setMood} />

      <div className="paper">
        <textarea
          className="paper-input"
          placeholder="Start writing... nobody's grading this."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          autoFocus
        />
      </div>

      <div className="write-footer">
        <span className="write-count">{wordCount} words</span>
        <div className="write-footer-actions">
          {initialEntry && (
            <button
              className="btn btn-ghost btn-small btn-danger"
              onClick={() => onDelete(initialEntry.id)}
            >
              delete
            </button>
          )}
          <button className="btn btn-primary" onClick={handleSave} disabled={!content.trim()}>
            save page
          </button>
        </div>
      </div>
    </section>
  )
}
