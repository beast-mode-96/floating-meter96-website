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
  const known = Number.isFinite(limitKmh) && limitKmh >= 5 && limitKmh <= 200 && Number.isFinite(ageMs) && ageMs >= 0 && Number.isFinite(staleMs) && staleMs > 0 && ageMs <= staleMs;
  if (!known) return { display: "--", status: "unknown", limitKmh: null };
  const measured = Number.isFinite(speedKmh) && speedKmh >= 0 && speedKmh <= 432;
  return { display: String(limitKmh), status: !measured ? "unknown" : speedKmh > limitKmh ? "over" : "ok", limitKmh };
}
export function needleAngle(speedKmh, maxKmh = 240) {
  if (!Number.isFinite(maxKmh)||maxKmh<=0) return -120;
  const v = Number.isFinite(speedKmh) ? Math.min(Math.max(speedKmh, 0), maxKmh) : 0;
  return -120 + (v / maxKmh) * 240;
}

// Browser positions expose neither trustworthy GPS speed accuracy nor verified road limits.
export function localSpeed({metresPerSecond,accuracy,ageMs}={}) {
 return Number.isFinite(metresPerSecond)&&metresPerSecond>=0&&metresPerSecond<=120&&Number.isFinite(accuracy)&&accuracy>=0&&accuracy<=30&&Number.isFinite(ageMs)&&ageMs>=0&&ageMs<=5000?metresPerSecond*3.6:null;
}
