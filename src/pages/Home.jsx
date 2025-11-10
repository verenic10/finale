import React, { useState, useMemo } from 'react'
import { useTasks } from '../context/TasksContext'
import FilterBar from '../components/FilterBar'
import ToDoList from '../components/ToDoList'
import { useNavigate } from 'react-router-dom'

export default function Home(){
  const { tasks, loading, updateTask, deleteTask } = useTasks()
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')
  const [showDone, setShowDone] = useState(true)
  const nav = useNavigate()

  const filtered = useMemo(()=>{
    return tasks.filter(t => {
      if (!showDone && t.done) return false
      if (q && !(`${t.title} ${t.description}`.toLowerCase().includes(q.toLowerCase()))) return false
      if (category && t.category.toLowerCase() !== category.toLowerCase()) return false
      return true
    })
  }, [tasks, q, category, showDone])

  function toggle(id){
    const t = tasks.find(x=>x.id===id)
    if (!t) return
    updateTask(id, { done: !t.done })
  }

  function edit(id){ nav(`/edit/${id}`) }

  return (
    <div className="layout">
      <section>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
          <h2>Tasks</h2>
          <div className="kv">{tasks.length} total</div>
        </div>
        <FilterBar q={q} setQ={setQ} category={category} setCategory={setCategory} showDone={showDone} setShowDone={setShowDone} />
        <div style={{marginTop:12}}>
          {loading ? <div className="card">Loading...</div> : <ToDoList tasks={filtered} onToggle={toggle} onEdit={edit} onDelete={deleteTask} />}
        </div>
      </section>
      <aside>
        <div className="card">
          <h3>Quick actions</h3>
          <div style={{display:'flex', flexDirection:'column', gap:8, marginTop:8}}>
            <button className="btn" onClick={()=>nav('/add')}>New task</button>
          </div>
        </div>
        <div className="card" style={{marginTop:12}}>
          <h4>About</h4>
          <p className="kv">Dark theme • Mock API • Local fallback</p>
        </div>
      </aside>
    </div>
  )
}
