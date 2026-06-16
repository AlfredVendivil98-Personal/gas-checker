/**
 * Fetches the cheapest gas stations near the given location.
 *
 * ─── TODO ──────────────────────────────────────────────────────────────
 * Wire this to your Python backend. Suggested endpoint shape:
 *
 *   GET /api/stations?lat={lat}&lng={lng}&max={maxKm}&n={numStations}
 *
 * Response (JSON array of stations):
 *   [{ id, name, price, distance, address, dx, dy }, ...]
 *
 *   - `price`    is per litre, in your local currency
 *   - `distance` is in km (or change the unit label in StationRow.jsx)
 *   - `dx`, `dy` are normalized direction vectors (-1 to 1) for the SVG map.
 *                If your backend returns lat/lng instead, compute dx/dy here:
 *                  dx = (station.lng - userLng) / maxLngDelta
 *                  dy = (userLat - station.lat) / maxLatDelta   (note: y is flipped)
 * ───────────────────────────────────────────────────────────────────────
 */
export async function fetchStations({ lat, lng, maxKm, numStations }) {
  // ─── Real implementation (uncomment when backend is ready) ───────────
  const params = new URLSearchParams({ lat, lng, max: maxKm, n: numStations })
  const res = await fetch(`/api/stations?${params}`)
  if (!res.ok) throw new Error(`Backend returned ${res.status}`)
  return res.json()
}
/*
  // ─── Mock implementation ─────────────────────────────────────────────
  await new Promise((resolve) => setTimeout(resolve, 1500))
  return MOCK_STATIONS
}
*/