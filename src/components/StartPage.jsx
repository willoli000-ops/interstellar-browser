import React from 'react';
import './StartPage.css';

function StartPage() {
  const shortcuts = [
    { title: 'GitHub', icon: '🐙', url: 'https://github.com' },
    { title: 'Google', icon: '🔍', url: 'https://google.com' },
    { title: 'YouTube', icon: '▶️', url: 'https://youtube.com' },
    { title: 'Reddit', icon: '🔴', url: 'https://reddit.com' },
    { title: 'Twitter', icon: '𝕏', url: 'https://twitter.com' },
    { title: 'Stack Overflow', icon: '📚', url: 'https://stackoverflow.com' },
  ];

  return (
    <div className="start-page">
      <div className="stars-background"></div>
      <div className="start-content">
        <h1 className="browser-title">✨ Interstellar Browser ✨</h1>
        <p className="subtitle">Navigate the cosmic web</p>

        <div className="shortcuts-grid">
          {shortcuts.map((shortcut) => (
            <a
              key={shortcut.title}
              href={shortcut.url}
              target="_blank"
              rel="noopener noreferrer"
              className="shortcut-card"
            >
              <span className="shortcut-icon">{shortcut.icon}</span>
              <span className="shortcut-title">{shortcut.title}</span>
            </a>
          ))}
        </div>

        <div className="cosmic-info">
          <p>🌌 A modern browser with an interstellar aesthetic</p>
          <p>Made with React & Electron</p>
        </div>
      </div>
    </div>
  );
}

export default StartPage;