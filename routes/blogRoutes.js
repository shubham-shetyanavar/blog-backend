import express from "express";
import {
  getAllBlogs,
  getBlogById,
  createBlog,
} from "../controllers/blogController.js";

const router = express.Router();

router.get("/", getAllBlogs);
router.post("/", createBlog);
router.get("/:id", getBlogById);

export default router;
