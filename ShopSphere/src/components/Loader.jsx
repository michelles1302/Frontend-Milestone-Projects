export default function Loader({ label = 'Finding the good stuff...' }) {
  return <div className="loader-state"><span className="spinner" /><p>{label}</p></div>
}