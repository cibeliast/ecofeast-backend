import { pool } from '../db/db.js'; 
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'my_super_secret_key_ecofeast'; 

export const registerUser = async (req, res) => {
    const { username, email, password } = req.body; 

    try {
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'Semua field utama harus diisi.' });
        }

        const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
        if (existing.rows.length > 0) {
            return res.status(400).json({ error: 'Email sudah terdaftar.' });
        }

        const hashed = await bcrypt.hash(password, 10);

        const query = `
            INSERT INTO users (username, email, password) 
            VALUES ($1, $2, $3);
        `;
        await pool.query(query, [username, email, hashed]);

        res.status(201).json({ message: 'Registrasi berhasil!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Gagal register user.' });
    }
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (result.rows.length === 0) return res.status(400).json({ error: 'Email tidak ditemukan.' });

        const user = result.rows[0];
        
        const valid = await bcrypt.compare(password, user.password); 
        if (!valid) return res.status(400).json({ error: 'Password salah.' });

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1d' } 
        );

        res.json({
            message: 'Login berhasil',
            token,
            user: { id: user.id, email: user.email }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const updateProfile = async (req, res) => {
    const { id } = req.params;
    const { address, phone_number } = req.body;

    if (id !== req.user.id) { 
        return res.status(403).json({ error: 'Tidak boleh ubah profil user lain.' });
    }

    try {
        const result = await pool.query(
            'UPDATE users SET address = $1, phone_number = $2 WHERE id = $3 RETURNING *',
            [address, phone_number, id]
        );

        res.json({ message: 'Profil berhasil diperbarui.', user: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};