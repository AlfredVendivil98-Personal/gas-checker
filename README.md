# Gas Checker

Finds the cheapest gas near you. React + Vite frontend, Python backend (wired via `src/lib/api.js`).

## Quick setup

```bash
cd gas-finder
npm install
npm run dev
```

## File structure

```
gas-finder/src/
├── App.jsx                  ← top-level state machine (idle → fetching → results)
├── styles.css               ← fonts, keyframes, range slider, grain texture
├── constants.js             ← COLORS palette, mock data
├── lib/
│   ├── geolocation.js       ← Promise wrapper around navigator.geolocation
│   └── api.js               ← fetchStations() — Where to call to backend happens
└── components/
    ├── IdleScreen.jsx       ← landing page with Start button + settings
    ├── LoadingScreen.jsx    ← shown during geolocation + backend fetch
    ├── ErrorScreen.jsx      ← shown on permission denied / fetch failure
    ├── ResultsScreen.jsx    ← results page (composes the components below)
    ├── StationRow.jsx       ← one row in the results table
    ├── SortPill.jsx         ← Price/Distance toggle
    └── Setting.jsx          ← labeled slider for the idle screen
```
