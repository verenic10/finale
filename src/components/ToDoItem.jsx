import React from 'react'
import { format } from 'date-fns'

export default function ToDoItem({ task, onToggle, onEdit, onDelete }){
  return (
    <div className="card" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
      <div>
        <div className="task-title" style={{textDecoration: task.done ? 'line-through' : 'none'}}>{task.title}</div>
        <div className="task-meta">{task.category || '—'} • {task.deadline ? format(new Date(task.deadline), 'yyyy-MM-dd') : 'no deadline'}</div>
      </div>
      <div style={{display:'flex', gap:8}}>
        <button className="btn" onClick={()=>onToggle(task.id)}>{task.done ? 'Undo' : 'Done'}</button>
        <button className="btn" onClick={()=>onEdit(task.id)}>Edit</button>
        <button className="btn" onClick={()=>onDelete(task.id)} style={{borderColor:'rgba(255,0,0,0.2)', color:'var(--danger)'}}>Del</button>
      </div>
    </div>
  )
}
