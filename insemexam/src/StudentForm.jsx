import React, { useState } from 'react'

function StudentForm() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    className: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Submitted Data:
Name: ${formData.name}
Age: ${formData.age}
Class: ${formData.className}`)
  }

  return (
    <div style={{ marginTop: '30px' }}>
      <h2>Student Form</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ margin: '10px' }}>
          <label>Name: </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div style={{ margin: '10px' }}>
          <label>Age: </label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>

        <div style={{ margin: '10px' }}>
          <label>Class: </label>
          <input
            type="text"
            name="className"
            value={formData.className}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default StudentForm
