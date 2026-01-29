import { randomUUID } from 'node:crypto'
import { createTodo } from '../utils/db'

type Body = {
  text?: string
}

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) as Body
  const text = body.text?.trim()
  if (!text) {
    throw createError({ statusCode: 400, statusMessage: 'Todo text is required' })
  }
  const id = randomUUID()
  const createdAt = new Date().toISOString()
  return createTodo(id, text, createdAt)
})
