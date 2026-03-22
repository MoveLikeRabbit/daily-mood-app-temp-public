function TopBar({ actionIcon, actionLabel, onAction }) {
  return (
    <header className="top-bar">
      <div className="brand">
        <span className="material-symbols-outlined">auto_awesome</span>
        <h1>Luminous Journal</h1>
      </div>
      <button className="icon-button" type="button" aria-label={actionLabel} onClick={onAction}>
        <span className="material-symbols-outlined">{actionIcon}</span>
      </button>
    </header>
  )
}

export default TopBar
