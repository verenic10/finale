import React from 'react'

export default function FilterBar({ q, setQ, category, setCategory, showDone, setShowDone }){
  return (
    <div className="card filters" style={{alignItems:'center'}}>
      <input className="input" placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)} />
      <input className="input" placeholder="Category..." value={category} onChange={e=>setCategory(e.target.value)} />
      <label style={{display:'flex', alignItems:'center', gap:8}}>
        <input type="checkbox" checked={showDone} onChange={e=>setShowDone(e.target.checked)} /> Show done
      </label>
    </div>
  )
}
