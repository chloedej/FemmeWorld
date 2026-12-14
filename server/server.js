import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./database/pool.js"
import postsRouter from "./routes/posts.js";
import commentsRouter from "./routes/comments.js";
import postsFeedRouter from "./routes/postsFeed.js";
import { getCategories } from "./routes/categories.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());
app.use("/api/posts", postsRouter);
app.use("/api/comments", commentsRouter);
// Community feed routes
app.use("/api/posts", postsFeedRouter);

app.get("/api/categories", getCategories);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "FemmeWorld API is running",
  });
});

// Test Database Connection
app.get("/test-db", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM test");

        res.json({
            message: `Database Connected Successfully with a count of ${result.rowCount} records`
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: `Database Connection Failed with error: ${error.message}`
        });
    }
});

// Start server
app.listen(PORT, () => {
  console.log(`FemmeWorld server running on port ${PORT}`);
});
