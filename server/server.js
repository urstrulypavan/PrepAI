import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();

const app = express()

app.use(
    cors({
        origin: "http://localhost:5173",
    })
);

app.use(express.json())

app.use("/api/auth", authRoutes)

app.use("/api/upload", uploadRoutes) 

await connectDB();

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
