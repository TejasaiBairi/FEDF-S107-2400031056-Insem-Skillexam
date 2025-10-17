import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import StudentForm from './StudentForm'

function App() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>React Route-Based Form Page</h1>
      <nav>
        <Link to="/studentform">Go to Student Form</Link>
      </nav>

      <Routes>
        <Route path="/studentform" element={<StudentForm />} />
      </Routes>
    </div>
  )
}

export default App
