import express from "express";
import generic from "../controllers/genericController.js";
import Group from "../models/groups.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Thêm middleware chặn để bắt buộc phải có token mới được CRUD group
router.use(verifyToken);

router.get("/", generic.getAll(Group));
router.get("/:id", generic.getOne(Group));
router.post("/", generic.create(Group));
router.put("/:id", generic.update(Group));
router.delete("/:id", generic.delete(Group));

export default router;