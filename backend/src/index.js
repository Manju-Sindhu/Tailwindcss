import dotenv from 'dotenv';
import { connectDB } from "./db/connect.js";
import {app} from './app.js';

dotenv.config({
    path:'./.env'
})
const port = process.env.PORT || 8000;

connectDB()
.then(
    app.listen(port,()=>{
        console.log(`my server is hosted on port:${port}`);
    })

).catch((err)=>{
    console.log(err);
    
})