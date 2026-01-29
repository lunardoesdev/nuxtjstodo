import { getRouterParam } from 'h3'
import { deleteTodo } from '../../utils/db'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Todo id is required' })
  }
  const deleted = deleteTodo(id)
  if (!deleted) {
    throw createError({ statusCode: 404, statusMessage: 'Todo not found' })
  }
  return { ok: true }
})
