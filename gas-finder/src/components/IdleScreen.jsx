import { ChevronRight } from 'lucide-react'
import { COLORS } from '../constants'
import Setting from './Setting'

export default function IdleScreen({
  onStart,
  onDemo,
  maxDistance,
  setMaxDistance,
  numStations,
  setNumStations,
}) {
  return (
    <div className="fade-up">
      <h1
        className="display-font"
        style={{
          fontSize: 'clamp(2rem, 5.5vw, 3.75rem)',
          lineHeight: 0.92,
          letterSpacing: '-0.02em',
          fontWeight: 300,
          marginBottom: '0.75rem',
        }}
      >
        Find the<br />
        <span style={{ fontWeight: 400 }}>cheapest gas</span><br />
        <em style={{ color: COLORS.muted, fontStyle: 'italic', fontWeight: 300 }}>
          near you
        </em>
        <span style={{ color: COLORS.accent }}>.</span>
      </h1>

      <p
        style={{
          fontSize: '0.875rem',
          color: COLORS.muted,
          marginBottom: '3rem',
          maxWidth: '28rem',
          margin: '0 auto',
        }}
      >
        Live location. Real prices. One tap.
      </p>

      {/* Settings */}
      <div style={{ maxWidth: '28rem', marginBottom: '2rem', margin: '0 auto' }}>
        <div
          className="uppercase font-semibold"
          style={{
            fontSize: '11px',
            letterSpacing: '0.22em',
            color: COLORS.muted,
            marginBottom: '1.25rem',
          }}
        >
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <Setting label="Within " value={`${maxDistance} km`}>
            <input
              type="range"
              min={1}
              max={20}
              step={1}
              value={maxDistance}
              onChange={(e) => setMaxDistance(+e.target.value)}
              className="w-full"
            />
          </Setting>

          <Setting
            label="Show top "
            value={`${numStations} ${numStations === 1 ? 'station' : 'stations'}`}
          >
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={numStations}
              onChange={(e) => setNumStations(+e.target.value)}
              className="w-full"
            />
          </Setting>
        </div>
      </div>

      {/* Start */}
      <button
        onClick={onStart}
        className="start-button group flex items-center justify-between"
        style={{ maxWidth: '28rem', margin: '0 auto' }}
      >
        <span
          className="display-font italic"
          style={{ fontSize: '1.125rem', fontWeight: 400 }}
        >
          Start locating
        </span>
        <ChevronRight
          size={22}
          strokeWidth={1.5}
          className="group-hover:translate-x-1 transition-transform"
        />
      </button>

      <button onClick={onDemo} className="demo-link uppercase font-medium" style={{ display: 'block', margin: '1.25rem auto 0' }}>
        or preview with sample data →
      </button>

      <p
        style={{
          fontSize: '12px',
          marginTop: '5rem',
          maxWidth: '28rem',
          color: COLORS.muted,
          lineHeight: 1.6,
          margin: '0 auto'
        }}
      >
        We'll request your browser's location. Nothing is stored or shared.
      </p>
    </div>
  )
}
