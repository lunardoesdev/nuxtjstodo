## Why

LocalStorage persistence is limited to a single browser and does not survive server-side resets. Moving todos to a server-backed SQLite database provides durable, shared persistence and better aligns with a real-world app flow.

## What Changes

- Replace client localStorage persistence with server-side SQLite persistence.
- Add server endpoints to create, list, update, and delete todos.
- Use `better-sqlite3` for database access.
- Add the SQLite database file to `.gitignore`.

## Capabilities

### New Capabilities
- `todo-db-persistence`: Server-side persistence of todos using SQLite.
- `todo-api`: CRUD API endpoints for managing todos.

### Modified Capabilities
- `todo-app-ui`: Todo data lifecycle now uses server persistence instead of localStorage.

## Impact

- New server routes and database access layer.
- Additional dependency on `better-sqlite3`.
- Update UI data flow to use API calls.
- Repository ignore rules updated to exclude database files.
