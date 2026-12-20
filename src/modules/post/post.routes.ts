import { Router } from "express";

import {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
} from "./post.controller";
import { protect } from "../../common/middleware/auth.middleware";

const router = Router();

router.post("/", protect, createPost);
router.get("/", getAllPosts);
router.get("/:id", getPostById);
router.patch("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

export default router;
