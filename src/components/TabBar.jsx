import React from 'react';
import './TabBar.css';

function TabBar({ tabs, activeTabId, onAddTab, onCloseTab, onSwitchTab }) {
  return (
    <div className="tab-bar">
      <div className="tabs-container">
        {tabs.map(tab => (
          <div
            key={tab.id}
            className={`tab ${tab.active ? 'active' : ''}`}
            onClick={() => onSwitchTab(tab.id)}
          >
            <span className="tab-title">{tab.title || 'New Tab'}</span>
            <button
              className="tab-close"
              onClick={(e) => {
                e.stopPropagation();
                onCloseTab(tab.id);
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <button className="add-tab-btn" onClick={onAddTab}>
        +
      </button>
    </div>
  );
}

export default TabBar;