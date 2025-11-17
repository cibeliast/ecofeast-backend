import { pool } from '../db/db.js'

export const getPackages = async (req, res) => {
    try {
        const query = `
            SELECT 
                package_id, 
                name, 
                max_price,          
                max_distance,       
                description         -- List fitur yang dipisahkan oleh '##'
            FROM public.packages
            ORDER BY package_id;
        `;
        
        const result = await pool.query(query);

        // Backend hanya mengambil data mentah. Frontend akan memproses kolom 'description'.
        res.json(result.rows); 
        
    } catch (error) {
        console.error("Error saat mengambil daftar paket:", error.message || error);
        res.status(500).json({ error: "Gagal mengambil daftar paket dari database." });
    }
};

export const getPackageDetail = async (req, res) => {
    res.status(501).json({ message: "Endpoint ini belum diimplementasikan." });
};