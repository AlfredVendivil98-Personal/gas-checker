import { Navigation } from 'lucide-react'
import { COLORS } from '../constants'

export default function StationRow({ station, rank, userLoc }) {
  const isFirst = rank === 1

  const directionsUrl = userLoc
    ? `https://www.google.com/maps/dir/?api=1&origin=${userLoc.lat},${userLoc.lng}&destination=${encodeURIComponent(station.address)}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(station.name + ' ' + station.address)}`

  return (
    <div
      className="station-row"
      style={{
        display: 'grid',
        gridTemplateColumns: '36px 1fr 90px 90px 44px',
        gap: '1rem',
        alignItems: 'center',
        padding: '1.25rem 8px',
        borderBottom: `1px solid ${COLORS.border}`,
      }}
    >
      <div
        className="display-font"
        style={{
          fontSize: '2rem',
          fontStyle: isFirst ? 'italic' : 'normal',
          fontWeight: isFirst ? 400 : 300,
          color: isFirst ? COLORS.accent : COLORS.ink,
          lineHeight: 1,
        }}
      >
        {rank}
      </div>

      <div style={{ minWidth: 0 }}>
        <div
          className="font-semibold"
          style={{
            fontSize: '17px',
            lineHeight: 1.2,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {station.name}
        </div>
        <div
          style={{
            fontSize: '12px',
            color: COLORS.muted,
            marginTop: '2px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {station.address}
        </div>
      </div>

      <div style={{ textAlign: 'right' }}>
        <div className="mono-font font-semibold" style={{ fontSize: '18px' }}>
          ${station.price.toFixed(2)}
        </div>
        <div
          className="uppercase"
          style={{
            fontSize: '10px',
            letterSpacing: '0.15em',
            color: COLORS.muted,
            marginTop: '2px',
          }}
        >
          per litre
        </div>
      </div>

      <div style={{ textAlign: 'right' }}>
        <div className="mono-font" style={{ fontSize: '15px', color: COLORS.inkSoft }}>
          {station.distance.toFixed(1)} km
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="directions-button"
          title="Get directions"
        >
          <Navigation size={14} />
        </a>
      </div>
    </div>
  )
}
