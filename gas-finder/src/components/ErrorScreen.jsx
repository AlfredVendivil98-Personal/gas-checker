import { AlertCircle } from 'lucide-react'
import { COLORS } from '../constants'

export default function ErrorScreen({ message, onRetry }) {
  return (
    <div className="fade-up" style={{ maxWidth: '28rem' }}>
      <div
        className="flex items-center"
        style={{ gap: '8px', marginBottom: '1rem' }}
      >
        <AlertCircle size={18} style={{ color: COLORS.accent }} />
        <span
          className="uppercase font-semibold"
          style={{
            fontSize: '11px',
            letterSpacing: '0.22em',
            color: COLORS.accent,
          }}
        >
          Something went wrong
        </span>
      </div>

      <h2
        className="display-font"
        style={{ fontSize: '2.25rem', marginBottom: '1rem', lineHeight: 1.1 }}
      >
        We couldn't find you.
      </h2>

      <p
        style={{
          fontSize: '16px',
          color: COLORS.inkSoft,
          marginBottom: '2.5rem',
        }}
      >
        {message}
      </p>

      <button
        onClick={onRetry}
        className="uppercase font-semibold"
        style={{
          padding: '0.75rem 1.25rem',
          background: COLORS.ink,
          color: COLORS.cream,
          fontSize: '12px',
          letterSpacing: '0.18em',
        }}
      >
        Try Again
      </button>
    </div>
  )
}
