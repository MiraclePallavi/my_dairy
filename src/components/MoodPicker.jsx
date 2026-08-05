import { MOODS } from '../utils/moods'

export default function MoodPicker({ value, onChange }) {
  return (
    <div className="mood-picker" role="radiogroup" aria-label="How are you feeling">
      {MOODS.map((mood) => (
        <button
          key={mood.id}
          type="button"
          role="radio"
          aria-checked={value === mood.id}
          className={`mood-blob ${value === mood.id ? 'is-active' : ''}`}
          style={{ '--mood-color': mood.color }}
          onClick={() => onChange(mood.id)}
        >
          <span className="mood-dot" />
          <span className="mood-label">{mood.label}</span>
        </button>
      ))}
    </div>
  )
}
