import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors"; // Bổ sung cors

// Lưu ý: Đảm bảo tên thư mục của bạn đúng là "routers" (hoặc sửa lại thành "routes" nếu bạn đặt tên thư mục là routes)
import contactRoutes from "./routers/contactRoutes.js";
import groupRoutes from "./routers/groupRoutes.js";
import userRoutes from "./routers/userRoutes.js";
import authRoutes from "./routers/authRoutes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors()); // Cho phép Front-end gọi API
app.use(express.json()); // Phân tích body chuẩn JSON

// Khai báo các routes
app.use("/api/contacts", contactRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 3000;

// Kết nối Database và chạy Server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("DB connection error:", err);
  });