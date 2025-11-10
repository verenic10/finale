import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ToDoForm({ initial = {}, onSubmit }){
  const [title, setTitle] = useState(initial.title || '')
  const [description, setDescription] = useState(initial.description || '')
  const [category, setCategory] = useState(initial.category || '')
  const [deadline, setDeadline] = useState(initial.deadline ? initial.deadline.slice(0,10) : '')
  const [errors, setErrors] = useState({})
  const nav = useNavigate()

  useEffect(()=> setErrors({}), [title, description])

  function handle(e){
    e.preventDefault()
    const errs = {}
    if (!title.trim()) errs.title = 'Title is required'
    if (Object.keys(errs).length){ setErrors(errs); return }
    onSubmit({ title: title.trim(), description, category, deadline: deadline ? new Date(deadline).toISOString() : null })
    nav('/')
  }

  return (
    <form className="card" onSubmit={handle}>
      <div className="form-row">
        <label className="kv">Title</label>
        <input className="input" value={title} onChange={e=>setTitle(e.target.value)} />
        {errors.title && <div style={{color:'var(--danger)'}}>{errors.title}</div>}
      </div>
      <div className="form-row">
        <label className="kv">Description</label>
        <textarea className="textarea" value={description} onChange={e=>setDescription(e.target.value)} />
      </div>
      <div className="form-row" style={{display:'flex', gap:8}}>
        <div style={{flex:1}}>
          <label className="kv">Category</label>
          <input className="input" value={category} onChange={e=>setCategory(e.target.value)} />
        </div>
        <div style={{flex:1}}>
          <label className="kv">Deadline</label>
          <input type="date" className="input" value={deadline} onChange={e=>setDeadline(e.target.value)} />
        </div>
      </div>
      <div style={{display:'flex', gap:8}}>
        <button className="btn" type="submit">Save</button>
        <button className="btn" type="button" onClick={()=>nav('/')}>Cancel</button>
      </div>
    </form>
  )
}
