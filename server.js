import express from "express";
import dotenv from "dotenv";
import  connectDB  from "./config/db.js"; // Named import
import leadRoutes from "./routes/LeadRoute.js"; // Adjust path as needed

dotenv.config(); // Load .env variables
const app = express();

app.use(express.json()); // Parse JSON bodies
app.use("/api/leads", leadRoutes); // Mount lead routes

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB(); // Connect to MongoDB
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();