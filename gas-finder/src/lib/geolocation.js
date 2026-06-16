/**
 * Promise wrapper around `navigator.geolocation.getCurrentPosition`.
 * Resolves with `{ lat, lng }`. Rejects with `{ code, message }`.
 *
 * `code` values:
 *   'unsupported' — browser has no geolocation API
 *   1             — permission denied
 *   2             — position unavailable
 *   3             — timeout
 */
export function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject({
        code: 'unsupported',
        message: "Your browser doesn't support geolocation.",
      })
      return
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      }),
      (err) => {
        const message = err.code === 1
          ? 'Location access was denied. Enable location permission to continue.'
          : 'Could not retrieve your location. Please try again.'
        reject({ code: err.code, message })
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  })
}
