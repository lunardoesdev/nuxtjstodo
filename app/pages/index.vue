<template>
  <div class="relative overflow-hidden">
    <div class="pointer-events-none absolute inset-0">
      <div
        class="absolute -left-10 top-16 h-40 w-40 rounded-full bg-brand-sky/30 blur-3xl animate-floaty"
      ></div>
      <div
        class="absolute right-0 top-10 h-52 w-52 rounded-full bg-brand-lemon/30 blur-3xl animate-floaty"
      ></div>
      <div
        class="absolute bottom-10 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-brand-coral/25 blur-3xl animate-floaty"
      ></div>
    </div>

    <main class="relative mx-auto flex min-h-screen max-w-5xl flex-col px-6 pb-16 pt-16">
      <header class="animate-pop">
        <div class="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-brand-ink shadow-sm">
          <span class="h-2 w-2 rounded-full bg-brand-mint"></span>
          Built with Nuxt + Bun + Tailwind
        </div>
        <h1 class="mt-6 font-display text-4xl leading-tight text-brand-ink sm:text-5xl">
          Color Burst
          <span class="block text-brand-berry">Todo Studio</span>
        </h1>
        <p class="mt-4 max-w-xl text-lg text-slate-600">
          Capture the tiny wins. Check them off in a bright, playful space that keeps focus light and momentum high.
        </p>
      </header>

      <section class="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div class="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-candy backdrop-blur animate-pop">
          <form class="flex flex-col gap-3 sm:flex-row sm:items-center" @submit.prevent="addTodo">
            <label class="sr-only" for="todo-input">New todo</label>
            <input
              id="todo-input"
              v-model="newTodo"
              type="text"
              placeholder="What would feel great to finish?"
              class="w-full flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-brand-sky focus:ring-4 focus:ring-brand-sky/20"
              @keydown.enter.prevent="addTodo"
            />
            <button
              type="submit"
              class="rounded-2xl bg-brand-berry px-5 py-3 text-base font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-brand-coral focus:outline-none focus:ring-4 focus:ring-brand-berry/30"
              aria-label="Add todo"
            >
              Add task
            </button>
          </form>

          <div class="mt-6 space-y-3">
            <p
              v-if="errorMessage"
              class="rounded-2xl border border-dashed border-brand-coral/50 bg-brand-coral/10 px-4 py-6 text-center text-sm text-slate-700"
            >
              {{ errorMessage }}
            </p>

            <p
              v-else-if="!todos.length"
              class="rounded-2xl border border-dashed border-brand-sky/50 bg-brand-sky/10 px-4 py-6 text-center text-sm text-slate-600"
            >
              No todos yet. Start with something small and sparkly ✨
            </p>

            <div
              v-for="todo in todos"
              :key="todo.id"
              class="group flex items-center gap-4 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-candy"
            >
              <button
                class="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-brand-mint shadow-sm transition group-hover:border-brand-mint/40 focus:outline-none focus:ring-4 focus:ring-brand-mint/20"
                :aria-label="todo.done ? 'Mark todo as active' : 'Mark todo as complete'"
                @click="toggleTodo(todo.id)"
              >
                <span v-if="todo.done" class="text-xl">✓</span>
                <span v-else class="text-xl">○</span>
              </button>
              <div class="flex-1">
                <p
                  class="text-base font-medium"
                  :class="todo.done ? 'text-slate-400 line-through' : 'text-slate-800'"
                >
                  {{ todo.text }}
                </p>
                <p class="text-xs text-slate-400">
                  {{ formatDate(todo.createdAt) }}
                </p>
              </div>
              <button
                class="rounded-xl border border-transparent px-3 py-2 text-sm font-semibold text-brand-coral transition hover:border-brand-coral/30 hover:bg-brand-coral/10 focus:outline-none focus:ring-4 focus:ring-brand-coral/20"
                aria-label="Delete todo"
                @click="removeTodo(todo.id)"
              >
                Delete
              </button>
            </div>
          </div>
        </div>

        <aside class="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-candy backdrop-blur animate-pop">
          <h2 class="font-display text-2xl text-brand-ink">Spark Board</h2>
          <p class="mt-3 text-sm text-slate-600">
            A quick pulse check for your day. Keep the list short, keep the momentum big.
          </p>
          <div class="mt-6 grid gap-4">
            <div class="rounded-2xl bg-brand-lemon/20 p-4">
              <p class="text-sm font-semibold text-brand-ink">Active tasks</p>
              <p class="mt-2 text-3xl font-display text-brand-berry">{{ activeCount }}</p>
            </div>
            <div class="rounded-2xl bg-brand-mint/20 p-4">
              <p class="text-sm font-semibold text-brand-ink">Completed</p>
              <p class="mt-2 text-3xl font-display text-brand-ink">{{ completedCount }}</p>
            </div>
            <div class="rounded-2xl bg-brand-sky/20 p-4">
              <p class="text-sm font-semibold text-brand-ink">Total</p>
              <p class="mt-2 text-3xl font-display text-brand-ink">{{ todos.length }}</p>
            </div>
          </div>
          <div class="mt-6 rounded-2xl border border-dashed border-brand-berry/40 bg-brand-berry/10 p-4 text-sm text-slate-600">
            Tip: Short phrases work best. Try “Email Sam” or “Walk 10 minutes”.
          </div>
        </aside>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

type TodoItem = {
  id: string
  text: string
  done: boolean
  createdAt: string
}

const todos = ref<TodoItem[]>([])
const newTodo = ref('')
const errorMessage = ref<string | null>(null)
const saving = ref(false)

const { data, error } = await useFetch<TodoItem[]>('/api/todos', {
  default: () => []
})

const addTodo = async () => {
  const text = newTodo.value.trim()
  if (!text) return
  const tempId = `temp-${Date.now()}-${Math.random().toString(16).slice(2)}`
  const tempTodo: TodoItem = {
    id: tempId,
    text,
    done: false,
    createdAt: new Date().toISOString()
  }
  todos.value.unshift(tempTodo)
  newTodo.value = ''
  saving.value = true
  errorMessage.value = null
  try {
    const created = await $fetch<TodoItem>('/api/todos', {
      method: 'POST',
      body: { text }
    })
    const index = todos.value.findIndex((todo) => todo.id === tempId)
    if (index !== -1) {
      todos.value[index] = created
    } else {
      todos.value.unshift(created)
    }
  } catch {
    todos.value = todos.value.filter((todo) => todo.id !== tempId)
    errorMessage.value = 'Failed to add todo. Please try again.'
  } finally {
    saving.value = false
  }
}

const toggleTodo = async (id: string) => {
  const target = todos.value.find((todo) => todo.id === id)
  if (!target) return
  const previous = target.done
  target.done = !target.done
  saving.value = true
  errorMessage.value = null
  try {
    const updated = await $fetch<TodoItem>(`/api/todos/${id}`, {
      method: 'PATCH',
      body: { done: target.done }
    })
    const index = todos.value.findIndex((todo) => todo.id === id)
    if (index !== -1) todos.value[index] = updated
  } catch {
    target.done = previous
    errorMessage.value = 'Failed to update todo.'
  } finally {
    saving.value = false
  }
}

const removeTodo = async (id: string) => {
  const index = todos.value.findIndex((todo) => todo.id === id)
  if (index === -1) return
  const [removed] = todos.value.splice(index, 1)
  saving.value = true
  errorMessage.value = null
  try {
    await $fetch(`/api/todos/${id}`, { method: 'DELETE' })
  } catch {
    if (removed) {
      todos.value.splice(index, 0, removed)
    }
    errorMessage.value = 'Failed to delete todo.'
  } finally {
    saving.value = false
  }
}

const activeCount = computed(() => todos.value.filter((todo) => !todo.done).length)
const completedCount = computed(() => todos.value.filter((todo) => todo.done).length)

const formatDate = (iso: string) => {
  const date = new Date(iso)
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

watch(
  data,
  (value) => {
    todos.value = value ?? []
    if (value) errorMessage.value = null
  },
  { immediate: true }
)

watch(error, (value) => {
  if (value) {
    errorMessage.value = 'Unable to load todos from the server.'
  }
})

</script>
