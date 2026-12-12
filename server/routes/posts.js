
import express from "express";
import pool from "../database/pool.js";

const router = express.Router();

// GET /api/posts/:id
// Fetch one post, its category, and its comment count
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Check that the ID is a valid number
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return res.status(400).json({
        error: "Invalid post ID",
      });
    }

    const result = await pool.query(
      `SELECT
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
       WHERE p.id = $1
       GROUP BY p.id, c.id`,
      [id]
    );

    // Check whether the post exists
    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Post not found",
      });
    }

    res.status(200).json(result.rows[0]);

  } catch (error) {
    console.error("Error fetching post:", error);

    res.status(500).json({
      error: "Failed to fetch post",
    });
  }
});

// GET /api/posts/:id/comments
router.get("/:id/comments", async (req, res) => {
  try {
    const { id } = req.params;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return res.status(400).json({ error: "Invalid post ID" });
    }

    const post = await pool.query(
      "SELECT id FROM posts WHERE id = $1",
      [id]
    );

    if (post.rows.length === 0) {
      return res.status(404).json({ error: "Post not found" });
    }

    const result = await pool.query(
      `SELECT * FROM comments
       WHERE post_id = $1
       ORDER BY created_at ASC`,
      [id]
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch comments" });
  }
});

// POST /api/posts/:id/comments
router.post("/:id/comments", async (req, res) => {
  try {
    const { id } = req.params;
    const { author_name, content } = req.body;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return res.status(400).json({ error: "Invalid post ID" });
    }

    if (
      typeof author_name !== "string" ||
      !author_name.trim() ||
      author_name.trim().length > 100 ||
      typeof content !== "string" ||
      !content.trim()
    ) {
      return res.status(400).json({
        error: "Please provide a valid author name and comment.",
      });
    }

    const post = await pool.query(
      "SELECT id FROM posts WHERE id = $1",
      [id]
    );

    if (post.rows.length === 0) {
      return res.status(404).json({ error: "Post not found" });
    }

    const result = await pool.query(
      `INSERT INTO comments (post_id, author_name, content)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [id, author_name.trim(), content.trim()]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create comment" });
  }
});

export default router;
