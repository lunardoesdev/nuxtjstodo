import { getRouterParam } from 'h3'
import { updateTodo } from '../../utils/db'

type Body = {
  done?: boolean
}

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Todo id is required' })
  }
  const body = (await readBody(event)) as Body
  if (typeof body.done !== 'boolean') {
    throw createError({ statusCode: 400, statusMessage: 'Todo done state is required' })
  }
  const updated = updateTodo(id, body.done)
  if (!updated) {
    throw createError({ statusCode: 404, statusMessage: 'Todo not found' })
  }
  return updated
})
