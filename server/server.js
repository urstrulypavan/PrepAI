import dotenv from "dotenv";

import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import questionRoutes from "./routes/questionRoutes.js";


dotenv.config();
const app = express()

const allowedOrigins = [
    "http://localhost:5173",
    process.env.CLIENT_URL
];

app.use(
    cors({
        origin: allowedOrigins
    })
);

app.use(express.json())

app.use("/api/auth", authRoutes)

app.use("/api/upload", uploadRoutes) 

app.use("/api/questions", questionRoutes)

await connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
