// ✅ Load .env first
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";

import connectDB from "./Config/db.js";
import connectCloudinary from "./Config/cloudinary.js";
import clerkWebhooks from "./Controllers/clerkWebhooks.js";
import userRouter from "./routes/userRoutes.js";
import hotelRouter from "./routes/hotelRoutes.js";
import roomRouter from "./routes/roomRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";

const app = express();

// ✅ Always call these BEFORE clerkMiddleware
app.use(cors());
app.use(express.json());

// ✅ Confirm env loaded
console.log("CLERK_SECRET_KEY exists:", !!process.env.CLERK_SECRET_KEY);

// ✅ Clerk middleware AFTER json/cors
app.use(clerkMiddleware());

// Connect DBs
connectDB();
connectCloudinary();

// ✅ Test route
app.get("/api/test-auth", (req, res) => {
  console.log("Auth object:", req.auth());
  res.json(req.auth());
});

app.use("/api/clerk", clerkWebhooks);
app.use("/api/user", userRouter);
app.use("/api/hotels", hotelRouter);
app.use("/api/rooms", roomRouter);
app.use("/api/booking", bookingRouter);

app.get("/", (req, res) => res.send("Hello API"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`App running on port ${PORT}`));
