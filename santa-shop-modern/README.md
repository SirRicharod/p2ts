# 🎅 Santa's Modern Shop

This is the modern refactor of the legacy Santa Shop, built with **Vite + TypeScript**.

## 🛠️ Setup Instructions

### Prerequisites
Make sure the JSON server is running:

```bash
npx json-server db.json --port 3000
```

*Keep this terminal running!*

### Installation & Running

1. Install dependencies (if not already done):
```bash
cd santa-shop-modern
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser at `http://localhost:5173`

## 🏗️ Architecture

This application follows a clean, modular architecture with separation of concerns:

### File Structure
```
src/
├── types.ts       # TypeScript type definitions
├── api.ts         # Data fetching functions
├── filters.ts     # Search and filter logic
├── render.ts      # UI rendering functions
├── main.ts        # Main application logic
└── style.css      # Styling
```

### Key Features
- **No Classes**: Uses simple ES6 functions throughout
- **Async/Await**: Modern asynchronous data fetching
- **Try-Catch**: Proper error handling
- **Type Safety**: TypeScript interfaces for data structures
- **No Page Reloads**: Client-side filtering and search
- **Modular Design**: Separated concerns for maintainability

## 🎯 What Was Refactored

### From Legacy Python (Monolith)
- Server-side rendering with Flask
- Full page reloads on every interaction
- Mixed HTML/CSS/Logic in one file

### To Modern TypeScript (SPA)
- Client-side rendering with vanilla TypeScript
- Instant search and filtering (no reloads!)
- Separated concerns:
  - `api.ts` - Data fetching
  - `filters.ts` - Business logic
  - `render.ts` - View layer
  - `main.ts` - Application orchestration

## 🎁 Features

✅ Fetch products from API
✅ Real-time search (name & description)
✅ Category filtering
✅ Random "Naughty or Nice" ratings
✅ Snowfall animation
✅ Responsive grid layout
✅ No page reloads!

## 🚀 Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

---

Made with ❤️ and ☕ by the North Pole Dev Team (Modern Division)
