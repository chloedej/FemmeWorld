
import express from "express";
import pool from "../database/pool.js";

const router = express.Router();

// DELETE /api/comments/:id
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return res.status(400).json({
        error: "Invalid comment ID",
      });
    }

    const result = await pool.query(
      "DELETE FROM comments WHERE id = $1 RETURNING id",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Comment not found",
      });
    }

    res.status(200).json({
      message: "Comment deleted successfully",
    });

  } catch (error) {
    console.error("Error deleting comment:", error);

    res.status(500).json({
      error: "Failed to delete comment",
    });
  }
});

export default router;
