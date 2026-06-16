import { COLORS } from '../constants'

export default function SortPill({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="uppercase"
      style={{
        padding: '6px 12px',
        fontSize: '11px',
        letterSpacing: '0.18em',
        fontWeight: 600,
        background: active ? COLORS.ink : 'transparent',
        color: active ? COLORS.cream : COLORS.muted,
        border: `1px solid ${active ? COLORS.ink : COLORS.borderDark}`,
        transition: 'all 0.15s ease',
      }}
    >
      {children}
    </button>
  )
}
