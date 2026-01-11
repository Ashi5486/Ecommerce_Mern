import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoute.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

/* -------------------- MIDDLEWARES -------------------- */
app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true,
}));

app.use(express.json());

/* -------------------- ROUTES -------------------- */
app.use("/api/v1/user", userRoutes);


const startServer = async () => {
  try {
    await connectDB(); // connect DB first
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port: ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Server failed to start", error);
  }
};

startServer();
