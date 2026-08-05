import { getGreeting, getPrompt } from '../utils/greetings'
import { todayKey, formatDateLong } from '../utils/storage'
import { getMood } from '../utils/moods'

export default function Home({ entries, onWrite, onViewEntries, name }) {
  const today = todayKey()
  const todaysEntry = entries.find((e) => e.date === today)
  const lastEntry = entries[0]
  const lastMood = lastEntry ? getMood(lastEntry.mood) : null

  return (
    <section className="home">
      <p className="home-greeting">{getGreeting(name)}</p>
      <h1 className="home-date">{formatDateLong(today)}</h1>

      {todaysEntry ? (
        <>
          <p className="home-prompt">
            You already wrote {todaysEntry.content.trim().split(/\s+/).length} words today.
            That counts. That's enough.
          </p>
          <div className="home-actions">
            <button className="btn btn-primary" onClick={() => onWrite(todaysEntry)}>
              revisit today's page
            </button>
            <button className="btn btn-ghost" onClick={onViewEntries}>
              read past pages
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="home-prompt">{getPrompt()}</p>
          <div className="home-actions">
            <button className="btn btn-primary" onClick={() => onWrite(null)}>
              ✍️ write today's page
            </button>
            {entries.length > 0 && (
              <button className="btn btn-ghost" onClick={onViewEntries}>
                read past pages
              </button>
            )}
          </div>
        </>
      )}

      {entries.length > 0 && (
        <p className="home-tally">
          <span className="home-tally-dot" style={{ background: lastMood?.color }} />
          {entries.length} {entries.length === 1 ? 'reflection' : 'reflections'} kept so far
        </p>
      )}
    </section>
  )
}
