import { COLORS } from '../constants'

export default function Setting({ label, value, children }) {
  return (
    <div>
      <div
        className="flex items-baseline justify-between"
        style={{ marginBottom: '0.75rem' }}
      >
        <span style={{ fontSize: '14px', color: COLORS.inkSoft }}>{label}</span>
        <span className="mono-font font-medium" style={{ fontSize: '14px' }}>
          {value}
        </span>
      </div>
      {children}
    </div>
  )
}
