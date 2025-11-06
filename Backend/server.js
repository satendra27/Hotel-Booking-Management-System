import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./Config/db.js"
import { clerkMiddleware } from '@clerk/express'
import clerkWebhooks from "./Controllers/clerkWebhooks.js"

const app = express();
app.use(cors())
dotenv.config()
connectDB()
app.use(express.json())
// Middleware
app.use(clerkMiddleware())
app.use("/api/clerk",clerkWebhooks)
app.get("/",(req,res)=>(
    res.send("Hello API")
))
const PORT = process.env.PORT || 3000
app.listen(PORT,()=>console.log(`App is Running at Port ${PORT}`))