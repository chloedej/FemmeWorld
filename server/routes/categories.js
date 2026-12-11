import { pool } from '../db/pool.js';
export async function getCategories(req, res) {  try {    const result = await pool.query(      'SELECT * FROM categories ORDER BY name ASC'    );    res.json(result.rows);  } catch (err) {    res.status(500).json({ error: 'Failed to fetch categories' });  }}
