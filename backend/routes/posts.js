import express from "express";
import Post from "../models/Post.js";

const router = express.Router();

// Middleware to verify token
const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }
    const jwt = await import("jsonwebtoken");
    const decoded = jwt.default.verify(token, process.env.JWT_SECRET || "secretKey123");
    req.userId = decoded.userId;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// Create post
router.post("/post", authMiddleware, async (req, res) => {
  try {
    const { text, image } = req.body;

    // Validate: at least text or image must be provided
    if (!text && !image) {
      return res.status(400).json({ message: "Post must have text or image" });
    }

    const post = new Post({
      userId: req.userId,
      text,
      image
    });
    await post.save();

    res.status(201).json({ message: "Post created", post });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all posts
router.get("/posts", async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("userId", "username")
      .populate("comments.userId", "username")
      .sort({ _id: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Like post
router.put("/like/:id", authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const userId = req.userId;
    const likeIndex = post.likes.indexOf(userId);

    if (likeIndex === -1) {
      post.likes.push(userId);
    } else {
      post.likes.splice(likeIndex, 1);
    }

    await post.save();
    const updatedPost = await Post.findById(post._id)
      .populate("userId", "username")
      .populate("comments.userId", "username");
    res.json({ message: "Post liked/unliked", post: updatedPost });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Comment on post
router.post("/comment/:id", authMiddleware, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || text.trim() === "") {
      return res.status(400).json({ message: "Comment text is required" });
    }
    
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    post.comments.push({
      userId: req.userId,
      text
    });

    await post.save();
    const updatedPost = await Post.findById(post._id)
      .populate("userId", "username")
      .populate("comments.userId", "username");
    res.json({ message: "Comment added", post: updatedPost });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
