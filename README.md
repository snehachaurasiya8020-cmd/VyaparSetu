# VyaparSetu

VyaparSetu is a full-stack shop credit, stock, and khata management app built with a browser frontend, Node.js REST API, and SQLite database.

## Features

- Manage multiple shops and businesses
- Track customer udhar, payments, and outstanding balances
- Track item prices and low stock
- Filter records by shop and supplier/company
- Switch between English, Hinglish, and Hindi
- Use light or dark mode
- Ask the built-in assistant about dues, stock, and summaries
- Export and import data as JSON
- Persist data to SQLite and keep browser-local fallback storage

## Architecture

- **Frontend:** HTML, CSS, and JavaScript in `index.html`
- **Backend:** Node.js with Express in `server.js`
- **Database:** SQLite in `data/vyaparsetu.sqlite`
- **API:** REST endpoints under `/api`

## Run locally

Install dependencies and start the server:

```bash
npm install
npm start
```

Then visit `http://localhost:3000`.

For automatic backend restart during development:

```bash
npm run dev
```

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check API and database status |
| `GET` | `/api/state` | Get the saved app state |
| `PUT` | `/api/state` | Replace and save the app state |

Example:

```bash
curl http://localhost:3000/api/health
curl http://localhost:3000/api/state
```

The frontend saves changes through `PUT /api/state`. If the API or server is unavailable, the app continues using browser `localStorage` as a fallback.

## Deployment

For the complete frontend, API, and SQLite database, deploy on a Node.js host such as a VPS, Railway, Render, or Fly.io.

Set `PORT` when the hosting provider requires it. The server stores SQLite data in `data/vyaparsetu.sqlite`.

GitHub Pages can still host the static frontend, but it cannot run `server.js` or the SQLite API. Use the Node server for the full-stack version.
