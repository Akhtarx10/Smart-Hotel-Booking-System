import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import hotelRouter from "./routes/hotel.routes.js";
import authRouter from "./routes/auth.routes.js";
import roomRouter from "./routes/room.routes.js";
import bookingRouter from "./routes/booking.routes.js";
import paymentRouter from "./routes/payment.routes.js";
import reviewRouter from "./routes/review.routes.js";
import loyaltyRouter from "./routes/loyalty.routes.js";
import redemptionRouter from "./routes/redemption.routes.js";
import managerRouter from "./routes/manager.routes.js";
import adminRouter from "./routes/admin.routes.js";
import cookieParser from "cookie-parser";

dotenv.config()

const app = express();
const PORT = process.env.PORT || 5600;

// Connect Database 
connectDB();

// Middlewares
// console.log(process.env.CORS_ORIGIN)
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// security headers
app.use(helmet());

// rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000,
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(limiter);

// Default route
app.get("/", (req, res) => {
    res.send("Server is running perfectly!!!");
});

// the auth routes
app.use("/api/auth", authRouter);

// hotel endpoints
app.use("/api/hotels", hotelRouter);

// room endpoints
app.use("/api/rooms", roomRouter);

// booking endpoints
app.use("/api/bookings", bookingRouter);

// payment endpoints
app.use("/api/payments", paymentRouter);

// review endpoints
app.use("/api/reviews", reviewRouter);

// loyalty endpoints
app.use("/api/loyalty", loyaltyRouter);

// redemption endpoints
app.use("/api/redemptions", redemptionRouter);

// manager endpoints
app.use("/api/manager", managerRouter);

// admin endpoints
app.use("/api/admin", adminRouter);

// Global error handler
app.use((err, req, res, next) => {
    console.error("Error:", err);
    if (err && err.stack) console.error(err.stack);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Server error"
    });
});

// Running the server
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});
