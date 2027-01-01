import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { pool } from '../../config/database.js'
import { env } from '../../config/env.js'
import { authenticate, requireRole } from '../middleware/auth.js'

export const authRoutes = Router()

function signToken(user) {
  if (!env.JWT_SECRET || env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must contain at least 32 characters')
  }
  return jwt.sign(
    { sub: user.id, name: user.name, email: user.email, role: user.role },
    env.JWT_SECRET,
    { expiresIn: '1h', algorithm: 'HS256' }
  )
}

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email, role: user.role }
}

authRoutes.post('/auth/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {}
    if (
      typeof name !== 'string' ||
      !name.trim() ||
      name.trim().length > 100 ||
      typeof email !== 'string' ||
      !/^\S+@\S+\.\S+$/.test(email) ||
      email.length > 254 ||
      typeof password !== 'string' ||
      password.length < 8 ||
      Buffer.byteLength(password) > 72
    ) {
      return res.status(400).json({ error: 'Valid name, email, and password (8-72 bytes) are required.' })
    }

    const normalized = email.trim().toLowerCase()
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [normalized])
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Email already registered.' })
    }

    const passwordHash = await bcrypt.hash(password, 12)
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [name.trim(), normalized, passwordHash, 'user']
    )

    const user = { id: result.insertId, name: name.trim(), email: normalized, role: 'user' }
    return res.status(201).json({ user: publicUser(user), token: signToken(user) })
  } catch (err) {
    return next(err)
  }
})

async function handleLogin(req, res, next, expectedRole) {
  try {
    const { email, password } = req.body || {}
    if (
      typeof email !== 'string' ||
      !/^\S+@\S+\.\S+$/.test(email) ||
      typeof password !== 'string' ||
      !password
    ) {
      return res.status(400).json({ error: 'Valid email and password are required.' })
    }

    const normalized = email.trim().toLowerCase()
    const [rows] = await pool.query(
      'SELECT id, name, email, password_hash, role FROM users WHERE email = ?',
      [normalized]
    )
    const user = rows[0]
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid email or password.' })
    }
    if (user.role !== expectedRole) {
      return res.status(403).json({
        error: expectedRole === 'admin' ? 'Administrator access required.' : 'Use the admin login.'
      })
    }

    return res.json({ user: publicUser(user), token: signToken(user) })
  } catch (err) {
    return next(err)
  }
}

authRoutes.post('/auth/login', (req, res, next) => handleLogin(req, res, next, 'user'))
authRoutes.post('/auth/admin-login', (req, res, next) => handleLogin(req, res, next, 'admin'))

authRoutes.get('/me', authenticate, (req, res) => {
  res.json(req.user)
})

authRoutes.get('/admin', authenticate, requireRole('admin'), (req, res) => {
  res.json({ message: 'Admin access verified', user: req.user })
})
