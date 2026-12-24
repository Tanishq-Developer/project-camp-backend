import dotenv from "dotenv";
dotenv.config({
    path: "./.env"
});
import app from "./app.js"; // This already holds your Express configuration instance
import connectDB from "./db/mongodb.js";

// Load your system environment configurations

const port = process.env.PORT || 8000;

// Test print out variables to verify .env is reading values correctly
console.log("👉 Target DB Name configuration value:", process.env.database);
console.log("🚀 Starting backend deployment pipeline...");

// Connect to the database first, and ONLY start listening once connection is established
connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`✨ Success! Server is actively listening at: http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection entry error:", err);
    process.exit(1);
  });