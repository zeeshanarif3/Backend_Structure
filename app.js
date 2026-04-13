import express from "express";
import connectDB from "./db/db.js";
import "./config/config.js"; // env load
import cors from "cors"

const app = express();

// 🔥 Enable CORS
app.use(cors());

// middleware
app.use(express.json());

// DB connect
connectDB();

// test route
app.get("/", (req, res) => {
  res.send("API is running");
});

// static & routes
app.use("/", express.static("public"));

export default app;
