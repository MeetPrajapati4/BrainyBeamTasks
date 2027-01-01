import jwt from 'jsonwebtoken'
import { env } from '../../config/env.js'

export function authenticate(req, res, next) {
  const header = req.headers.authorization || ''
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required.' })
  }
  if (!env.JWT_SECRET || env.JWT_SECRET.length < 32) {
    return res.status(500).json({ error: 'JWT_SECRET is not configured.' })
  }
  try {
    const payload = jwt.verify(header.slice(7), env.JWT_SECRET, { algorithms: ['HS256'] })
    req.user = {
      id: payload.sub,
      name: payload.name,
      email: payload.email,
      role: payload.role
    }
    return next()
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token.' })
  }
}

export function requireRole(role) {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ error: 'Insufficient permissions.' })
    }
    return next()
  }
}
