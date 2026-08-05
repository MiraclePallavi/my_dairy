export function getGreeting(name) {
  const hour = new Date().getHours()
  let word = 'hello'
  if (hour < 5) word = 'still up'
  else if (hour < 12) word = 'good morning'
  else if (hour < 17) word = 'good afternoon'
  else if (hour < 21) word = 'good evening'
  else word = 'goodnight'
  return name ? `${word}, ${name}` : word
}

export const PROMPTS = [
  "What's living in your mind right now?",
  'What moment from today do you want to keep?',
  'What are you letting go of tonight?',
  'What surprised you today?',
  'What do you need to hear right now?',
]

export function getPrompt() {
  const dayIndex = Math.floor(Date.now() / 86400000)
  return PROMPTS[dayIndex % PROMPTS.length]
}
