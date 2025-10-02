import dotenv from "dotenv";
dotenv.config({path: "./config.env"});

import express from "express";
import cors from 'cors';
import cookieParser from "cookie-parser";

import adminRouter from "./routes/AdminRouter";
import customerRouter from "./routes/customerRouter";

import { globalErrorHandler } from "./middlewares/errorMiddleware";

const app = express();

// ✅ Get allowed origin & methods from environment variables
const allowedOrigin = process.env.ALLOWED_ORIGIN || "http://localhost:3000";
const allowedMethods = process.env.ALLOWED_METHODS?.split(",") || [
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "OPTIONS",
];

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
    methods: allowedMethods,
    allowedHeaders: ["Content-Type", "Authorization"], // allow headers for JSON & JWT
  })
);

// ✅ Handle preflight manually (optional but good practice)
app.options(/.*/, cors({
  origin: allowedOrigin,
  credentials: true,
  methods: allowedMethods,
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

app.use(cookieParser())

//routers
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/customer", customerRouter);

//handle unknown routes (404)
app.use((req,res)=>{
    return res.status(200).json({
        message:"welcome to order management system"
    })
})

//Global error handle Last
app.use(globalErrorHandler)

export default app;

