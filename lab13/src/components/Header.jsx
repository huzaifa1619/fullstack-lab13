import { useState } from 'react';
import ClockWidget from './ClockWidget.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function Header() {
  const [showClock, setShowClock] = useState(true);

  return (
    <header className="site-header">
      <div className="container header-content">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <h1>Study Planner</h1>
        </div>
        <div className="header-controls">
          <div className="clock-control">
            <label className="check-label">
              <input type="checkbox" checked={showClock} onChange={(event) => setShowClock(event.target.checked)} />
              Show clock
            </label>
            {showClock && <ClockWidget />}
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
