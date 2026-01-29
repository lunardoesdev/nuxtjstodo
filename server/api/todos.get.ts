import { listTodos } from '../utils/db'

export default defineEventHandler(() => {
  return listTodos()
})
