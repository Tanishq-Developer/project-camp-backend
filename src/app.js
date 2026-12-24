
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// ==============================
// Global Middlewares Configuration
// ==============================
app.use(express.json({ limit: "32kb" }));
app.use(express.urlencoded({ extended: true, limit: "32kb" }));
app.use(express.static("public"));
app.use(cookieParser());

//Cors Configuration
app.use(
    cors({
        origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// ==============================
// Import Routes
// ==============================
import healthCheckRouter from "./routes/healthcheckuproutes.js";
import authRouter from "./routes/auth.route.js";
import projectRouter from "./routes/project.routes.js";
// ==============================
// Routes Declaration
// ==============================
app.use("/api/v1/healthcheck", healthCheckRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/projects", projectRouter);

app.get("/", (req, res) => {
    res.send("welcome to basecamp");
});

// ==============================
// 🛑 GLOBAL ERROR HANDLING MIDDLEWARE
// ==============================
// Express recognizes this as an error handler because it has exactly 4 arguments (err, req, res, next)
app.use((err, req, res, next) => {
    // Check if the error is an instance of our custom ApiError class
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    
    // Log the error locally to your terminal console so you can debug easily
    console.error(`💥 [ERROR] ${req.method} ${req.url} - Status: ${statusCode} - Message: ${message}`);
    if (err.stack) {
        console.error(err.stack);
    }

    // Send a structured JSON response to Postman/Client
    return res.status(statusCode).json({
        success: false,
        statusCode: statusCode,
        message: message,
        errors: err.error || [] // Captures the error arrays array if provided
    });
});

export default app;