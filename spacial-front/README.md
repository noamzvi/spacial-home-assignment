# Spacial Frontend

React app used to viewing a zoom/pan canvas.

## Setup

```bash
cd spacial-front
npm install
npm run dev
```

App will start on `http://localhost:5173` by default.

## Features

- Pan/zoom viewer with logging
- Action table showing recent events (auto-scrolls to latest)

## Development Notes

- `useViewer` hook handles zoom/pan logic
- `ZoomViewer` component renders plan images and uses zoom/pan hook
- `ActionTable` component renders event log

