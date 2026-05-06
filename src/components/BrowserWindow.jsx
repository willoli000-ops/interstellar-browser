import React from 'react';
import './BrowserWindow.css';
import StartPage from './StartPage';

function BrowserWindow({ url, onTitleChange }) {
  const isAboutBlank = url === 'about:blank';

  return (
    <div className="browser-window">
      {isAboutBlank ? (
        <StartPage />
      ) : (
        <iframe
          src={url}
          className="browser-iframe"
          title="Browser Content"
          onLoad={(e) => {
            try {
              const title = e.target.contentDocument?.title || 'Untitled';
              onTitleChange(title);
            } catch (err) {
              // Cross-origin protection
            }
          }}
        />
      )}
    </div>
  );
}

export default BrowserWindow;