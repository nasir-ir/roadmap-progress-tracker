# Project NOVA Tracker

A lightweight, responsive learning dashboard built with vanilla HTML, CSS and JavaScript.

## Run it

Open `index.html` in a modern browser. No build step, backend, package manager or external JavaScript dependency is required. For the most reliable browser behavior, use a local static server such as VS Code Live Server.

## Features

- Overview with automatically calculated progress and module breakdown
- Clickable Tech Stack cards with documentation links that open in a new tab
- Technology brand icons with a small fallback mark if an icon cannot load
- 11-module roadmap with expandable checkpoints
- Four project feature checklists
- Topic-by-topic expandable tracker with search and filters
- Circular completion checkboxes across topic and project checklists
- Separate Java DSA topic tracker
- Automatic saving with browser `localStorage`
- JSON export and import for backups / moving devices
- Responsive sidebar for desktop and mobile

## Storage and privacy

Progress is saved in the browser's localStorage under `project-nova-tracker-v1`. It stays in the same browser profile on the same device. It is not synced to a server. Clearing browser site data can erase it, so use **Export backup** periodically. Use **Import backup** to restore a JSON backup.

## Customize

The learning modules, topics, project features and technology stack are defined near the top of `app.js`. The `techResources` object maps each technology to its documentation page and icon name. Update those entries if you want to change a destination or add a technology. Layout, colors, responsive behavior and checkbox styling live in `styles.css`.

## External resources

Documentation links and technology icons require an internet connection. The dashboard's learning progress and core interface work locally; if an icon provider is unavailable, a fallback mark is shown.
