import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Header(){
  const nav = useNavigate()
  return (
    <header className="header container">
      <div className="brand">ToDo Manager Pro</div>
      <div style={{display:'flex', gap:8}}>
        <button className="btn" onClick={()=>nav('/')}>Home</button>
        <button className="btn" onClick={()=>nav('/add')}>New</button>
        <Link to="/about" className="btn">About</Link>
      </div>
    </header>
  )
}
