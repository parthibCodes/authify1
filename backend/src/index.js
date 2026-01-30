import { app } from "./app.js";
import dotenv from "dotenv";
dotenv.config();

const port = process.env.PORT || 3000;

app.listen(()=>{
    console.log(`Backend Server is listening on port ${port}`);
});
