import { useEffect, useMemo, useState } from 'react'

const FILTERS = {
  all: (todos) => todos,
  active: (todos) => todos.filter((todo) => !todo.completed),
  completed: (todos) => todos.filter((todo) => todo.completed),
}

const STORAGE_KEY = 'todos'

function loadTodos() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

function App() {
  const [todos, setTodos] = useState(loadTodos)
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const visibleTodos = useMemo(() => FILTERS[filter](todos), [todos, filter])
  const activeCount = todos.filter((todo) => !todo.completed).length
  const completedCount = todos.length - activeCount

  function addTodo(event) {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return

    setTodos((current) => [
      ...current,
      { id: crypto.randomUUID(), text: trimmed, completed: false },
    ])
    setText('')
  }

  function toggleTodo(id) {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function deleteTodo(id) {
    setTodos((current) => current.filter((todo) => todo.id !== id))
  }

  function clearCompleted() {
    setTodos((current) => current.filter((todo) => !todo.completed))
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-12 text-slate-800">
      <div className="mx-auto w-full max-w-lg">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            Todo<span className="text-indigo-600">.</span>
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            A small list for a productive day.
          </p>
        </header>

        <form
          onSubmit={addTodo}
          className="mb-6 flex gap-2 rounded-xl bg-white p-2 shadow-sm ring-1 ring-slate-200"
        >
          <input
            type="text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="What needs to be done?"
            aria-label="New todo"
            className="flex-1 rounded-lg px-3 py-2 text-sm outline-none placeholder:text-slate-400"
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
          >
            Add
          </button>
        </form>

        <div className="mb-4 flex items-center justify-between">
          <div className="flex gap-1 rounded-lg bg-white p-1 shadow-sm ring-1 ring-slate-200">
            {Object.keys(FILTERS).map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setFilter(name)}
                className={`rounded-md px-3 py-1 text-xs font-medium capitalize transition ${
                  filter === name
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-500">
            {activeCount} {activeCount === 1 ? 'item' : 'items'} left
          </span>
        </div>

        <ul className="space-y-2">
          {visibleTodos.map((todo) => (
            <li
              key={todo.id}
              className="group flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                aria-label={`Mark "${todo.text}" as ${
                  todo.completed ? 'active' : 'completed'
                }`}
                className="h-4 w-4 accent-indigo-600"
              />
              <span
                className={`flex-1 text-sm ${
                  todo.completed
                    ? 'text-slate-400 line-through'
                    : 'text-slate-700'
                }`}
              >
                {todo.text}
              </span>
              <button
                type="button"
                onClick={() => deleteTodo(todo.id)}
                aria-label={`Delete "${todo.text}"`}
                className="text-xs font-medium text-slate-400 opacity-0 transition group-hover:opacity-100 hover:text-red-500"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {visibleTodos.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-300 py-10 text-center text-sm text-slate-400">
            {todos.length === 0
              ? 'Nothing here yet. Add your first todo above.'
              : `No ${filter} todos.`}
          </p>
        )}

        {completedCount > 0 && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={clearCompleted}
              className="text-xs font-medium text-slate-400 transition hover:text-red-500"
            >
              Clear completed ({completedCount})
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App