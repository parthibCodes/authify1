import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();

export const connectDB = async () => {
  const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
  });
  pool.on("connect", () => {
    console.log("Connection pool established with database");
  });
  pool.on("error", (err) => {
    console.error("Unexpected error on idle client", err);
    process.exit(1);
  });
  return pool;
};
