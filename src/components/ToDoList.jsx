import React from 'react'
import ToDoItem from './ToDoItem'

export default function ToDoList({ tasks, onToggle, onEdit, onDelete }){
  if (!tasks.length) return <div className="empty card">No tasks found</div>
  return (
    <div style={{display:'grid', gap:10}}>
      {tasks.map(t=> <ToDoItem key={t.id} task={t} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />)}
    </div>
  )
}
