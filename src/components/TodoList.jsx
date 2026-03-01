import React from 'react'
import TodoItems from './TodoItems'
import { useState } from 'react'


const TodoList = ({ tasks, setTasks }) => {
  
  


  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "5px" }}>
      <h1 style={{textAlign:"center"}}>My Todo List</h1>
      <TodoItems tasks={tasks} setTasks={setTasks}/>
    </div>
  )
}

export default TodoList