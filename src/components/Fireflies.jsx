import { useMemo } from 'react'

// Deterministic pseudo-random so the layout doesn't jump on every render
function seeded(i, salt) {
  const x = Math.sin(i * 999 + salt) * 10000
  return x - Math.floor(x)
}

export default function Fireflies({ glowColor = '#F2B663', count = 16 }) {
  const flies = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: seeded(i, 1) * 100,
        delay: seeded(i, 2) * 12,
        duration: 10 + seeded(i, 3) * 10,
        size: 2 + seeded(i, 4) * 3,
        drift: (seeded(i, 5) - 0.5) * 120,
      })),
    [count]
  )

  return (
    <div className="fireflies" aria-hidden="true">
      <div className="moon-glow" style={{ '--glow': glowColor }} />
      {flies.map((f, i) => (
        <span
          key={i}
          className="firefly"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.duration}s`,
            '--drift': `${f.drift}px`,
            '--glow': glowColor,
          }}
        />
      ))}
    </div>
  )
}
