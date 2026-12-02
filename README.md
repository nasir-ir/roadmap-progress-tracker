# Roadmap Progress Tracker

A personal learning dashboard for organizing a study roadmap, tracking progress, and keeping practical projects moving forward.

The app is currently a frontend-first project. Your progress is saved in your browser, so you can use the tracker without creating an account or connecting to a backend.

## Features

- **Overview** — see your overall learning progress and module-level progress at a glance.
- **Tech Stack** — browse the technologies in the learning plan and open their documentation.
- **Roadmap** — explore the learning modules, topic groups, and practical checkpoints.
- **Projects** — track progress through project feature checklists.
- **Topic Tracker** — search topics, filter completed or incomplete items, and mark topics as you finish them.
- **Progress persistence** — automatically save topic and project progress in browser `localStorage`.
- **Backup and restore** — export your progress as a JSON file and import it later.
- **Responsive layout** — use the dashboard on desktop and smaller screens.

## Tech Stack

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- HTML and CSS

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (which includes npm)

### Install dependencies

Clone the repository and move into the project directory:

```bash
git clone https://github.com/nasir-ir/roadmap-progress-tracker.git
cd roadmap-progress-tracker
npm install
```

### Start the development server

```bash
npm run dev
```

Vite will print a local URL in the terminal. Open that URL in your browser to use the app.

### Create a production build

```bash
npm run build
```

### Preview the production build locally

```bash
npm run preview
```

## Project Structure

The frontend lives in the `client/` workspace.

```text
roadmap-progress-tracker/
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── src/
│       ├── components/
│       │   ├── common/
│       │   └── layout/
│       ├── data/
│       ├── hooks/
│       ├── pages/
│       ├── utils/
│       ├── App.tsx
│       ├── main.tsx
│       └── styles.css
├── package.json
└── README.md
```

- `pages/` contains the main dashboard views.
- `components/` contains reusable interface and layout components.
- `data/` contains the roadmap and technology content.
- `hooks/` contains shared React state and progress logic.
- `utils/` contains browser storage helpers.

## Data and Privacy

Progress is currently stored locally in your browser using `localStorage`. It is not uploaded to a server or synchronized between devices. The app does not currently include user accounts or cloud sync.

If you clear the browser's site data, your saved progress may be lost. Use **Export backup** in the app to download a JSON backup, and **Import backup** to restore it.

The existing storage key is retained from the earlier version of the project to preserve progress already saved in the same browser.

## Current Status

This is an actively developed project. The current focus is building a flexible, maintainable roadmap tracker before adding backend services, accounts, cloud synchronization, and AI-assisted roadmap creation.
