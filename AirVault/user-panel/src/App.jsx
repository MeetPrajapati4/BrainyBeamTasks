import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:4000/api'

function Login({ onAuth }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const { data } = await axios.post(`${API_URL}/auth/login`, { email, password })
      onAuth(data)
    } catch (err) {
      setError(err.response?.data?.error || 'Sign-in failed.')
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '48px auto', fontFamily: 'sans-serif' }}>
      <h2>User Sign In</h2>
      {error && <p style={{ color: '#b91c1c' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ width: '100%', padding: 8 }} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required style={{ width: '100%', padding: 8 }} />
        </div>
        <button type="submit" style={{ padding: '8px 16px' }}>Sign In</button>
      </form>
      <p><Link to="/register">Create an account</Link></p>
    </div>
  )
}

function Register({ onAuth }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const { data } = await axios.post(`${API_URL}/auth/register`, { name, email, password })
      onAuth(data)
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed.')
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '48px auto', fontFamily: 'sans-serif' }}>
      <h2>Create Account</h2>
      {error && <p style={{ color: '#b91c1c' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="name">Name</label>
          <input id="name" type="text" value={name} onChange={e => setName(e.target.value)} required style={{ width: '100%', padding: 8 }} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ width: '100%', padding: 8 }} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} style={{ width: '100%', padding: 8 }} />
        </div>
        <button type="submit" style={{ padding: '8px 16px' }}>Register</button>
      </form>
      <p><Link to="/login">Already have an account?</Link></p>
    </div>
  )
}

function Dashboard({ session, onLogout }) {
  if (!session) return <Navigate to="/login" replace />
  return (
    <div style={{ maxWidth: 640, margin: '48px auto', fontFamily: 'sans-serif' }}>
      <h2>User Dashboard</h2>
      <p>Signed in as {session.user.name} ({session.user.email})</p>
      <button onClick={onLogout} style={{ padding: '8px 16px' }}>Sign Out</button>
    </div>
  )
}

export default function App() {
  const [session, setSession] = useState(null)

  return (
    <Router>
      <Routes>
        <Route path="/login" element={session ? <Navigate to="/dashboard" replace /> : <Login onAuth={setSession} />} />
        <Route path="/register" element={session ? <Navigate to="/dashboard" replace /> : <Register onAuth={setSession} />} />
        <Route path="/dashboard" element={<Dashboard session={session} onLogout={() => setSession(null)} />} />
        <Route path="*" element={<Navigate to={session ? '/dashboard' : '/login'} replace />} />
      </Routes>
    </Router>
  )
}
