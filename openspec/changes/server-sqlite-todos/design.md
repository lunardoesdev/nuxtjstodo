## Context

The current todo app stores items in browser localStorage. This change replaces that with server-side persistence using SQLite via `better-sqlite3`, adding API routes to manage todos and updating the UI to fetch from the server. The app remains a single-page Nuxt UI with no external backend service.

## Goals / Non-Goals

**Goals:**
- Persist todos on the server in a local SQLite database file.
- Provide CRUD endpoints for listing, creating, toggling, and deleting todos.
- Update the UI to load from and write to the server API.
- Ensure the database file is not committed to git.

**Non-Goals:**
- Multi-user auth or per-user data segregation.
- Real-time sync or websockets.
- Advanced migrations or external database hosting.

## Decisions

- **SQLite via better-sqlite3**: Use a fast, synchronous SQLite driver suitable for local server persistence.
  - *Alternatives considered:* `sqlite3` (async callbacks) or `@libsql/client` (remote). Rejected for simplicity and local-only requirement.
- **Nuxt server routes**: Implement `/api/todos` endpoints under `server/api` to handle CRUD.
  - *Alternatives considered:* External Express server. Rejected to keep Nuxt-first architecture.
- **Single file DB under project root**: Use `./data/todos.db` to keep structure simple and easy to ignore in git.
  - *Alternatives considered:* In-memory DB. Rejected because persistence is required.

## Risks / Trade-offs

- **SQLite file path in production** → Mitigation: Default to `data/` within project and document it for deployment.
- **Synchronous DB access** → Mitigation: Limit operations to small table actions and keep routes simple.
- **Server API failures** → Mitigation: Show minimal error handling and keep UI optimistic updates optional.

## Migration Plan

- Add dependency and create database initialization helper.
- Implement CRUD API routes and table schema.
- Update UI to fetch and mutate via API.
- Remove localStorage persistence.
- Add `data/` (or db file) to `.gitignore`.
- Rollback by reverting API/routes and restoring localStorage logic.

## Open Questions

- Should the API include a bulk delete or clear-completed endpoint?
- Do we want optimistic UI updates or wait for server responses?
