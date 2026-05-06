import React, { useState, useEffect } from 'react';
import './AddressBar.css';

function AddressBar({ url, onNavigate }) {
  const [input, setInput] = useState(url);

  useEffect(() => {
    setInput(url);
  }, [url]);

  const handleNavigate = (e) => {
    e.preventDefault();
    let fullUrl = input;
    if (!fullUrl.startsWith('http://') && !fullUrl.startsWith('https://') && fullUrl !== 'about:blank') {
      fullUrl = 'https://' + fullUrl;
    }
    onNavigate(fullUrl);
  };

  return (
    <div className="address-bar">
      <div className="nav-buttons">
        <button className="nav-btn">←</button>
        <button className="nav-btn">→</button>
        <button className="nav-btn">⟳</button>
      </div>
      <form className="url-input-form" onSubmit={handleNavigate}>
        <input
          type="text"
          className="url-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter URL or search..."
        />
      </form>
      <div className="address-actions">
        <button className="action-btn">★</button>
        <button className="action-btn">⋮</button>
      </div>
    </div>
  );
}

export default AddressBar;