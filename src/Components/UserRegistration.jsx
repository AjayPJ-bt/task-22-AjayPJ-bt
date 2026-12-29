import React from 'react'
import { useState } from 'react'

function UserRegistration() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  return (
    <div>
 <label>
        Name:{' '}
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <br />
      <br />
      <label>
        Email:{' '}
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>

      <h2>Entered Values</h2>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
    </div>
  )
}

export default UserRegistration
