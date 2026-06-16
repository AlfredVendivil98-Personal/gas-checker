import { MapPin } from 'lucide-react'
import { COLORS } from '../constants'
import StationRow from './StationRow'
import SortPill from './SortPill'

export default function ResultsScreen({
  stations,
  userLoc,
  maxDistance,
  numStations,
  sortBy,
  setSortBy,
}) {
  return (
    <div
      className="fade-up"
      style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}
    >
      {/* Location header */}
      <div>
        <div
          className="flex items-center uppercase font-semibold"
          style={{
            gap: '6px',
            fontSize: '11px',
            letterSpacing: '0.22em',
            color: COLORS.muted,
            marginBottom: '4px',
          }}
        >
          <MapPin size={11} /> Located
        </div>
        <div className="mono-font" style={{ fontSize: '14px' }}>
          {userLoc?.lat.toFixed(4)}°, {userLoc?.lng.toFixed(4)}°
        </div>
      </div>

      {/* Title + Sort */}
      <div>
        <h2
          className="display-font"
          style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            lineHeight: 1.05,
            marginBottom: '4px',
            fontWeight: 400,
          }}
        >
          The <span style={{ color: COLORS.accent }}>{Math.min(numStations, stations.length)}</span> cheapest
        </h2>
        <h2
          className="display-font italic"
          style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            lineHeight: 1.05,
            color: COLORS.muted,
            fontWeight: 300,
            marginBottom: '1.5rem',
          }}
        >
          within {maxDistance} km
        </h2>

        <div className="flex items-center" style={{ gap: '4px' }}>
          <span
            className="uppercase font-medium"
            style={{
              fontSize: '11px',
              letterSpacing: '0.18em',
              color: COLORS.muted,
              marginRight: '8px',
            }}
          >
            Sort
          </span>
          <SortPill active={sortBy === 'price'} onClick={() => setSortBy('price')}>
            Price
          </SortPill>
          <SortPill active={sortBy === 'distance'} onClick={() => setSortBy('distance')}>
            Distance
          </SortPill>
        </div>
      </div>

      {/* Table */}
      <div>
        <div
          className="uppercase font-semibold"
          style={{
            display: 'grid',
            gridTemplateColumns: '36px 1fr 90px 90px 44px',
            gap: '1rem',
            padding: '0 8px 8px',
            marginBottom: '4px',
            fontSize: '10px',
            letterSpacing: '0.22em',
            color: COLORS.muted,
            borderBottom: `2px solid ${COLORS.ink}`,
          }}
        >
          <div>№</div>
          <div>Station</div>
          <div style={{ textAlign: 'right' }}>Price</div>
          <div style={{ textAlign: 'right' }}>Distance</div>
          <div></div>
        </div>

        {stations.map((s, i) => (
          <StationRow key={s.id} station={s} rank={i + 1} userLoc={userLoc} />
        ))}
      </div>

      {/* Footnote */}
      <div
        style={{
          paddingTop: '2rem',
          borderTop: `1px solid ${COLORS.border}`,
          fontSize: '12px',
          color: COLORS.muted,
        }}
      >
        Prices last verified by data provider. Always confirm at the pump.
      </div>
    </div>
  )
}
