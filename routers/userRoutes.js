import express from "express";
import generic from "../controllers/genericController.js";
import User from "../models/users.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Thêm middleware chặn
router.use(verifyToken);

// CRUD (generic)
router.get("/", generic.getAll(User));
router.get("/:id", generic.getOne(User));
router.post("/", generic.create(User));
router.put("/:id", generic.update(User));
router.delete("/:id", generic.delete(User));

export default router;