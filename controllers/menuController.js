import { pool } from '../db/db.js';

export const getAllMenus = async (req, res) => {
    const { vendor_id, sort } = req.query;
    
    let query = `
        SELECT 
            m.id AS menu_id, 
            m.name AS menu_name, 
            m.description AS menu_description,
            m.price AS menu_price,
            v.id AS vendor_id,
            v.name AS vendor_name, 
            v.rating AS vendor_rating,
            n.calories, 
            n.protein, 
            n.is_diet_friendly
        FROM public.menus m
        JOIN public.vendors v ON m.vendor_id = v.id
        LEFT JOIN public.nutrient_data n ON m.id = n.menu_id
        WHERE 1 = 1
    `;

    const queryParams = [];
    let paramIndex = 1;

    if (vendor_id) {
        query += ` AND m.vendor_id = $${paramIndex}`;
        queryParams.push(vendor_id);
        paramIndex++;
    }

    // if (category) { 
    // query += `AND m.category = $${paramIndex}`; 
    // queryParams.push(category); 
    // paramIndex++; 
    // }

    query += ` ORDER BY `;
    switch (sort) {
        case 'menu_name_asc':
            query += ` m.name ASC`;
            break;
        case 'calories_asc':
            query += ` n.calories ASC`;
            break;
        case 'calories_desc':
            query += ` n.calories DESC`;
            break;
        case 'vendor_name_asc':
            query += ` v.name ASC`;
            break;
        default:
            query += ` v.name ASC, m.name ASC`; 
    }

    try {
        const result = await pool.query(query, queryParams);

        if (result.rows.length === 0 && vendor_id) {
            return res.status(200).json({
                message: "Tidak ada menu yang cocok dengan kriteria ini."
            });
        }

        res.json(result.rows);
    } catch (error) {
        console.error("Error fetching menu marketplace:", error.message);
        res.status(500).json({ error: "Gagal memuat Menu." });
    }
};