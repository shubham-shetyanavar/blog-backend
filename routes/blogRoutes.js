import express from "express";
import {
  getAllBlogs,
  getBlogById,
  createBlog,
  deleteBlogById,
} from "../controllers/blogController.js";

const router = express.Router();

router.get("/", getAllBlogs);
router.post("/", createBlog);
router.get("/:id", getBlogById);
router.delete("/:id", deleteBlogById);

export default router;
