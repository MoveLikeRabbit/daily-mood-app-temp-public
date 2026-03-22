const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const MOOD_MAP = {
  happy: { label: 'Happy', icon: 'sentiment_very_satisfied' },
  calm: { label: 'Calm', icon: 'self_improvement' },
  sad: { label: 'Sad', icon: 'sentiment_dissatisfied' },
  anxious: { label: 'Anxious', icon: 'waves' },
  inspired: { label: 'Inspired', icon: 'lightbulb' },
}

export function formatEntryDate(value) {
  const date = new Date(value)
  return {
    dayLabel: date.toLocaleDateString('en-US', { weekday: 'short' }),
    dayOfMonth: String(date.getDate()),
    monthLabel: MONTHS[date.getMonth()],
    monthTitle: date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    fullLabel: date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }),
  }
}

export function buildCardSvg({ text, moodLabel, dateLabel, style }) {
  const palettes = {
    'style-gold': ['#776300', '#00645b'],
    'style-ocean': ['#196d86', '#8cd3f0'],
    'style-mint': ['#007168', '#56f1e0'],
    'style-dusk': ['#432371', '#faae7b'],
    'style-add': ['#383833', '#776300'],
  }
  const [start, end] = palettes[style] || palettes['style-gold']
  const escaped = (text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${start}"/>
      <stop offset="100%" stop-color="${end}"/>
    </linearGradient>
  </defs>
  <rect width="1080" height="1350" rx="56" fill="url(#g)"/>
  <text x="84" y="110" fill="#ffffffb0" font-size="36" font-family="Arial, sans-serif" letter-spacing="4">${dateLabel}</text>
  <text x="84" y="200" fill="#ffffff" font-size="56" font-family="Arial, sans-serif" font-weight="700">${moodLabel}</text>
  <foreignObject x="84" y="260" width="912" height="840">
    <div xmlns="http://www.w3.org/1999/xhtml" style="color:#fff;font-size:64px;line-height:1.25;font-family:Arial,sans-serif;font-weight:700;word-break:break-word;">
      ${escaped}
    </div>
  </foreignObject>
  <text x="84" y="1240" fill="#ffffffb0" font-size="28" font-family="Arial, sans-serif" letter-spacing="5">LUMINOUS JOURNAL</text>
</svg>`
}
