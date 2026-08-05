export const MOODS = [
  { id: 'calm', label: 'Calm', color: '#8FE3C9', prompt: 'What settled your mind today?' },
  { id: 'happy', label: 'Happy', color: '#F2B663', prompt: "What's the good thing you want to remember?" },
  { id: 'grateful', label: 'Grateful', color: '#F4A583', prompt: 'What are you quietly thankful for?' },
  { id: 'excited', label: 'Excited', color: '#E8A6C1', prompt: "What's got you looking forward to tomorrow?" },
  { id: 'anxious', label: 'Anxious', color: '#A78BFA', prompt: "What's sitting heavy that you want to set down?" },
  { id: 'sad', label: 'Low', color: '#7C93D6', prompt: 'What happened, and how are you carrying it?' },
]

export function getMood(id) {
  return MOODS.find((m) => m.id === id) || MOODS[0]
}
