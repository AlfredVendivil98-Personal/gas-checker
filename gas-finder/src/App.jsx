import { useState } from 'react'
import { RotateCw } from 'lucide-react'
import { COLORS, MOCK_USER_LOCATION } from './constants'
import { getCurrentPosition } from './lib/geolocation'
import { fetchStations } from './lib/api'
import IdleScreen from './components/IdleScreen'
import LoadingScreen from './components/LoadingScreen'
import ErrorScreen from './components/ErrorScreen'
import ResultsScreen from './components/ResultsScreen'
import './styles.css'

export default function App() {
  // phase: idle | requesting | fetching | results | error
  const [phase, setPhase] = useState('idle')
  const [maxDistance, setMaxDistance] = useState(5)
  const [numStations, setNumStations] = useState(5)
  const [sortBy, setSortBy] = useState('price') // price | distance
  const [errorMsg, setErrorMsg] = useState(null)
  const [userLoc, setUserLoc] = useState(null)
  const [updatedAt, setUpdatedAt] = useState(null)
  const [stations, setStations] = useState([])

  const runSearch = async (loc) => {
    setUserLoc(loc)
    setPhase('fetching')
    try {
      const data = await fetchStations({
        lat: loc.lat,
        lng: loc.lng,
        maxKm: maxDistance,
        numStations,
      })
      setStations(data)
      setUpdatedAt(new Date())
      setPhase('results')
    } catch (err) {
      setErrorMsg(err.message || 'Could not load stations.')
      setPhase('error')
    }
  }

  const handleStart = async () => {
    setPhase('requesting')
    setErrorMsg(null)
    try {
      const loc = await getCurrentPosition()
      await runSearch(loc)
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong.')
      setPhase('error')
    }
  }

  const handleDemo = () => runSearch(MOCK_USER_LOCATION)

  const handleReset = () => {
    setPhase('idle')
    setErrorMsg(null)
    setUserLoc(null)
    setStations([])
  }

  const sortedStations = [...stations]
    .sort((a, b) => (sortBy === 'price' ? a.price - b.price : a.distance - b.distance))
    .slice(0, numStations)

  return (
    <div
      className="min-h-screen w-full"
      style={{
        color: COLORS.ink,
        fontFamily: "'Manrope', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div className="grain" />

      <div
        className="relative mx-auto"
        style={{ maxWidth: '1280px', padding: '2.5rem 1.5rem 4rem', zIndex: 2 }}
      >
        {/* Top bar */}
        <header
          className="flex items-center justify-between"
        >
          <div className="flex items-center" style={{ gap: '0.5rem' }}>
            <span
              className="uppercase font-semibold"
              style={{ fontSize: '11px', letterSpacing: '0.22em' }}
            >
              Quebec Fuel Finder
            </span>
          </div>

          {phase === 'results' && (
            <button
              onClick={handleReset}
              className="flex items-center uppercase font-medium"
              style={{
                gap: '6px',
                fontSize: '11px',
                letterSpacing: '0.18em',
                color: COLORS.muted,
              }}
            >
              <RotateCw size={12} /> New Search
            </button>
          )}
        </header>

        {phase === 'idle' && (
          <IdleScreen
            onStart={handleStart}
            onDemo={handleDemo}
            maxDistance={maxDistance}
            setMaxDistance={setMaxDistance}
            numStations={numStations}
            setNumStations={setNumStations}
          />
        )}

        {phase === 'requesting' && (
          <LoadingScreen
            message="Getting your location"
            subtext="Your browser is asking permission…"
          />
        )}

        {phase === 'fetching' && (
          <LoadingScreen
            message="Finding cheap gas"
            subtext="Sorting through nearby stations…"
          />
        )}

        {phase === 'error' && (
          <ErrorScreen message={errorMsg} onRetry={handleReset} />
        )}

        {phase === 'results' && (
          <ResultsScreen
            stations={sortedStations}
            userLoc={userLoc}
            maxDistance={maxDistance}
            numStations={numStations}
            sortBy={sortBy}
            setSortBy={setSortBy}
            updatedAt={updatedAt}
          />
        )}
      </div>
    </div>
  )
}
