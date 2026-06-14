export default function WelcomeScreen({ onMenuToggle }) {
  return (
    <div className="welcome-screen">
      <button className="mobile-menu-btn" onClick={onMenuToggle}>
        ☰
      </button>
      <div className="welcome-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: 'white'}}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      </div>
      <h2>Pick a room to get started</h2>
      <p>
        Select a conversation from the sidebar, or create a new room to start chatting.
      </p>
      <div className="welcome-features">
        <div className="welcome-feature">
          <span className="feature-icon">⚡</span>
          <span>Messages sync instantly</span>
        </div>
        <div className="welcome-feature">
          <span className="feature-icon">#</span>
          <span>Organize by rooms</span>
        </div>
      </div>
    </div>
  );
}
