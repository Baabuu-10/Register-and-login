import express from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import { createPost } from "../controllers/postController.js";


const postRouter = express.Router();

postRouter.post("/create-post", authenticate, createPost)

export default postRouter