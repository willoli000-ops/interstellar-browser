import React, { useState } from 'react';
import './App.css';
import BrowserWindow from './components/BrowserWindow';
import AddressBar from './components/AddressBar';
import TabBar from './components/TabBar';

function App() {
  const [tabs, setTabs] = useState([
    { id: 1, url: 'about:blank', title: 'New Tab', active: true }
  ]);
  const [nextId, setNextId] = useState(2);

  const activeTab = tabs.find(tab => tab.active);

  const addTab = () => {
    const newTab = {
      id: nextId,
      url: 'about:blank',
      title: 'New Tab',
      active: true
    };
    setTabs(tabs.map(tab => ({ ...tab, active: false })).concat(newTab));
    setNextId(nextId + 1);
  };

  const closeTab = (id) => {
    if (tabs.length === 1) return;
    const filtered = tabs.filter(tab => tab.id !== id);
    if (activeTab.id === id) {
      filtered[filtered.length - 1].active = true;
    }
    setTabs(filtered);
  };

  const switchTab = (id) => {
    setTabs(tabs.map(tab => ({
      ...tab,
      active: tab.id === id
    })));
  };

  const updateTab = (id, updates) => {
    setTabs(tabs.map(tab =>
      tab.id === id ? { ...tab, ...updates } : tab
    ));
  };

  return (
    <div className="app">
      <div className="stars"></div>
      <TabBar
        tabs={tabs}
        activeTabId={activeTab?.id}
        onAddTab={addTab}
        onCloseTab={closeTab}
        onSwitchTab={switchTab}
      />
      <AddressBar
        url={activeTab?.url || ''}
        onNavigate={(url) => updateTab(activeTab.id, { url })}
      />
      <BrowserWindow
        url={activeTab?.url || ''}
        onTitleChange={(title) => updateTab(activeTab.id, { title })}
      />
    </div>
  );
}

export default App;