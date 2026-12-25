// Floating Meter96 public API: speed-limit display logic only.
// GPS and road data stay on the device; an unknown limit is never invented.
export function parseMaxspeedKmh(value) {
  if (value == null) return null;
  const s = String(value).trim().toLowerCase();
  if (!s || ["none","walk","signals","variable"].includes(s)) return null;
  const m = s.match(/^(\d+(?:\.\d+)?)\s*(km\/h|kmh|kph|mph)?$/);
  if (!m) return null;
  let kmh = Number(m[1]);
  if (m[2] === "mph") kmh *= 1.609344;
  kmh = Math.round(kmh);
  return kmh >= 5 && kmh <= 200 ? kmh : null;
}
export function badgeState({ speedKmh = null, limitKmh = null, ageMs = 0, staleMs = 15000 } = {}) {
  const known = Number.isFinite(limitKmh) && limitKmh > 0 && ageMs <= staleMs;
  if (!known) return { display: "--", status: "unknown", limitKmh: null };
  const over = Number.isFinite(speedKmh) && speedKmh > limitKmh;
  return { display: String(limitKmh), status: over ? "over" : "ok", limitKmh };
}
export function needleAngle(speedKmh, maxKmh = 240) {
  const v = Number.isFinite(speedKmh) ? Math.min(Math.max(speedKmh, 0), maxKmh) : 0;
  return -120 + (v / maxKmh) * 240;
}
