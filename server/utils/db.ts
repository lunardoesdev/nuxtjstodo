import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const Database = require('better-sqlite3') as typeof import('better-sqlite3')

type TodoRow = {
  id: string
  text: string
  done: number
  created_at: string
}

type Todo = {
  id: string
  text: string
  done: boolean
  createdAt: string
}

let db: import('better-sqlite3').Database | null = null

const getDb = () => {
  if (db) return db
  const dataDir = join(process.cwd(), 'data')
  mkdirSync(dataDir, { recursive: true })
  const dbPath = join(dataDir, 'todos.db')
  db = new Database(dbPath)
  db.exec(`
    CREATE TABLE IF NOT EXISTS todos (
      id TEXT PRIMARY KEY,
      text TEXT NOT NULL,
      done INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    )
  `)
  return db
}

const mapTodo = (row: TodoRow): Todo => ({
  id: row.id,
  text: row.text,
  done: Boolean(row.done),
  createdAt: row.created_at
})

export const listTodos = (): Todo[] => {
  const database = getDb()
  const rows = database
    .prepare('SELECT id, text, done, created_at FROM todos ORDER BY created_at DESC')
    .all() as TodoRow[]
  return rows.map(mapTodo)
}

export const createTodo = (id: string, text: string, createdAt: string): Todo => {
  const database = getDb()
  database
    .prepare('INSERT INTO todos (id, text, done, created_at) VALUES (?, ?, ?, ?)')
    .run(id, text, 0, createdAt)
  return { id, text, done: false, createdAt }
}

export const updateTodo = (id: string, done: boolean): Todo | null => {
  const database = getDb()
  const info = database
    .prepare('UPDATE todos SET done = ? WHERE id = ?')
    .run(done ? 1 : 0, id)
  if (info.changes === 0) return null
  const row = database
    .prepare('SELECT id, text, done, created_at FROM todos WHERE id = ?')
    .get(id) as TodoRow | undefined
  return row ? mapTodo(row) : null
}

export const deleteTodo = (id: string): boolean => {
  const database = getDb()
  const info = database.prepare('DELETE FROM todos WHERE id = ?').run(id)
  return info.changes > 0
}
