const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.js"); // your JWT auth middleware
const {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
  likePost,
  unlikePost,
} = require("../controllers/postController");

// CRUD routes
router.post("/posts", auth, createPost);
router.get("/posts", getAllPosts);
router.get("/posts/:id", getPostById);
router.put("/posts/:id", auth, updatePost);
router.delete("/posts/:id", auth, deletePost);

// Like/unlike
router.post("/posts/:id/like", auth, likePost);
router.delete("/posts/:id/unlike", auth, unlikePost);

module.exports = router;
