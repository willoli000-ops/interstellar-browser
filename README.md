# 🌌 Interstellar Browser

A modern, feature-rich web browser with a beautiful cosmic theme, built with Electron and React.

## ✨ Features

- **Tab Management** - Create, switch, and close tabs seamlessly
- **URL Navigation** - Address bar with browser controls (back, forward, refresh)
- **Cosmic Design** - Dark theme with cyan accents, glowing effects, and animations
- **Modern UI** - Responsive, sleek interface inspired by Chrome
- **Start Page** - Beautiful home page with shortcuts to popular websites
- **Cross-platform** - Works on Windows, macOS, and Linux

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/willoli000-ops/interstellar-browser.git
cd interstellar-browser
```

2. Install dependencies:
```bash
npm install
```

### Development

Run the browser in development mode:
```bash
npm run dev
```

Or run just the React app:
```bash
npm run react-start
```

Or run just the Electron app:
```bash
npm run electron-start
```

### Build

Create a production build:
```bash
npm run build
```

## 📁 Project Structure

```
interstellar-browser/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AddressBar.jsx
│   │   ├── AddressBar.css
│   │   ├── BrowserWindow.jsx
│   │   ├── BrowserWindow.css
│   │   ├── TabBar.jsx
│   │   ├── TabBar.css
│   │   ├── StartPage.jsx
│   │   └── StartPage.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
├── main.js
├── package.json
└── README.md
```

## 🎨 Components

### AddressBar
- URL input with automatic protocol detection
- Navigation buttons (back, forward, refresh)
- Favorites and menu buttons

### TabBar
- Multi-tab support
- Easy tab switching
- Add new tab button
- Close tab functionality

### BrowserWindow
- Displays web content via iframe
- Beautiful start page for new tabs
- Page title syncing

### StartPage
- Cosmic themed home page
- Quick shortcuts to popular websites
- Glowing animations and visual effects

## 🛠 Technologies

- **Frontend**: React 18
- **Desktop**: Electron
- **Styling**: CSS3 with gradients and animations
- **Build Tool**: React Scripts

## 🌟 Future Enhancements

- [ ] Bookmarks management
- [ ] Browser history
- [ ] Search engine integration
- [ ] Extensions support
- [ ] Sync across devices
- [ ] Dark/Light theme toggle
- [ ] Customizable start page

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👤 Author

Created by willoli000-ops

---

**Enjoy navigating the cosmic web! 🚀✨**