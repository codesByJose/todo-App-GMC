import React, { useState } from 'react'

const TodoForm = ({ tasks, setTasks }) => {
  const [inputValue, setInputValue] = useState('')
  const [error, setError] = useState('')   // ✅ error state

  const handleSubmit = (e) => {
    e.preventDefault()

    if (inputValue.trim() !== '') {

      const newTask = {
        id: Date.now(),
        name: inputValue.trim()
      }

      setTasks([...tasks, newTask])
      setInputValue('')
      setError('') // ✅ clear error if valid

    } else {
      setError('Task cannot be empty') // ✅ set error

      setTimeout(() => {
        setError('')
      }, 3000)
    }
  }

  return (
    <div style={{ marginBottom: "20px" }}>
      <form onSubmit={handleSubmit}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center",  marginBottom: "10px" }}>
          <input
        style={{width:"50%", padding:" 8px", marginRight:"6px"}}
          type="text"
          placeholder="Enter task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        {/* ✅ Show error only if it exists */}
        {error && (
          <p style={{ color: "red", margin: "5px 0" }}>
            {error}
          </p>
        )}
      </div>

    
          <button type="submit"  style={{width:"100px", padding:" 8px", outline:"none", background:"green",borderRadius:"4px", border:"none", color:"white"}}>Add Task</button>
        
      </form>
    </div>
  )
}

export default TodoForm