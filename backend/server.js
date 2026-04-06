import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import authRoutes from './routes/auth.js'
import { connectToDb } from "./config/database.js";
import admin from './routes/admin.js'
import bookingRoutes from './routes/bookingRoutes.js'
import roomRoutes from './routes/roomRoutes.js'
import userRoutes from './routes/users.js'
import path from 'path'
import reviewRoutes from './routes/reviewRoutes.js' 

dotenv.config();
connectToDb();

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cors());
app.use(morgan("dev"));
app.use('/api/auth', authRoutes);
app.use('/api/admin', admin)
app.use('/api/bookings', bookingRoutes);
app.use('/api/rooms', roomRoutes)
app.use('/api/users', userRoutes)
app.use('/api/reviews', reviewRoutes)                

// ✅ Serve uploaded images with CORS
app.use('/uploads', (req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  next()
}, express.static('uploads'))

app.get("/", (req, res) => {
  res.send("Server is running and connected to MongoDB!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});