import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);  // Google and Cloudflare DNS

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import incidentRoutes from "./routes/incidentRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());          // lets the React app call this server
app.use(express.json());  // reads JSON sent in requests

app.get("/api/health", (req, res) => {
  res.json({ message: "Server is running" });
});

app.use("/api/incidents", incidentRoutes);
app.use(errorHandler);    // keep this after the routes

try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`Server on port ${PORT}`));
} catch (error) {
  console.error("Database connection failed:", error.message);
  process.exit(1);
}