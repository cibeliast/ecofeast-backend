// backend/server.js
import express from 'express'
import dotenv from 'dotenv'
import { pool } from './db/db.js'
import authRoutes from './routes/authRoutes.js'
import publicRoutes from './routes/publicRoutes.js';

dotenv.config()

const app = express()
app.use(express.json())

app.get('/', (req, res) => {
  res.send('EcoFeast backend connected directly to Supabase PostgreSQL 🚀')
})

// Endpoint user
app.use('/auth', authRoutes)

app.use('/', publicRoutes);

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))