import pool from "../database/pool.js";

export async function getCategories(req, res) {
  try {
    const result = await pool.query(
      "SELECT * FROM categories ORDER BY name ASC"
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching categories:", error);

    res.status(500).json({
      error: "Failed to fetch categories",
    });
  }
}