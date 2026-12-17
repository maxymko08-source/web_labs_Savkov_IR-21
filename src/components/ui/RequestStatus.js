export default function RequestStatus({ error }) {
  if (error) return <p role="alert">Could not load farm data. Please try again later.</p>;
  return <p className="farm-loader" role="status">Loading farm data…</p>;
}
