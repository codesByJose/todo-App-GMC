import React, { useState } from 'react'
import TodoForm from './TodoForm'

const TodoItems = ({ tasks, setTasks }) => {
  const [editingId, setEditingId] = useState(null)
  const [editedName, setEditedName] = useState('')

  const handleDelete = (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this task?")

  if (confirmDelete) {
    const filteredTasks = tasks.filter(task => task.id !== id)
    setTasks(filteredTasks)
  }
}

  const handleEditClick = (task) => {
    setEditingId(task.id)
    setEditedName(task.name)
  }

  const handleUpdate = (id) => {
    if (!editedName.trim()) return

    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, name: editedName } : task
    )

    setTasks(updatedTasks)
    setEditingId(null)
    setEditedName('')
  }

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "5px" }}>
      <TodoForm tasks={tasks} setTasks={setTasks} />

      <ul style={{listStyle:"none"}}>
        {tasks.map(task => (
          <li  key={task.id} style={{ marginBottom: "10px", display: "flex", alignItems: "center", fontSize: "18px"  }}>

            {editingId === task.id ? (
              <>
                <input
                  style={{width:"50%", padding:" 8px", marginRight:"6px", border:"1px solid #ccc", borderRadius:"4px", outline:"none"}}

                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                />
                <button onClick={() => handleUpdate(task.id)} style={{width:"70px", marginLeft:"6px", padding:" 8px", outline:"none", background:"green",borderRadius:"4px", border:"none", color:"white"}}>
                  Save
                </button>
              </>
            ) : (
              <>
                <span style={{marginRight:"10px", fontSize:"22px"}}>{task.name}</span>

                <button
                  onClick={() => handleEditClick(task)}
                  style={{width:"70px", marginLeft:"6px", padding:" 8px", outline:"none", background:"green",borderRadius:"4px", border:"none", color:"white"}}
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(task.id)}
                  style={{width:"70px", marginLeft:"6px", padding:" 8px", outline:"none", background:"green",borderRadius:"4px", border:"none", color:"white"}}
                >
                  Delete
                </button>
              </>
            )}

          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoItems