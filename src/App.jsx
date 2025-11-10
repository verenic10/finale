import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import AddEditTask from './pages/AddEditTask'
import About from './pages/About'
import Header from './components/Header'

export default function App(){
  return (
    <div className="app-root">
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddEditTask />} />
          <Route path="/edit/:id" element={<AddEditTask />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  )
}
