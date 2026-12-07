export default function ErrorState({ message, onRetry }) {
  return <div className="error-state"><span>!</span><h2>That didn't go to plan</h2><p>{message}</p>{onRetry && <button className="primary-button" onClick={onRetry}>Try again</button>}</div>
}