import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { connectDB } from "./config/db.js";

const app = express();

app.use(cookieParser);
app.use(cors());

const pool = await connectDB();
const result = await pool.query("SELECT current_database()");
console.log(result.rows[0].current_database);

export { app };