import React, { createContext, useContext, useState, useEffect } from 'react'
import { api } from '../utils/api'
import { v4 as uuid } from 'uuid'

const TasksContext = createContext(null)
const LS_KEY = 'tmpro_fallback_tasks_v1'

export function TasksProvider({ children }){
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  // try to load from API, fallback to localStorage
  useEffect(()=>{
    let mounted = true
    async function load(){
      try{
        const remote = await api.listTasks()
        if (!mounted) return
        setTasks(remote.reverse())
      }catch(e){
        const raw = localStorage.getItem(LS_KEY)
        setTasks(raw ? JSON.parse(raw) : [])
      } finally {
        setLoading(false)
      }
    }
    load()
    return ()=>{ mounted = false }
  },[])

  useEffect(()=>{
    // persist fallback copy to localStorage
    localStorage.setItem(LS_KEY, JSON.stringify(tasks))
  },[tasks])

  // Create / Update / Delete with optimistic fallback
  async function addTask(payload){
    const item = { id: uuid(), ...payload, done: false, createdAt: Date.now() }
    setTasks(prev => [item, ...prev])
    try{
      await api.createTask(item)
    }catch(e){
      // fail silently; already in localStorage fallback
      console.warn('API create failed, persisted locally')
    }
  }

  async function updateTask(id, patch){
    setTasks(prev => prev.map(t => t.id === id ? {...t, ...patch} : t))
    try{
      await api.updateTask(id, patch)
    }catch(e){
      console.warn('API update failed')
    }
  }

  async function deleteTask(id){
    setTasks(prev => prev.filter(t => t.id !== id))
    try{
      await api.deleteTask(id)
    }catch(e){
      console.warn('API delete failed')
    }
  }

  return (
    <TasksContext.Provider value={{ tasks, loading, addTask, updateTask, deleteTask }}>
      {children}
    </TasksContext.Provider>
  )
}

export function useTasks(){
  const ctx = useContext(TasksContext)
  if (!ctx) throw new Error('useTasks must be used inside TasksProvider')
  return ctx
}
