import { connectDB } from "../config/db.js";
const pool = connectDB();
import { asyncHandler } from "../utils/asyncHandler.js";
import {apiResponse} from "../utils/apiResponse.js";
import {apiError} from "../utils/apiError.js";
import { createTable } from "../models/users.model.js";

const createUser = asyncHandler(async(req,res,next)=>{
    const {email,password} = req.body;
    if(!email || !password){
        throw new apiError(400,"All fields are required to register");
    }
    const isUserExists = await pool.query(`SELECT * FROM users WHERE email = $1`,[email]);
    if(isUserExists){
        throw new apiError(400,"User already exists");
    }
    createTable(email,password);
    
    return res
    .status(201)
    .json(new apiResponse(201,))
})