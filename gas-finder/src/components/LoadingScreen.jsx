import { COLORS } from '../constants'

export default function LoadingScreen({ message, subtext }) {
  return (
    <div
      className="flex flex-col items-center justify-center fade-up"
      style={{ paddingTop: '3rem', paddingBottom: '4rem' }}
    >
      <div
        className="relative"
        style={{ width: '96px', height: '96px', marginBottom: '2.5rem' }}
      >
        <div
          className="absolute inset-0 rounded-full pulse-ring"
          style={{ background: COLORS.accent }}
        />
        <div
          className="absolute inset-0 rounded-full pulse-ring"
          style={{ background: COLORS.accent, animationDelay: '0.6s' }}
        />
      </div>

      <h2
        className="display-font"
        style={{ fontSize: '1.875rem', marginBottom: '0.5rem' }}
      >
        {message}
      </h2>
      <p style={{ fontSize: '14px', color: COLORS.muted }}>{subtext}</p>
    </div>
  )
}
