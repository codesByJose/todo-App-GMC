import React, { useState, useEffect } from 'react'
import TodoList from './components/TodoList'

function App() {

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks")
    return savedTasks ? JSON.parse(savedTasks) : []
  })

  // ✅ Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  return (
    <div>
      <TodoList tasks={tasks} setTasks={setTasks} />
    </div>
  )
}

export default App