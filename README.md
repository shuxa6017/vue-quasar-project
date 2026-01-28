# Quasar CRUD Example

Vue 3 + Quasar + Pinia CRUD app with LocalStorage persistence and a clean, scalable structure.

## Tech Stack

- Vue 3 (Composition API, TypeScript)
- Quasar 2 (via Vite)
- Vue Router 4
- Pinia

## Project Structure

- `src/main.ts` – App bootstrap (Vue, Quasar, Pinia, Router)
- `src/router/` – Router setup and route definitions
- `src/layouts/MainLayout.vue` – Shell layout (header, drawer, page container)
- `src/pages/` – Route-level pages (Dashboard, Items list, Create, Edit, 404)
- `src/components/ItemForm.vue` – Reusable item form with validation
- `src/stores/items.ts` – Pinia store with CRUD logic and LocalStorage sync

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL printed in the terminal (default `http://localhost:5173`).

You can also use **Yarn** instead of npm:

```bash
yarn
yarn dev
```

## Features

- Full CRUD (Create, Read, Update, Delete) on items
- LocalStorage persistence
- QTable with pagination and empty/loading states
- QForm/QInput-based forms with validation
- QDialog confirmation before delete
- QNotify success/error feedback


