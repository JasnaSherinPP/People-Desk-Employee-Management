
import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import employees from "./routes/employees.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Employee routes
app.use("/api/employees", employees);

// Connect MongoDB and start server
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected Successfully");

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  } catch (error) {
    console.log("Database Error:", error.message);
  }
}

startServer();
