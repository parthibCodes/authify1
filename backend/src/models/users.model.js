import { connectDB } from "../config/db.js";
const pool = connectDB();
const createTable = async (email,password) => {
	return await pool.query(`CREATE TABLE IF NOT EXISTS users(
	id SERIAL PRIMARY KEY,
	${email} VARCHAR(100) UNIQUE NOT NULL,
	${password} TEXT NOT NULL,
	email_verified BOOLEAN DEFAULT false,
	created_at TIMESTAMP,
	updated_at TIMESTAMP
)`);
};

export { createTable };
