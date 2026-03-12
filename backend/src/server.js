import express from "express";
import tasksRouter from "./routes/tasksRouter.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

const PORT = process.env.PORT || 5001;

const app = express();

app.use(express.json()); // Middleware to parse JSON bodies
app.use(cors({ origin: "http://localhost:5173" })); // Enable CORS for a route

app.use("/api/tasks", tasksRouter);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
