import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
export const app = express()
app.use(cors({
    origin:"*",
    credentials:true,
}))

app.use(express.json({limit:"20KB"}));
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));
app.use(cookieParser());

import userRouter from "./routes/user.route.js";
app.use("/api/v1/users",userRouter)
