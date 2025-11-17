import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()

export function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1] // ambil "Bearer <token>"

  if (!token) return res.status(401).json({ error: 'Token tidak ditemukan' })

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token tidak valid' })
    req.user = user // simpan info user di req
    next()
  })
}