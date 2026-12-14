import express from "express";
import pool from "../database/pool.js";

const router = express.Router();

// GET all posts with filtering and sorting
router.get("/", async (req, res) => {
  try {
    const {
      category_id,
      search,
      sort = "newest",
    } = req.query;

    const values = [];
    const conditions = [];

    // Filter by category
    if (category_id !== undefined) {
      const categoryId = Number(category_id);

      if (
        typeof category_id !== "string" ||
        !/^\d+$/.test(category_id) ||
        !Number.isSafeInteger(categoryId) ||
        categoryId < 1 ||
        categoryId > 2147483647
      ) {
        return res.status(400).json({
          error: "Invalid category ID",
        });
      }

      values.push(categoryId);
      conditions.push(
        `p.category_id = $${values.length}`
      );
    }

    // Search post titles and content
    if (search !== undefined) {
      if (typeof search !== "string") {
        return res.status(400).json({
          error: "Invalid search value",
        });
      }

      if (search.trim()) {
        values.push(`%${search.trim()}%`);

        conditions.push(
          `(p.title ILIKE $${values.length}
          OR p.content ILIKE $${values.length})`
        );
      }
    }

    // Allowed sorting options
    const sortOptions = {
      newest: "p.created_at DESC, p.id DESC",
      oldest: "p.created_at ASC, p.id ASC",
      most_commented:
        "comment_count DESC, p.created_at DESC, p.id DESC",
    };

    if (
      typeof sort !== "string" ||
      !Object.hasOwn(sortOptions, sort)
    ) {
      return res.status(400).json({
        error: "Invalid sort option",
      });
    }

    const orderBy = sortOptions[sort];

    // Base SQL query
    let query = `
      SELECT
        p.id,
        p.title,
        p.content,
        p.author_name,
        p.category_id,
        p.created_at,
        p.updated_at,
        c.name AS category_name,
        COUNT(cm.id)::int AS comment_count
      FROM posts p
      JOIN categories c
        ON p.category_id = c.id
      LEFT JOIN comments cm
        ON p.id = cm.post_id
    `;

    // Apply filters when provided
    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(" AND ")}`;
    }

    // Group posts and apply sorting
    query += `
      GROUP BY p.id, c.name
      ORDER BY ${orderBy}
    `;

    const result = await pool.query(query, values);

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching posts:", error);

    res.status(500).json({
      error: "Failed to fetch posts",
    });
  }
});

export default router;