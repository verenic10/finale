import React from 'react'
import { useParams } from 'react-router-dom'
import { useTasks } from '../context/TasksContext'
import ToDoForm from '../components/ToDoForm'

export default function AddEditTask(){
  const { id } = useParams()
  const { tasks, addTask, updateTask } = useTasks()
  const existing = tasks.find(t=>t.id===id) || null

  async function handle(payload){
    if (existing) await updateTask(existing.id, payload)
    else await addTask(payload)
  }

  return (
    <div>
      <h2>{existing ? 'Edit Task' : 'New Task'}</h2>
      <ToDoForm initial={existing || {}} onSubmit={handle} />
    </div>
  )
}
